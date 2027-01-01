import { NextRequest, NextResponse } from "next/server";
import { alertAdmins } from "@/lib/alerts";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { orderRef } from "@/lib/utils";
import { isValidMetaSignature } from "@/lib/whatsapp-cloud";

// Meta prévient ici de l'état de chaque message : envoyé, reçu, lu ou en échec.
// Aucun message entrant n'est lu ni enregistré.

export const dynamic = "force-dynamic";

/** Vérification de l'adresse, une seule fois, à la configuration chez Meta. */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (token && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === token) {
    return new NextResponse(q.get("hub.challenge") ?? "", { headers: { "content-type": "text/plain" } });
  }
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

type Status = { id?: string; status?: string; errors?: { code?: number; title?: string }[] };
type Payload = { entry?: { changes?: { value?: { statuses?: Status[] } }[] }[] };

// Les notifications arrivent parfois dans le désordre : on n'avance que vers la
// droite. Un échec reste enregistré sauf si le message a finalement été reçu.
const PREVIOUS: Record<string, string[]> = {
  sent: ["accepted"],
  failed: ["accepted", "sent"],
  delivered: ["accepted", "sent", "failed"],
  read: ["accepted", "sent", "delivered", "failed"],
};

export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!isValidMetaSignature(raw, req.headers.get("x-hub-signature-256"))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }
  let payload: Payload;
  try {
    payload = JSON.parse(raw) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const statuses = (payload.entry ?? []).flatMap((e) =>
    (e.changes ?? []).flatMap((c) => c.value?.statuses ?? [])
  );
  const supabase = createServiceRoleClient();
  for (const s of statuses) {
    const from = s.status ? PREVIOUS[s.status] : undefined;
    if (!s.id || !from) continue;
    const reason = s.errors?.[0] ? `${s.errors[0].code ?? ""} ${s.errors[0].title ?? ""}`.trim().slice(0, 200) : null;
    const { data, error } = await supabase
      .from("whatsapp_messages")
      .update({ status: s.status, error: s.status === "failed" ? reason : null, updated_at: new Date().toISOString() })
      .eq("id", s.id)
      .in("status", from)
      .select("order_id, orders(season)")
      .maybeSingle();
    if (error) {
      // Meta renvoie la notification plus tard.
      console.error("[whatsapp/webhook] update failed:", error.message);
      return NextResponse.json({ error: "DB error" }, { status: 500 });
    }
    if (data?.order_id && s.status === "failed") {
      const season = (data.orders as unknown as { season: number } | null)?.season;
      await alertAdmins({
        key: `whatsapp-failed:${s.id}`,
        title: "Vidéo non reçue sur WhatsApp",
        detail: `WhatsApp n'a pas pu remettre la vidéo de la commande ${orderRef(data.order_id, season)}. Raison : ${reason ?? "inconnue"}. L'email avec la vidéo est bien parti.`,
        action: "Rien d'urgent. Si le client dit n'avoir rien reçu, vérifiez son numéro.",
      });
    }
  }
  return NextResponse.json({ ok: true });
}
