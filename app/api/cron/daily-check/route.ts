import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  alertAdmins,
  missingConfirmationProblem,
  unrecordedPaymentProblem,
  withCronAlert,
  type AdminProblem,
} from "@/lib/alerts";
import { submitChangedUrls } from "@/lib/indexnow";
import { getStripe } from "@/lib/stripe";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { orderRef } from "@/lib/utils";

// Cron Vercel — compare chaque jour Stripe et la base, et prévient les admins
// de tout écart. C'est le seul moyen de voir une panne du webhook lui-même :
// si Stripe ne joint plus le site, aucun autre code ne s'exécute.
//
// Lecture seule sur les commandes : il signale, il ne corrige rien.
//
// Sécurisé par Authorization: Bearer $CRON_SECRET.

export const dynamic = "force-dynamic";

// Plus large que 24 h : un passage manqué est rattrapé le lendemain. Les
// alertes déjà envoyées ne le sont pas deux fois (table ops_alerts).
const WINDOW_MS = 72 * 60 * 60 * 1000;
// Laisse au webhook le temps de traiter un paiement tout récent.
const GRACE_MS = 15 * 60 * 1000;

type OrderRow = {
  id: string;
  season: number | null;
  payment_status: string;
  stripe_session_id: string;
};

async function fetchOrdersBySession(sessionIds: string[]): Promise<Map<string, OrderRow>> {
  const supabase = createServiceRoleClient();
  const bySession = new Map<string, OrderRow>();
  // Par paquets : les identifiants passent dans l'URL de la requête.
  for (let i = 0; i < sessionIds.length; i += 50) {
    const { data, error } = await supabase
      .from("orders")
      .select("id, season, payment_status, stripe_session_id")
      .in("stripe_session_id", sessionIds.slice(i, i + 50));
    if (error) throw new Error(`orders query failed: ${error.message}`);
    for (const o of (data ?? []) as OrderRow[]) bySession.set(o.stripe_session_id, o);
  }
  return bySession;
}

/** Paiements encaissés par Stripe mais pas enregistrés chez nous. */
async function findUnrecordedPayments(stripe: Stripe, sinceSec: number) {
  const paid: Stripe.Checkout.Session[] = [];
  for await (const s of stripe.checkout.sessions.list({
    created: { gte: sinceSec },
    status: "complete",
    limit: 100,
  })) {
    // `order_id` : ignore les paiements du compte Stripe étrangers au site.
    if (s.payment_status === "paid" && s.metadata?.order_id) paid.push(s);
  }

  const orders = await fetchOrdersBySession(paid.map((s) => s.id));
  const problems: AdminProblem[] = [];
  for (const session of paid) {
    const order = orders.get(session.id) ?? null;
    if (order && ["paid", "refunded"].includes(order.payment_status)) continue;

    const intentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id;
    if (intentId) {
      const intent = await stripe.paymentIntents.retrieve(intentId, {
        expand: ["latest_charge"],
      });
      const charge = intent.latest_charge as Stripe.Charge | null;
      if (charge?.refunded) continue; // déjà remboursé : plus rien à faire
      if (charge && charge.created * 1000 > Date.now() - GRACE_MS) continue;
    }
    problems.push(unrecordedPaymentProblem(session, order));
  }
  return { checked: paid.length, problems };
}

/** Remboursements intégraux dont la commande est encore « payée ». */
async function findUnrecordedRefunds(stripe: Stripe, sinceSec: number) {
  const graceSec = Math.floor((Date.now() - GRACE_MS) / 1000);
  const sessionIds = new Set<string>();
  let checked = 0;
  for await (const refund of stripe.refunds.list({
    created: { gte: sinceSec, lte: graceSec },
    limit: 100,
    expand: ["data.charge"],
  })) {
    const charge = refund.charge as Stripe.Charge | null;
    if (!charge?.refunded || !charge.payment_intent) continue;
    checked++;
    const sessions = await stripe.checkout.sessions.list({
      payment_intent: charge.payment_intent as string,
      limit: 1,
    });
    if (sessions.data[0]?.metadata?.order_id) sessionIds.add(sessions.data[0].id);
  }

  const orders = await fetchOrdersBySession([...sessionIds]);
  const problems: AdminProblem[] = [];
  for (const order of orders.values()) {
    if (order.payment_status !== "paid") continue;
    problems.push({
      key: `unrecorded-refund:${order.id}`,
      title: "Commande remboursée mais toujours marquée payée",
      detail: `La commande ${orderRef(order.id, order.season)} est remboursée dans Stripe, mais elle est encore « payée » sur le site : le sacrifice serait compté et sa place reste prise.`,
      action:
        "Renvoyez l'événement charge.refunded depuis Stripe (Développeurs → Webhooks), puis vérifiez la commande dans /admin.",
    });
  }
  return { checked, problems };
}

/** Commandes payées dont la confirmation n'est jamais partie. */
async function findMissingConfirmations(sinceIso: string) {
  const { data, error } = await createServiceRoleClient()
    .from("orders")
    .select("id, season")
    .eq("payment_status", "paid")
    .is("confirmation_email_sent_at", null)
    .gte("created_at", sinceIso)
    .lte("updated_at", new Date(Date.now() - GRACE_MS).toISOString());
  if (error) throw new Error(`confirmations query failed: ${error.message}`);
  return (data ?? []).map((o) =>
    missingConfirmationProblem(o as { id: string; season: number | null })
  );
}

export const GET = withCronAlert("daily-check", async (req: NextRequest) => {
  const auth = req.headers.get("authorization");
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const since = Date.now() - WINDOW_MS;
  const sinceSec = Math.floor(since / 1000);
  const stripe = getStripe();

  // Chaque contrôle est indépendant : si l'un échoue, les autres comptent.
  const results = await Promise.allSettled([
    findUnrecordedPayments(stripe, sinceSec),
    findUnrecordedRefunds(stripe, sinceSec),
    findMissingConfirmations(new Date(since).toISOString()),
  ]);
  const [payments, refunds, confirmations] = results;

  const problems = [
    ...(payments.status === "fulfilled" ? payments.value.problems : []),
    ...(refunds.status === "fulfilled" ? refunds.value.problems : []),
    ...(confirmations.status === "fulfilled" ? confirmations.value : []),
  ];
  const alerted = await alertAdmins(problems);

  // Référencement : sans rapport avec les contrôles, un échec ne les fausse pas.
  const indexnow = await submitChangedUrls().catch((e: unknown) => {
    console.error("[cron/daily-check] indexnow", e);
    return null;
  });

  const errors = results.flatMap((r) =>
    r.status === "rejected"
      ? [{ reason: r.reason instanceof Error ? r.reason.message : "erreur inconnue" }]
      : []
  );
  errors.forEach((e) => console.error("[cron/daily-check]", e.reason));

  return NextResponse.json({
    ok: errors.length === 0,
    payments_checked: payments.status === "fulfilled" ? payments.value.checked : null,
    refunds_checked: refunds.status === "fulfilled" ? refunds.value.checked : null,
    problems: problems.length,
    alerted,
    indexnow,
    errors,
  });
});
