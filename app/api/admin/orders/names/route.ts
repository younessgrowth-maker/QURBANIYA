import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminEmail } from "@/lib/admin";
import { createServerSupabaseClient, createServiceRoleClient } from "@/lib/supabase/server";

// PATCH { order_id, names } — corrige les noms prononcés au moment du sacrifice,
// quand un client répond au message de vérification. Un nom par mouton.
// Les étiquettes déjà imprimées ne changent pas : il faut les réimprimer.

const schema = z.object({
  order_id: z.string().uuid(),
  names: z.array(z.string().trim().min(2, "Nom trop court").max(80, "Nom trop long")).min(1).max(5),
});

export async function PATCH(req: NextRequest) {
  const authClient = await createServerSupabaseClient();
  const { data: { user } } = await authClient.auth.getUser();
  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid body" }, { status: 400 });
  }
  const { order_id, names } = parsed.data;
  const supabase = createServiceRoleClient();
  const { data: order, error } = await supabase
    .from("orders")
    .select("quantity, intention, sacrifices, video_sent")
    .eq("id", order_id)
    .maybeSingle();
  if (error) return NextResponse.json({ error: "DB error" }, { status: 500 });
  if (!order) return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
  if (order.video_sent) {
    return NextResponse.json({ error: "La vidéo est déjà partie : le nom ne peut plus changer." }, { status: 409 });
  }
  if (names.length !== (order.quantity ?? 1)) {
    return NextResponse.json({ error: "Il faut un nom par mouton." }, { status: 400 });
  }
  const current = (order.sacrifices ?? []) as { intention?: string }[];
  const sacrifices = names.map((niyyah, i) => ({ ...current[i], intention: current[i]?.intention ?? order.intention, niyyah }));
  const { error: updateError } = await supabase
    .from("orders")
    .update({ niyyah: names[0], sacrifices, updated_at: new Date().toISOString() })
    .eq("id", order_id);
  if (updateError) return NextResponse.json({ error: "DB error" }, { status: 500 });
  return NextResponse.json({ ok: true, names });
}
