// ─── Avoir des parrains 2026 — helpers client-safe ──────────────────
// Depuis l'édition 2027, Qurbaniya ne propose plus aucune remise : ni
// parrainage, ni code promo, ni offre de fidélité.
//
// Seule exception, pour tenir l'engagement pris en 2026 : un client qui a
// amené au moins un filleul payant en 2026 dispose d'un avoir sur sa
// commande 2027, en saisissant son propre code. Usage unique.
// Cf. lib/self-promo.ts.

const CODE_LENGTH = 6;

/** Montant de l'avoir promis aux parrains de l'édition 2026. */
export const REFERRER_CREDIT_EUR = 20;
/** Édition pendant laquelle les parrainages ont eu lieu. */
export const REFERRAL_PROGRAM_SEASON = 2026;
/** Seule édition où l'avoir est utilisable. */
export const REFERRER_CREDIT_SEASON = 2027;

/** Vrai si l'avoir est utilisable pendant cette édition. */
export function isReferrerCreditSeason(season: number): boolean {
  return season === REFERRER_CREDIT_SEASON;
}

/**
 * Nettoie un code saisi. Accepte tout code alphanumérique de 6 caractères :
 * les codes historiques (backfill) contiennent des 0 et des 1.
 */
export function sanitizeReferralCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.toUpperCase().trim().replace(/[^A-Z0-9]/g, "");
  if (cleaned.length !== CODE_LENGTH) return null;
  return cleaned;
}
