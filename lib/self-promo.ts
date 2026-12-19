// ─── Avoir des parrains 2026 — logique serveur ─────────────────────
// Depuis l'édition 2027 il n'y a plus aucune remise, sauf l'engagement pris
// en 2026 : un client qui a amené au moins un filleul payant en 2026 a un
// avoir de REFERRER_CREDIT_EUR sur sa commande 2027, en saisissant son
// propre code.
//
// Usage unique : une utilisation max par (email, saison), matérialisée dans
// la table `self_promo_redemptions`. L'avoir n'existe que pour la saison
// REFERRER_CREDIT_SEASON : il ne se renouvelle pas.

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
 * donnée (usage unique). Fail-closed : en cas d'erreur DB on renvoie `true`
 * (= considéré déjà utilisé → pas de remise), car ça touche à l'argent ; on
 * préfère refuser une remise que d'en accorder une non vérifiable.
 */
export async function hasRedeemedSelfPromo(
  supabase: ServiceClient,
  email: string,
  season: number
): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  const { data, error } = await supabase
    .from("self_promo_redemptions")
    .select("id")
    .eq("email", normalized)
    .eq("season", season)
    .maybeSingle();

  if (error) {
    console.error("hasRedeemedSelfPromo failed:", error.message);
    return true;
  }
  return !!data;
}
