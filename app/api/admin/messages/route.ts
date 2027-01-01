import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminEmail } from "@/lib/admin";
import {
  getOrderMessagesStatus,
  messageBlockedReason,
  ORDER_MESSAGE_KINDS,
  remainingOrders,
} from "@/lib/order-messages";
import { orderMessageEmail, sendOrderMessage } from "@/lib/resend";
import { createServerSupabaseClient, createServiceRoleClient } from "@/lib/supabase/server";
import { CURRENT_YEAR } from "@/lib/constants";
import type { Order } from "@/types";

// Messages de suivi aux clients (lib/order-messages.ts).
//   GET ?preview=<kind>        → aperçu HTML, avec une commande d'exemple
//   GET                        → compteurs
//   POST { kind, mode: test }  → un exemplaire à l'adresse de l'admin
//   POST { kind, mode: send }  → un lot ; l'écran rappelle jusqu'au dernier

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BATCH_SIZE = 25;
const DELAY_MS = 250;

const kindSchema = z.enum(ORDER_MESSAGE_KINDS);
const schema = z.object({ kind: kindSchema, mode: z.enum(["test", "send"]) });

async function requireAdminUser() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user && isAdminEmail(user.email) ? user : null;
}

function sampleOrder(email: string, locale = "fr"): Order {
  return {
    id: "00000000-0000-4000-8000-000000000000",
    prenom: "Prénom",
    nom: "Nom",
    email,
    niyyah: "Fatima Ben Ali",
    intention: "famille",
    quantity: 2,
    sacrifices: [
      { niyyah: "Fatima Ben Ali", intention: "famille" },
      { niyyah: "Mohamed Ben Ali", intention: "pour_moi" },
    ],
    season: CURRENT_YEAR,
    locale,
  } as Order;
}

export async function GET(req: NextRequest) {
  const user = await requireAdminUser();
  if (!user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const preview = req.nextUrl.searchParams.get("preview");
  if (preview) {
    const kind = kindSchema.safeParse(preview);
    if (!kind.success) return NextResponse.json({ error: "Message inconnu" }, { status: 400 });
    const order = sampleOrder(user.email, req.nextUrl.searchParams.get("l") ?? "fr");
    return new NextResponse(orderMessageEmail(order, kind.data).html, {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  }
  try {
    return NextResponse.json({ messages: await getOrderMessagesStatus(createServiceRoleClient()) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = await requireAdminUser();
  if (!user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { kind, mode } = parsed.data;

  if (mode === "test") {
    try {
      await sendOrderMessage(sampleOrder(user.email), kind);
      return NextResponse.json({ ok: true, sent_to: user.email });
    } catch (e) {
      return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
    }
  }

  const blocked = messageBlockedReason(kind);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 409 });

  const supabase = createServiceRoleClient();
  let orders: Order[];
  try {
    orders = await remainingOrders(supabase, kind);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }

  let sent = 0;
  let skipped = 0;
  const failures: string[] = [];
  for (const [i, order] of orders.slice(0, BATCH_SIZE).entries()) {
    if (i > 0) await new Promise((r) => setTimeout(r, DELAY_MS));
    // Réservation AVANT l'envoi : la clé primaire empêche un double envoi.
    const { error } = await supabase.from("order_message_sends").insert({ order_id: order.id, kind });
    if (error) {
      if (error.code !== "23505") failures.push(error.message);
      skipped += 1;
      continue;
    }
    try {
      await sendOrderMessage(order, kind);
      sent += 1;
    } catch (e) {
      // Échec : on libère pour que le prochain lot réessaie.
      await supabase.from("order_message_sends").delete().eq("order_id", order.id).eq("kind", kind);
      failures.push(e instanceof Error ? e.message : String(e));
    }
  }
  return NextResponse.json({
    ok: true,
    sent,
    skipped,
    failed: failures.length,
    first_error: failures[0] ?? null,
    remaining: Math.max(0, orders.length - sent - skipped),
  });
}
