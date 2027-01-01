// ─── Avoir des parrains 2026 — logique serveur ─────────────────────
// Depuis l'édition 2027 il n'y a plus aucune remise, sauf l'engagement pris
// en 2026 : un client qui a amené au moins un filleul payant en 2026 a un
// avoir de REFERRER_CREDIT_EUR sur sa commande 2027, en saisissant son
// propre code.
//
// Usage unique : une utilisation max par (email, saison), matérialisée dans
// la table `self_promo_redemptions`. L'avoir n'existe que pour la saison
// REFERRER_CREDIT_SEASON : il ne se renouvelle pas.

import type Stripe from "stripe";
import type { createServiceRoleClient } from "@/lib/supabase/server";
import {
  REFERRER_CREDIT_EUR,
  REFERRAL_PROGRAM_SEASON,
  isReferrerCreditSeason,
} from "@/lib/referral";
import { escapeLike } from "@/lib/utils";

type ServiceClient = ReturnType<typeof createServiceRoleClient>;

export type SelfPromoEligibility = {
  /** Montant € applicable (0 si non éligible). */
  amountEur: number;
  /** Raison, pour debug/UX. */
  reason: "referrer" | "not_eligible";
};

/**
 * Calcule l'avoir d'un client pour la saison donnée : REFERRER_CREDIT_EUR
 * s'il a parrainé au moins un client payant en 2026, 0 sinon et 0 pour
 * toute autre saison que REFERRER_CREDIT_SEASON.
 *
 * Ne vérifie PAS l'usage unique (cf. hasRedeemedSelfPromo). Email
 * comparé en minuscules.
 */
export async function computeSelfPromo(
  supabase: ServiceClient,
  email: string,
  currentSeason: number
): Promise<SelfPromoEligibility> {
  if (!isReferrerCreditSeason(currentSeason)) {
    return { amountEur: 0, reason: "not_eligible" };
  }
  const normalized = email.trim().toLowerCase();
  const previousSeason = REFERRAL_PROGRAM_SEASON;

  // 1. Récupérer les commandes payées de ce client en saison N-1 (+ leurs
  //    codes parrain, pour compter les filleuls). Match insensible à la casse
  //    via ilike. On échappe `%` et `_` (jokers LIKE) car ils sont légaux
  //    dans un email et provoqueraient un sur-matching.
  const likePattern = escapeLike(normalized);
  const { data: prevOrders, error: prevErr } = await supabase
    .from("orders")
    .select("referral_code")
    .ilike("email", likePattern)
    .eq("season", previousSeason)
    .eq("payment_status", "paid");

  if (prevErr) {
    console.error("computeSelfPromo prevOrders failed:", prevErr.message);
    return { amountEur: 0, reason: "not_eligible" };
  }

  // Pas de commande payée la saison précédente → aucun droit.
  if (!prevOrders || prevOrders.length === 0) {
    return { amountEur: 0, reason: "not_eligible" };
  }

  // 2. A-t-il amené ≥1 filleul payant en saison N-1 ? On compte les
  //    commandes payées de N-1 dont `referred_by_code` est l'un de ses codes.
  const ownCodes = prevOrders
    .map((o) => (o as { referral_code: string | null }).referral_code)
    .filter((c): c is string => !!c);

  if (ownCodes.length > 0) {
    const { count, error: filleulErr } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .in("referred_by_code", ownCodes)
      .eq("season", previousSeason)
      .eq("payment_status", "paid");

    if (filleulErr) {
      console.error("computeSelfPromo filleul count failed:", filleulErr.message);
      // Fail-closed : ça touche à l'argent. Sur erreur DB on refuse la
      // remise (0€) plutôt que d'accorder un palier non vérifié.
      return { amountEur: 0, reason: "not_eligible" };
    } else if ((count ?? 0) >= 1) {
      return { amountEur: REFERRER_CREDIT_EUR, reason: "referrer" };
    }
  }

  // 3. A commandé en 2026 sans parrainer : aucun avoir.
  return { amountEur: 0, reason: "not_eligible" };
}

/**
 * Vrai si ce client a déjà utilisé son avoir de parrain pour la saison
 * donnée (usage unique). Une réservation posée par une commande jamais payée
 * ne compte pas : le client peut recommencer (cf. reclaimUnpaidSelfPromo).
 * Fail-closed : en cas d'erreur DB on renvoie `true` (= considéré déjà
 * utilisé → pas de remise), car ça touche à l'argent ; on préfère refuser une
 * remise que d'en accorder une non vérifiable.
 */
export async function hasRedeemedSelfPromo(
  supabase: ServiceClient,
  email: string,
  season: number
): Promise<boolean> {
  const { data, error } = await supabase
    .from("self_promo_redemptions")
    .select("order_id")
    .eq("email", email.trim().toLowerCase())
    .eq("season", season)
    .maybeSingle();

  if (error) {
    console.error("hasRedeemedSelfPromo failed:", error.message);
    return true;
  }
  if (!data) return false;

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("payment_status")
    .eq("id", data.order_id)
    .maybeSingle();
  if (orderError) console.error("hasRedeemedSelfPromo order failed:", orderError.message);
  return !order || !["pending", "failed"].includes(order.payment_status);
}

/**
 * Libère l'avoir retenu par une commande précédente jamais payée, pour que le
 * client qui revient de Stripe (carte refusée, retour arrière) ne perde pas sa
 * remise. L'ancienne session de paiement est fermée d'abord : il ne peut donc
 * jamais exister deux sessions remisées payables en même temps.
 *
 * Renvoie `false` si l'avoir est réellement utilisé, ou au moindre doute.
 */
export async function reclaimUnpaidSelfPromo(
  supabase: ServiceClient,
  stripe: Stripe,
  email: string,
  season: number
): Promise<boolean> {
  const { data: held } = await supabase
    .from("self_promo_redemptions")
    .select("order_id")
    .eq("email", email.trim().toLowerCase())
    .eq("season", season)
    .maybeSingle();
  if (!held) return false;

  // Commande absente : une autre requête est peut-être en train de la créer.
  const { data: order } = await supabase
    .from("orders")
    .select("payment_status, stripe_session_id")
    .eq("id", held.order_id)
    .maybeSingle();
  if (!order || !["pending", "failed"].includes(order.payment_status)) return false;

  try {
    const session = await stripe.checkout.sessions.retrieve(order.stripe_session_id);
    // Le webhook passera la commande en `failed`.
    if (session.status === "open") await stripe.checkout.sessions.expire(session.id);
    else if (session.status !== "expired") return false;
  } catch (e) {
    console.error("reclaimUnpaidSelfPromo failed:", e instanceof Error ? e.message : "unknown");
    return false;
  }

  const { error } = await supabase
    .from("self_promo_redemptions")
    .delete()
    .eq("order_id", held.order_id);
  return !error;
}
