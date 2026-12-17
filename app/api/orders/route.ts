import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { orderSchema } from "@/lib/validations";
import { getStripe, PRICE_MOUTON } from "@/lib/stripe";
import { getBaseUrl, canonicalEmail } from "@/lib/utils";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getInventory } from "@/lib/supabase/queries";
import { PRICE_AMOUNT, CURRENT_YEAR, isOrderingOpen, AID_YEAR, NEXT_AID_YEAR, ORDER_CUTOFF_DATE } from "@/lib/constants";
import {
  sanitizeReferralCode,
  REFERRAL_DISCOUNT_EUR,
} from "@/lib/referral";
import { computeSelfPromo } from "@/lib/self-promo";
import { sanitizeAffiliateCode } from "@/lib/affiliate";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  // Déclarés en portée fonction pour que le catch puisse relâcher une
  // réservation self-promo orpheline (createServiceRoleClient / randomUUID
  // ne lèvent pas). orderId est embarqué dans le success_url Stripe.
  const supabase = createServiceRoleClient();
  const orderId = randomUUID();
  let selfPromoReserved = false;
  try {
    // Hard cutoff : aucune commande après le jour de l'Aïd. Vérifié AVANT le parse
    // pour court-circuiter Stripe et la DB si la fenêtre est fermée.
    if (!isOrderingOpen()) {
      return NextResponse.json(
        {
          error:
            `Les réservations pour l'Aïd al-Adha ${AID_YEAR} sont closes. La prochaine édition ouvrira début ${NEXT_AID_YEAR}.`,
          code: "aid_closed",
        },
        { status: 403 }
      );
    }

    const body = await req.json();
    const data = orderSchema.parse(body);

    // Anti-abus : chaque appel crée une session Stripe live et une ligne
    // `pending` que le cron de relance emailera ensuite. Seuils larges pour
    // ne jamais gêner un vrai client (réseau partagé, plusieurs essais).
    const ip = getClientIp(req);
    if (
      (await isRateLimited(`orders:ip:${ip}`, 30, 10 * 60 * 1000)) ||
      (await isRateLimited(`orders:email:${data.email}`, 8, 60 * 60 * 1000))
    ) {
      return NextResponse.json(
        {
          error:
            "Trop de tentatives en peu de temps. Réessayez dans quelques minutes ou contactez-nous sur WhatsApp.",
        },
        { status: 429 }
      );
    }

    // Garde-fou : refuser la commande si les réservations sont closes ou complètes.
    // Fail-open si Supabase injoignable (inventory null) — on préfère accepter une
    // commande qu'on pourra gérer manuellement plutôt que bloquer tout le tunnel
    // sur un glitch Supabase.
    const quantity = Math.max(1, Math.min(5, data.quantity ?? 1));

    const inventory = await getInventory(CURRENT_YEAR);
    if (inventory && (!inventory.isOpen || inventory.remaining <= 0)) {
      return NextResponse.json(
        {
          error: `Les réservations pour l'Aïd ${AID_YEAR} sont complètes. Contactez-nous pour être inscrit sur liste d'attente.`,
          code: "inventory_full",
        },
        { status: 403 }
      );
    }
    if (inventory && inventory.remaining < quantity) {
      return NextResponse.json(
        {
          error: `Il ne reste que ${inventory.remaining} mouton(s) disponible(s). Vous avez demandé ${quantity}. Ajustez votre commande ou contactez-nous via WhatsApp.`,
          code: "inventory_insufficient",
        },
        { status: 403 }
      );
    }

    // orderId est pré-généré en tête de fonction. Embarqué dans le
    // success_url Stripe pour que /confirmation et /api/orders/by-session
    // exigent à la fois session_id ET order_id (PII protégée par 122 bits
    // d'entropie supplémentaires, contre lookup par session_id seul).

    // ─── Codes : résoudre le rôle du code saisi (filleul vs self-promo) ───
    // On ne fait confiance qu'à un code dont la commande propriétaire est
    // `paid`. Fail-open silencieux : si le code est invalide/inconnu/non
    // éligible, on continue sans réduction (l'utilisateur n'est jamais bloqué).
    //
    // Deux rôles possibles pour un même code :
    //  - code d'UN AUTRE client  → rôle filleul (−15€, cf. migration 0011)
    //  - SON PROPRE code         → promo retour client (10/20€, migration 0021),
    //                              usage unique, saison courante seulement.
    const requestedCode = sanitizeReferralCode(data.referred_by_code);
    let referredByCode: string | null = null;
    let referrerOrderId: string | null = null;
    let selfPromoCode: string | null = null;
    let selfPromoAmount = 0;
    let discountAmount = 0;

    if (requestedCode) {
      const { data: owner } = await supabase
        .from("orders")
        .select("id, payment_status, email")
        .eq("referral_code", requestedCode)
        .maybeSingle();

      if (owner && owner.payment_status === "paid") {
        const sameEmail = owner.email?.toLowerCase() === data.email.toLowerCase();
        if (sameEmail) {
          // ── Promo retour client : le client utilise SON propre code ──
          // Éligibilité calculée sur l'activité de la saison précédente.
          const promo = await computeSelfPromo(supabase, data.email, CURRENT_YEAR);
          if (promo.amountEur > 0) {
            // Verrou d'usage unique posé MAINTENANT (avant la session
            // remisée), pas au webhook : on insère la réservation et on
            // laisse la contrainte unique(email, season) trancher. Un 2e
            // checkout concurrent échoue ici (23505) et n'a pas de remise →
            // ferme le TOCTOU. La réservation est relâchée si la commande
            // échoue/expire (cf. catch + insertError + webhook expired).
            const { error: reserveErr } = await supabase
              .from("self_promo_redemptions")
              .insert({
                email: data.email.trim().toLowerCase(),
                season: CURRENT_YEAR,
                order_id: orderId,
                amount_eur: promo.amountEur,
              });
            if (!reserveErr) {
              selfPromoReserved = true;
              selfPromoCode = requestedCode;
              selfPromoAmount = promo.amountEur;
              discountAmount = promo.amountEur;
            } else if ((reserveErr as { code?: string }).code !== "23505") {
              // Erreur DB autre que "déjà réservé" : pas de remise
              // (fail-closed sur l'argent), sans bloquer la commande.
              console.error("Self-promo reserve failed:", reserveErr);
            }
          }
        } else if (canonicalEmail(owner.email) === canonicalEmail(data.email)) {
          // ── Même boîte mail sous une autre écriture (suffixe +tag, points
          // Gmail) : c'est le parrain lui-même. Ni remise filleul, ni
          // filleul compté pour l'avoir du parrain.
        } else {
          // ── Rôle filleul : code d'un autre client ──
          referredByCode = requestedCode;
          referrerOrderId = owner.id;
          discountAmount = REFERRAL_DISCOUNT_EUR;
        }
      }
    }

    // Mode cadeau : nettoyer/normaliser les champs avant persistance.
    const isGift = !!data.is_gift && !!data.recipient_name?.trim();
    const recipientName = isGift ? data.recipient_name?.trim() || null : null;
    const recipientMessage = isGift ? data.recipient_message?.trim() || null : null;
    const notifyRecipient = isGift && !!data.notify_recipient;
    const recipientEmail = notifyRecipient ? data.recipient_email?.trim() || null : null;

    const stripe = getStripe();

    // ─── Création d'un coupon Stripe ad-hoc si une réduction s'applique ───
    // Coupon "once" rattaché à la session via `discounts`. Couvre les deux
    // cas (filleul ou promo retour client) — un seul code par commande, donc
    // un seul coupon. Plus traçable dans le dashboard Stripe que d'ajuster
    // unit_amount à la main.
    // NB: incompatible avec `allow_promotion_codes` (Stripe refuse les deux
    // en même temps), donc on désactive la saisie d'autre code promo dès
    // qu'une réduction est déjà appliquée.
    let stripeDiscounts: { coupon: string }[] | undefined;
    if (discountAmount > 0) {
      const couponName = referredByCode
        ? `Parrainage ${referredByCode}`
        : `Retour client ${selfPromoCode}`;
      const coupon = await stripe.coupons.create({
        amount_off: discountAmount * 100,
        currency: "eur",
        duration: "once",
        max_redemptions: 1,
        name: couponName,
        metadata: {
          order_id: orderId,
          ...(referredByCode ? { referred_by_code: referredByCode } : {}),
          ...(selfPromoCode ? { self_promo_code: selfPromoCode } : {}),
        },
      });
      stripeDiscounts = [{ coupon: coupon.id }];
    }

    // La session Stripe expire au plus tard à la clôture des commandes :
    // sans ça elle reste payable 24 h, donc après le sacrifice. Stripe
    // impose une durée minimale de 30 minutes.
    const nowSec = Math.floor(Date.now() / 1000);
    const cutoffSec = Math.floor(ORDER_CUTOFF_DATE.getTime() / 1000);
    const sessionExpiresAt = Math.max(
      nowSec + 31 * 60,
      Math.min(nowSec + 23 * 60 * 60, cutoffSec)
    );

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      expires_at: sessionExpiresAt,
      ...(stripeDiscounts
        ? { discounts: stripeDiscounts }
        : { allow_promotion_codes: true }),
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name:
                quantity === 1
                  ? "Sacrifice Mouton — Qurbaniya"
                  : `Sacrifice ${quantity} Moutons — Qurbaniya`,
              description:
                quantity === 1
                  ? `Sacrifice au nom de ${data.sacrifices[0]?.niyyah ?? ""} · Aïd el-Kébir ${AID_YEAR}`
                  : `${quantity} sacrifices · Aïd el-Kébir ${AID_YEAR} · noms : ${data.sacrifices
                      .map((s) => s.niyyah)
                      .join(", ")}`,
            },
            unit_amount: PRICE_MOUTON,
          },
          // Multi-moutons : Stripe multiplie unit_amount par quantity côté
          // facturation. La somme totale chargée = PRICE_MOUTON × quantity
          // − (discount éventuel sur la session).
          quantity,
        },
      ],
      mode: "payment",
      success_url: `${getBaseUrl()}/confirmation?session_id={CHECKOUT_SESSION_ID}&order_id=${orderId}`,
      cancel_url: `${getBaseUrl()}/commander`,
      customer_email: data.email,
      metadata: {
        order_id: orderId,
        prenom: data.prenom,
        nom: data.nom,
        telephone: data.telephone || "",
        // On garde intention/niyyah top-level (1er sacrifice) en métadata
        // pour faciliter la lecture rapide dans le dashboard Stripe.
        intention: data.sacrifices[0]?.intention ?? "pour_moi",
        niyyah: data.sacrifices[0]?.niyyah ?? "",
        // Quantité (visible dans le dashboard Stripe + lue par le webhook
        // pour décrémenter l'inventaire de N slots).
        quantity: String(quantity),
        // Mode cadeau (visible dans le dashboard Stripe)
        is_gift: isGift ? "1" : "0",
        ...(recipientName ? { recipient_name: recipientName } : {}),
        ...(recipientEmail ? { recipient_email: recipientEmail } : {}),
        // Parrainage (visible dans le dashboard Stripe)
        ...(referredByCode ? { referred_by_code: referredByCode } : {}),
        // Promo retour client (visible dans le dashboard Stripe)
        ...(selfPromoCode ? { self_promo_code: selfPromoCode } : {}),
      },
    });

    const { error: insertError } = await supabase.from("orders").insert({
      id: orderId,
      prenom: data.prenom,
      nom: data.nom,
      email: data.email,
      telephone: data.telephone || "",
      // Top-level miroir : 1er sacrifice. /admin et /admin/analytics
      // continuent à fonctionner sans changement (lecture simple).
      // La liste complète est dans la colonne sacrifices (jsonb).
      intention: data.sacrifices[0]?.intention ?? "pour_moi",
      niyyah: data.sacrifices[0]?.niyyah ?? "",
      sacrifices: data.sacrifices,
      quantity,
      payment_status: "pending",
      payment_method: "stripe",
      stripe_session_id: session.id,
      // amount reste le PRIX UNITAIRE (140€). Le total payé = amount ×
      // quantity − discount_amount, lu cohérence /admin et /admin/analytics.
      amount: PRICE_AMOUNT,
      is_gift: isGift,
      recipient_name: recipientName,
      recipient_message: recipientMessage,
      notify_recipient: notifyRecipient,
      recipient_email: recipientEmail,
      referred_by_code: referredByCode,
      referrer_order_id: referrerOrderId,
      discount_amount: discountAmount,
      // Édition de la commande (sert au calcul de la promo retour client).
      season: CURRENT_YEAR,
      // Promo retour client (self-promo) : son propre code + montant.
      self_promo_code: selfPromoCode,
      self_promo_amount: selfPromoAmount,
      // Affiliation : passthrough du code (cookie qrb_aff). Aucune
      // incidence sur le prix/Stripe — la commission est attribuée
      // au webhook après paiement si l'affilié est approuvé.
      affiliate_code: sanitizeAffiliateCode(data.affiliate_code),
    });

    if (insertError) {
      // Échec FATAL : on ne renvoie PAS checkout_url. Sans ligne en DB, un
      // paiement deviendrait une commande fantôme — le webhook ne trouverait
      // rien à réconcilier (ni email, ni décrément d'inventaire, ni code
      // parrain) : client débité, aucune trace. Mieux vaut un retry client.
      // La session Stripe créée mais non utilisée expire d'elle-même (~24h)
      // et reste invisible de notre DB.
      console.error("Order insert failed:", insertError);
      // La commande n'existera pas → relâcher la réservation self-promo
      // pour que le client retrouve sa promo lors d'un retry.
      if (selfPromoReserved) {
        await supabase
          .from("self_promo_redemptions")
          .delete()
          .eq("order_id", orderId);
      }
      return NextResponse.json(
        {
          error:
            "Impossible d'enregistrer la commande. Réessayez dans quelques instants.",
          code: "order_insert_failed",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ checkout_url: session.url });
  } catch (error) {
    // Ne JAMAIS logger l'objet error brut: Zod errors contiennent les valeurs
    // soumises par l'utilisateur (email, téléphone, niyyah). Vercel logs sont
    // exportables → fuite PII.
    if (error instanceof Error) {
      console.error("Order error:", error.name, error.message);
    } else {
      console.error("Order error: unknown");
    }
    // Relâcher une réservation self-promo orpheline (ex : Stripe lève après
    // la réservation mais avant l'insert de la commande). Best-effort.
    if (selfPromoReserved) {
      try {
        await supabase
          .from("self_promo_redemptions")
          .delete()
          .eq("order_id", orderId);
      } catch (relError) {
        console.error(
          "Self-promo release in catch failed:",
          relError instanceof Error ? relError.message : "unknown"
        );
      }
    }
    return NextResponse.json(
      { error: "Erreur lors de la création de la commande." },
      { status: 400 }
    );
  }
}
