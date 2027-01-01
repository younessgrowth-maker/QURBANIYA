import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { orderSchema } from "@/lib/validations";
import { ZodError } from "zod";
import { alertAdmins } from "@/lib/alerts";
import { getStripe, PRICE_MOUTON } from "@/lib/stripe";
import { HAS_INTL_SITE, SITE_INTL } from "@/lib/site";
import { getBaseUrl } from "@/lib/utils";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getInventory } from "@/lib/supabase/queries";
import { getBookingPhase } from "@/lib/booking";
import { PRICE_AMOUNT, CURRENT_YEAR, isOrderingOpen, isBeforeOpening, AID_YEAR, NEXT_AID_YEAR, ORDER_CUTOFF_DATE } from "@/lib/constants";
import { hasFullJourney, localePath, parseLocale, type Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { sanitizeReferralCode } from "@/lib/referral";
import { computeSelfPromo, reclaimUnpaidSelfPromo } from "@/lib/self-promo";
import { sanitizeAffiliateCode } from "@/lib/affiliate";
import { cleanSourceValue } from "@/lib/traffic-source";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

/** Les clients ne peuvent plus commander. Une alerte par jour au plus. */
function alertOrderingBroken(reason: string) {
  return alertAdmins({
    key: `ordering-broken:${new Date().toISOString().slice(0, 10)}`,
    title: "Un client n'a pas pu passer commande",
    detail: `La création de la commande a échoué avant le paiement : ${reason}. D'autres clients sont peut-être concernés.`,
    action: "Essayez de passer commande sur le site, puis vérifiez l'état de Stripe et de Supabase.",
  });
}

export async function POST(req: NextRequest) {
  // Déclarés en portée fonction pour que le catch puisse relâcher une
  // réservation self-promo orpheline (createServiceRoleClient / randomUUID
  // ne lèvent pas). orderId est embarqué dans le success_url Stripe.
  const supabase = createServiceRoleClient();
  const orderId = randomUUID();
  let selfPromoReserved = false;
  // Langue du client : messages, page Stripe, puis emails de la commande. Hors
  // du schéma Zod, comme la provenance : une valeur inattendue vaut « fr ».
  let locale: Locale = "fr";
  try {
    const body = await req.json();
    const requested = parseLocale(body?.locale);
    if (hasFullJourney(requested)) locale = requested;
    const t = getT(locale);

    if (isBeforeOpening()) {
      return NextResponse.json(
        {
          error: t(
            "Les réservations pour l'Aïd al-Adha {year} ne sont pas encore ouvertes. Inscrivez-vous sur la liste d'attente pour être prévenu(e).",
            { year: AID_YEAR }
          ),
          code: "not_open_yet",
        },
        { status: 403 }
      );
    }

    // Hard cutoff : aucune commande après le jour de l'Aïd. Vérifié AVANT le parse
    // pour court-circuiter Stripe et la DB si la fenêtre est fermée.
    if (!isOrderingOpen()) {
      return NextResponse.json(
        {
          error: t(
            "Les réservations pour l'Aïd al-Adha {year} sont closes. La prochaine édition ouvrira début {next}.",
            { year: AID_YEAR, next: NEXT_AID_YEAR }
          ),
          code: "aid_closed",
        },
        { status: 403 }
      );
    }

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
          error: t(
            "Trop de tentatives en peu de temps. Réessayez dans quelques minutes ou contactez-nous sur WhatsApp."
          ),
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
    if (getBookingPhase(inventory) === "upcoming") {
      return NextResponse.json(
        {
          error: t(
            "Les réservations pour l'Aïd al-Adha {year} ne sont pas encore ouvertes. Inscrivez-vous sur la liste d'attente pour être prévenu(e).",
            { year: AID_YEAR }
          ),
          code: "not_open_yet",
        },
        { status: 403 }
      );
    }
    if (inventory && (!inventory.isOpen || inventory.remaining <= 0)) {
      return NextResponse.json(
        {
          error: t(
            "Les réservations pour l'Aïd {year} sont complètes. Contactez-nous pour être inscrit sur liste d'attente.",
            { year: AID_YEAR }
          ),
          code: "inventory_full",
        },
        { status: 403 }
      );
    }
    if (inventory && inventory.remaining < quantity) {
      return NextResponse.json(
        {
          error: t(
            "Il ne reste que {left} mouton(s) disponible(s). Vous avez demandé {asked}. Ajustez votre commande ou contactez-nous via WhatsApp.",
            { left: inventory.remaining, asked: quantity }
          ),
          code: "inventory_insufficient",
        },
        { status: 403 }
      );
    }

    // orderId est pré-généré en tête de fonction. Embarqué dans le
    // success_url Stripe pour que /confirmation et /api/orders/by-session
    // exigent à la fois session_id ET order_id (PII protégée par 122 bits
    // d'entropie supplémentaires, contre lookup par session_id seul).

    // ─── Avoir des parrains 2026 ───
    // Plus aucune remise depuis l'édition 2027, sauf l'engagement pris en
    // 2026 : un client qui saisit SON PROPRE code et qui a parrainé au moins
    // un client payant en 2026 a un avoir, une seule fois. Tout autre code
    // est ignoré sans bloquer la commande.
    const requestedCode = sanitizeReferralCode(data.referred_by_code);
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
          const promo = await computeSelfPromo(supabase, data.email, CURRENT_YEAR);
          if (promo.amountEur > 0) {
            // Verrou d'usage unique posé MAINTENANT (avant la session
            // remisée), pas au webhook : on insère la réservation et on
            // laisse la contrainte unique(email, season) trancher. Un 2e
            // checkout concurrent échoue ici (23505) et n'a pas de remise →
            // ferme le TOCTOU. La réservation est relâchée si la commande
            // échoue/expire (cf. catch + insertError + webhook expired).
            const reserve = () =>
              supabase.from("self_promo_redemptions").insert({
                email: data.email.trim().toLowerCase(),
                season: CURRENT_YEAR,
                order_id: orderId,
                amount_eur: promo.amountEur,
              });
            let { error: reserveErr } = await reserve();
            // Avoir retenu par une tentative précédente jamais payée.
            if (
              reserveErr?.code === "23505" &&
              (await reclaimUnpaidSelfPromo(supabase, getStripe(), data.email, CURRENT_YEAR))
            ) {
              ({ error: reserveErr } = await reserve());
            }
            if (!reserveErr) {
              selfPromoReserved = true;
              selfPromoCode = requestedCode;
              selfPromoAmount = promo.amountEur;
              discountAmount = promo.amountEur;
            } else if (reserveErr.code !== "23505") {
              // Erreur DB autre que "déjà réservé" : pas de remise
              // (fail-closed sur l'argent), sans bloquer la commande.
              console.error("Self-promo reserve failed:", reserveErr);
            }
          }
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

    // ─── Coupon Stripe à usage unique pour l'avoir d'un parrain 2026 ───
    // Rattaché à la session via `discounts`. Aucun autre code n'est accepté
    // sur la page de paiement (`allow_promotion_codes` n'est pas activé).
    let stripeDiscounts: { coupon: string }[] | undefined;
    if (discountAmount > 0) {
      const couponName = t("Avoir parrain {code}", { code: selfPromoCode ?? "" });
      const coupon = await stripe.coupons.create({
        amount_off: discountAmount * 100,
        currency: "eur",
        duration: "once",
        max_redemptions: 1,
        name: couponName,
        metadata: {
          order_id: orderId,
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

    // Retour sur le domaine où la commande a été passée.
    const returnBase = HAS_INTL_SITE && locale !== "fr" && hasFullJourney(locale) ? SITE_INTL : getBaseUrl();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      // Le client hors zone euro peut payer dans sa monnaie, frais de change à sa
      // charge. `amount_total`, le webhook et les remboursements restent en euros.
      adaptive_pricing: { enabled: true },
      expires_at: sessionExpiresAt,
      ...(stripeDiscounts ? { discounts: stripeDiscounts } : {}),
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name:
                quantity === 1
                  ? t("Sacrifice Mouton — Qurbaniya")
                  : t("Sacrifice {n} Moutons — Qurbaniya", { n: quantity }),
              description:
                quantity === 1
                  ? t("Sacrifice au nom de {name} · Aïd el-Kébir {year}", {
                      name: data.sacrifices[0]?.niyyah ?? "",
                      year: AID_YEAR,
                    })
                  : t("{n} sacrifices · Aïd el-Kébir {year} · noms : {names}", {
                      n: quantity,
                      year: AID_YEAR,
                      names: data.sacrifices.map((s) => s.niyyah).join(", "),
                    }),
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
      ...(locale === "en" ? { locale: "en" as const } : {}),
      success_url: `${returnBase}${localePath("/confirmation", locale)}?session_id={CHECKOUT_SESSION_ID}&order_id=${orderId}`,
      cancel_url: `${returnBase}${localePath("/commander", locale)}?paiement=annule`,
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
        // Avoir parrain 2026 (visible dans le dashboard Stripe)
        ...(selfPromoCode ? { self_promo_code: selfPromoCode } : {}),
      },
    });

    const row = {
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
      discount_amount: discountAmount,
      // Édition de la commande.
      season: CURRENT_YEAR,
      // Avoir parrain 2026 : son propre code + montant.
      self_promo_code: selfPromoCode,
      self_promo_amount: selfPromoAmount,
      // Affiliation : passthrough du code (cookie qrb_aff). Aucune
      // incidence sur le prix/Stripe — la commission est attribuée
      // au webhook après paiement si l'affilié est approuvé.
      affiliate_code: sanitizeAffiliateCode(data.affiliate_code),
      // Provenance du visiteur. Hors du schéma Zod : une valeur absente ou
      // malformée ne doit jamais empêcher une commande.
      traffic_source: cleanSourceValue(body?.traffic?.source),
      traffic_campaign: cleanSourceValue(body?.traffic?.campaign),
    };
    // Langue et accord WhatsApp ne sont écrits que s'ils diffèrent de la valeur
    // par défaut. Colonne absente (migration 0034 ou 0035 pas encore appliquée,
    // PGRST204) : la commande passe quand même, sans eux.
    const extras = {
      ...(locale === "fr" ? {} : { locale }),
      ...(data.whatsapp_consent ? { whatsapp_consent: true } : {}),
    };
    let { error: insertError } = await supabase
      .from("orders")
      .insert({ ...row, ...extras });
    if (insertError?.code === "PGRST204" && Object.keys(extras).length > 0) {
      console.error("orders column missing, order saved without it:", insertError.message);
      ({ error: insertError } = await supabase.from("orders").insert(row));
    }

    if (insertError) {
      // Échec FATAL : on ne renvoie PAS checkout_url. Sans ligne en DB, un
      // paiement deviendrait une commande fantôme — le webhook ne trouverait
      // rien à réconcilier (ni email, ni décrément d'inventaire, ni code
      // parrain) : client débité, aucune trace. Mieux vaut un retry client.
      // La session Stripe créée mais non utilisée expire d'elle-même (~24h)
      // et reste invisible de notre DB.
      console.error("Order insert failed:", insertError);
      await alertOrderingBroken(insertError.message);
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
          error: t("Impossible d'enregistrer la commande. Réessayez dans quelques instants."),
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
      // Saisie invalide ou JSON illisible : l'erreur vient du visiteur.
      if (!(error instanceof ZodError) && !(error instanceof SyntaxError)) {
        await alertOrderingBroken(error.name);
      }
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
      { error: getT(locale)("Erreur lors de la création de la commande.") },
      { status: 400 }
    );
  }
}
