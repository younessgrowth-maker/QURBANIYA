import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { notifyGiftRecipient } from "@/lib/gift-notice";
import { sendOrderConfirmation } from "@/lib/resend";
import {
  alertAdmins,
  missingConfirmationProblem,
  oversoldProblem,
  unrecordedPaymentProblem,
  unreleasedSlotsProblem,
} from "@/lib/alerts";
import { notifyRefund } from "@/lib/refund-notice";
import { normalizePhone } from "@/lib/whatsapp";
import type { Order } from "@/types";
import { PRICE_AMOUNT, CURRENT_YEAR } from "@/lib/constants";

// ─── Attribution commission affilié ────────────────────────────────
// Si la commande payée porte un code affilié ET que cet affilié est
// APPROUVÉ, on enregistre une conversion `pending` (commission = snapshot
// du barème de l'affilié). AUCUN versement : l'admin paie à la main puis
// marque `paid`. La contrainte unique(order_id) rend l'opération idempotente
// (retry webhook → pas de double commission). Échec non-bloquant : la
// commande reste valide même si l'attribution échoue.
async function attributeAffiliateCommission(
  supabase: ReturnType<typeof createServiceRoleClient>,
  order: {
    id: string;
    email?: string | null;
    telephone?: string | null;
    affiliate_code?: string | null;
  }
): Promise<void> {
  const affiliateCode = order.affiliate_code;
  if (!affiliateCode) return;
  const { data: affiliate, error: affErr } = await supabase
    .from("affiliates")
    .select("id, commission_eur, approved, email, phone")
    .eq("code", affiliateCode)
    .maybeSingle();

  if (affErr) {
    console.error("Affiliate lookup failed:", affiliateCode, affErr);
    return;
  }
  // Code inconnu ou affilié non approuvé → pas de commission (silencieux).
  if (!affiliate || !affiliate.approved) return;

  // ── Anti auto-affiliation ──
  // Un affilié ne touche AUCUNE commission sur sa propre commande (il
  // utiliserait son lien pour se générer un cashback). On bloque si l'email
  // OU le téléphone normalisé de l'acheteur correspond à ceux de l'affilié.
  const sameEmail =
    !!order.email &&
    order.email.trim().toLowerCase() === (affiliate.email || "").trim().toLowerCase();
  const buyerPhone = normalizePhone(order.telephone);
  const affPhone = normalizePhone(affiliate.phone);
  const samePhone = !!buyerPhone && buyerPhone === affPhone;
  if (sameEmail || samePhone) {
    console.warn(
      `Self-affiliation blocked: ${affiliateCode} on order ${order.id} (email=${sameEmail}, phone=${samePhone})`
    );
    return;
  }

  const { error: insErr } = await supabase
    .from("affiliate_conversions")
    .insert({
      affiliate_id: affiliate.id,
      order_id: order.id,
      commission_eur: affiliate.commission_eur,
      status: "pending",
    });

  // 23505 = unique(order_id) violation → conversion déjà créée (retry
  // webhook), c'est normal et idempotent. Toute autre erreur = log.
  if (insErr && (insErr as { code?: string }).code !== "23505") {
    console.error("Affiliate conversion insert failed:", order.id, insErr);
  }
}

// ─── Relâchement promo retour client sur abandon ───────────────────
// Quand un checkout expire (commande pending → failed), on relâche la
// réservation self-promo posée à la création (cf. /api/orders), pour que
// le client retrouve sa promo lors d'un futur checkout cette saison.
// Best-effort, non bloquant.
async function releaseSelfPromoReservation(
  supabase: ReturnType<typeof createServiceRoleClient>,
  orderId: string
): Promise<void> {
  const { error } = await supabase
    .from("self_promo_redemptions")
    .delete()
    .eq("order_id", orderId);
  if (error) {
    console.error("Self-promo release failed:", orderId, error);
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  // Renseigné une fois l'event marqué « traité ». Si le traitement échoue
  // ensuite, on retire cette marque et on répond 500 pour que Stripe rejoue :
  // sinon le rejeu serait ignoré comme doublon et un paiement encaissé
  // resterait à jamais en `pending`.
  let markedEventId: string | null = null;
  const supabaseForCleanup = createServiceRoleClient();
  const unmarkEvent = async () => {
    if (!markedEventId) return;
    await supabaseForCleanup
      .from("stripe_webhook_events")
      .delete()
      .eq("event_id", markedEventId);
  };

  try {
    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    const supabase = createServiceRoleClient();

    // ─── Idempotency: bloquer les retry Stripe ───
    // Stripe peut renvoyer le même event (timeout, 5xx transitoire). On marque
    // l'event_id comme traité AVANT tout side effect. Un PK conflict (23505)
    // = duplicate, on retourne 200 pour éviter d'autres retry.
    const { error: idempError } = await supabase
      .from("stripe_webhook_events")
      .insert({ event_id: event.id, event_type: event.type });

    if (idempError) {
      if (idempError.code === "23505") {
        // Already processed — return 200, Stripe stops retrying.
        console.log(`Stripe webhook duplicate skipped: ${event.id} (${event.type})`);
        return NextResponse.json({ received: true, idempotent: true });
      }
      // Autre erreur DB: fail-closed pour que Stripe retry
      console.error("Idempotency insert failed:", idempError);
      return NextResponse.json(
        { error: "Idempotency check failed" },
        { status: 500 }
      );
    }
    markedEventId = event.id;

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;

        // ─── Calcul du discount réel à partir du montant payé Stripe ───
        // Notre DB stocke `amount = 140€` (le prix unitaire tarif) au moment de
        // la création de l'order. Le total facial = `amount × quantity`. Le
        // client peut avoir appliqué un code promo Stripe (allow_promotion_codes)
        // ou un coupon parrainage, ce qui réduit `session.amount_total`. On
        // synchronise `discount_amount` avec la réalité Stripe pour que
        // /confirmation + email affichent le bon montant payé.
        //
        // On lit `quantity` depuis session.metadata (set au create) plutôt que
        // depuis la DB, parce que la commande n'est pas encore fetched à ce
        // stade. Fallback 1 si métadata absente (commandes pre-0018).
        const qtyFromMeta = parseInt(
          session.metadata?.quantity ?? "1",
          10
        );
        const qty = Number.isFinite(qtyFromMeta) && qtyFromMeta >= 1
          ? qtyFromMeta
          : 1;
        const amountTotalCents = session.amount_total ?? 0;
        const amountPaidEuros = Math.round(amountTotalCents / 100);
        const calculatedDiscount = Math.max(0, PRICE_AMOUNT * qty - amountPaidEuros);

        // ─── Passage à `paid` + réservation inventaire ATOMIQUE ───
        // RPC mark_paid_and_reserve : flip pending→paid ET réservation des N
        // slots dans une seule transaction. Idempotent (ne matche que
        // pending). Remplace l'ancien combo UPDATE + decrement_slots_by où un
        // échec du décrément laissait la commande paid mais non réservée
        // (survente silencieuse, jamais rejouée car event déjà marqué traité).
        const { data: paidRows, error: rpcError } = await supabase.rpc(
          "mark_paid_and_reserve",
          {
            p_session_id: session.id,
            p_quantity: qty,
            p_discount: calculatedDiscount,
          }
        );

        if (rpcError) {
          // Erreur DB pendant l'opération atomique : rien n'a été committé
          // (transaction unique) → la commande reste pending. On retire la
          // marque d'idempotence et on répond 500 : Stripe rejouera l'event
          // (jusqu'à 3 jours) et la commande passera en `paid` dès que la
          // base répond. La RPC ne matche que `pending`, donc un rejeu après
          // succès est sans effet.
          console.error("mark_paid_and_reserve failed:", session.id, rpcError);
          await unmarkEvent();
          await alertAdmins({
            key: `webhook-db:${session.id}`,
            title: "Paiement reçu, enregistrement en échec",
            detail: `Le paiement de la session Stripe ${session.id} n'a pas pu être enregistré : ${rpcError.message}`,
            action:
              "Rien dans l'immédiat : Stripe réessaie seul. Si la commande est encore en attente demain, une seconde alerte vous préviendra.",
          });
          return NextResponse.json({ error: "Order update failed" }, { status: 500 });
        }

        const order = Array.isArray(paidRows) ? paidRows[0] : paidRows;
        if (!order) {
          // Aucune ligne pending. Cas normal : déjà paid (retry/race), on
          // saute les side-effects. Sinon le client est débité sans commande
          // valide (introuvable ou `failed`) : il faut le dire à l'admin.
          console.log(`Order already paid or not found: ${session.id}`);
          const { data: existing, error: lookupError } = await supabase
            .from("orders")
            .select("payment_status")
            .eq("stripe_session_id", session.id)
            .maybeSingle();
          if (
            !lookupError &&
            session.metadata?.order_id &&
            session.payment_status === "paid" &&
            !["paid", "refunded"].includes(existing?.payment_status ?? "")
          ) {
            await alertAdmins(unrecordedPaymentProblem(session, existing));
          }
          return NextResponse.json({ received: true });
        }

        try {
          await sendOrderConfirmation(order as Order);
          // Trace succès en DB pour que /admin sache que c'est OK.
          await supabase
            .from("orders")
            .update({
              confirmation_email_sent_at: new Date().toISOString(),
              confirmation_email_error: null,
            })
            .eq("id", order.id);
          await notifyGiftRecipient(order as Order);
        } catch (emailError) {
          // Trace échec en DB (message tronqué, pas la stack) pour qu'un
          // admin puisse relancer manuellement depuis /admin.
          const msg =
            emailError instanceof Error
              ? emailError.message.slice(0, 200)
              : "unknown error";
          console.error("Confirmation email failed:", msg);
          await supabase
            .from("orders")
            .update({ confirmation_email_error: msg })
            .eq("id", order.id);
          await alertAdmins(missingConfirmationProblem(order as Order, msg));
        }

        // Deux clients peuvent payer la dernière place en même temps : on garde
        // les deux paiements, et on prévient.
        const { data: inv } = await supabase
          .from("inventory")
          .select("total_slots, reserved_slots")
          .eq("year", (order as Order).season ?? CURRENT_YEAR)
          .maybeSingle();
        if (inv && inv.reserved_slots > inv.total_slots) {
          await alertAdmins(oversoldProblem(order as Order, inv));
        }

        // Attribution affilié (non-bloquant, idempotent). Ne touche ni
        // le prix, ni l'email, ni le statut de la commande.
        try {
          await attributeAffiliateCommission(
            supabase,
            order as {
              id: string;
              email?: string | null;
              telephone?: string | null;
              affiliate_code?: string | null;
            }
          );
        } catch (affError) {
          console.error(
            "Affiliate attribution error:",
            affError instanceof Error ? affError.message : "unknown"
          );
        }

        // Promo retour client : l'usage unique est désormais réservé à la
        // CRÉATION de la commande (cf. /api/orders + migration 0022), pas
        // ici. Une commande payée garde simplement sa réservation. Rien à
        // faire au paiement.

        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const { data: expired, error: updateError } = await supabase
          .from("orders")
          .update({ payment_status: "failed", updated_at: new Date().toISOString() })
          .eq("stripe_session_id", session.id)
          .eq("payment_status", "pending")
          .select("id, self_promo_amount")
          .maybeSingle();

        if (updateError && updateError.code !== "PGRST116") {
          console.error("Order update failed on expired:", session.id, updateError);
        }

        // Panier abandonné : relâcher la réservation self-promo si présente,
        // pour ne pas brûler la promo du client.
        if (expired && (expired as { self_promo_amount?: number }).self_promo_amount) {
          await releaseSelfPromoReservation(
            supabase,
            (expired as { id: string }).id
          );
        }
        break;
      }

      // Remboursement émis depuis le dashboard Stripe (ou par l'admin du
      // site : dans ce cas la commande est déjà `refunded` et ce bloc ne
      // fait rien). On ne traite que le remboursement INTÉGRAL : un
      // remboursement partiel laisse la commande payée et la place réservée.
      case "charge.refunded": {
        const charge = event.data.object;
        const paymentIntentId =
          typeof charge.payment_intent === "string"
            ? charge.payment_intent
            : charge.payment_intent?.id;

        if (!charge.refunded) {
          console.log("Partial refund ignored:", charge.id, charge.amount_refunded);
          break;
        }
        if (!paymentIntentId) {
          console.error("charge.refunded without payment_intent:", charge.id);
          break;
        }

        // La commande est liée à la session Checkout, pas au paiement :
        // on retrouve la session à partir du paiement.
        const sessions = await getStripe().checkout.sessions.list({
          payment_intent: paymentIntentId,
          limit: 1,
        });
        const session = sessions.data[0];
        if (!session) {
          console.error("charge.refunded: no checkout session for", paymentIntentId);
          break;
        }

        const refunds = await getStripe().refunds.list({ charge: charge.id, limit: 1 });
        const refundId = refunds.data[0]?.id ?? null;

        // Le filtre sur `paid` rend l'opération rejouable : une commande déjà
        // remboursée (par l'admin ou par un event rejoué) n'est pas retouchée
        // et ses places ne sont pas libérées une seconde fois.
        const now = new Date().toISOString();
        const { data: refunded, error: refundError } = await supabase
          .from("orders")
          .update({
            payment_status: "refunded",
            refunded_at: now,
            refund_reason: "Remboursement émis depuis Stripe",
            stripe_refund_id: refundId,
            updated_at: now,
          })
          .eq("stripe_session_id", session.id)
          .eq("payment_status", "paid")
          .select("*")
          .maybeSingle();

        if (refundError) {
          console.error("Order update failed on refund:", session.id, refundError);
          await unmarkEvent();
          return NextResponse.json({ error: "Refund sync failed" }, { status: 500 });
        }
        if (!refunded) break;

        const row = refunded as Order;
        const { error: invErr } = await supabase.rpc("release_slots", {
          target_year: row.season ?? CURRENT_YEAR,
          n: row.quantity ?? 1,
        });
        if (invErr) {
          console.error("Inventory release failed on refund:", row.id, invErr.message);
          await alertAdmins(unreleasedSlotsProblem(row, row.quantity ?? 1));
        } else {
          console.log(`Stripe refund synced: order ${row.id}, ${row.quantity ?? 1} slot(s) released`);
        }
        await notifyRefund(row);
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    if (markedEventId) {
      // L'event était authentique et marqué traité, mais le traitement a
      // levé : on retire la marque et on demande à Stripe de rejouer.
      await unmarkEvent().catch(() => {});
      return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
    }
    return NextResponse.json(
      { error: "Webhook signature verification failed." },
      { status: 400 }
    );
  }
}
