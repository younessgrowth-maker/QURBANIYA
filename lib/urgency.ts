import { AID_YEAR, daysUntilAidParis, isBeforeOpening, isOrderingOpen } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { aidLabel, bookingStartLabel } from "@/lib/locale-dates";
import { makeTranslate, type Translate } from "@/lib/translate";

// ─── Urgency message public (basé sur la vraie date de l'Aïd) ────────────
// Retourne un message d'urgence qui évolue naturellement à mesure que
// l'Aïd approche. Aucun chiffre inventé — la pression temporelle vient
// uniquement de la date réelle (AID_DATE). Tous les visiteurs voient
// le même message à une date donnée.
//
// Niveaux :
//   > 60j     → tier "low"      — on mentionne la date, invite à anticiper
//   31-60j    → tier "medium"   — signaler que l'Aïd approche
//   15-30j    → tier "high"     — "derniers jours pour réserver"
//    8-14j    → tier "high"     — "dernière semaine"
//    1-7j     → tier "critical" — "dernières réservations"
//   ≤ 0j      → tier "closed"   — "réservations clôturées"
// ─────────────────────────────────────────────────────────────────────────
export type UrgencyTier = "low" | "medium" | "high" | "critical" | "closed";

export interface UrgencyMessage {
  tier: UrgencyTier;
  daysUntilAid: number;
  short: string; // badge / compteur / sticky bar (max ~40 chars)
  long: string;  // exit popup / section offer (1 phrase complète)
}

// `notOpenYet` : à passer quand le stock n'est pas encore configuré alors que
// la date d'ouverture est atteinte (cf. lib/booking).
export function getUrgencyMessage(
  now: Date = new Date(),
  notOpenYet = false,
  locale: Locale = "fr",
  t: Translate = makeTranslate()
): UrgencyMessage {
  // Jours calendaires en heure de Paris : même résultat sur le serveur (UTC)
  // et dans le navigateur, donc pas d'écart d'un jour ni d'erreur d'hydratation.
  const daysUntilAid = Math.max(0, daysUntilAidParis(now));

  if (isBeforeOpening(now) || notOpenYet) {
    const opening = isBeforeOpening(now)
      ? t("Ouverture le {date}", { date: bookingStartLabel(locale) })
      : t("Ouverture prochaine");
    return {
      tier: "low",
      daysUntilAid,
      short: opening,
      long: t(
        "{opening} des réservations pour l'Aïd al-Adha {year}. Inscrivez-vous sur la liste d'attente pour être prévenu(e) dès l'ouverture.",
        { opening, year: AID_YEAR }
      ),
    };
  }

  // « Clôturé » suit la vraie clôture des commandes, pas le changement de
  // date : le matin de l'Aïd, tant que le cut-off n'est pas passé, on reste ouvert.
  if (!isOrderingOpen(now)) {
    return {
      tier: "closed",
      daysUntilAid: 0,
      short: t("Réservations clôturées"),
      long: t(
        "Les réservations pour l'Aïd al-Adha sont clôturées. Inscrivez-vous pour être averti de l'ouverture de l'édition suivante."
      ),
    };
  }
  if (daysUntilAid <= 7) {
    return {
      tier: "critical",
      daysUntilAid,
      short:
        daysUntilAid === 0
          ? t("Dernières heures pour réserver")
          : t("Dernière ligne droite · {days}j", { days: daysUntilAid }),
      long: t(
        "Les dernières réservations ferment dans les prochains jours — ne tardez pas pour accomplir votre sacrifice en toute sérénité."
      ),
    };
  }
  if (daysUntilAid <= 14) {
    return {
      tier: "high",
      daysUntilAid,
      short: t("Moins de 2 semaines · {days}j", { days: daysUntilAid }),
      long: t(
        "Il vous reste moins de deux semaines pour réserver — sécurisez votre sacrifice avant la clôture."
      ),
    };
  }
  if (daysUntilAid <= 30) {
    return {
      tier: "high",
      daysUntilAid,
      short: t("Plus que {days} jours avant l'Aïd", { days: daysUntilAid }),
      long: t(
        "L'Aïd approche : réservez dès maintenant pour garantir votre sacrifice et recevoir votre preuve vidéo."
      ),
    };
  }
  if (daysUntilAid <= 60) {
    return {
      tier: "medium",
      daysUntilAid,
      short: t("Aïd dans {days} jours · Réservez", { days: daysUntilAid }),
      long: t(
        "L'Aïd approche et le nombre de moutons est limité. Anticipez votre sacrifice pour éviter la dernière minute."
      ),
    };
  }
  return {
    tier: "low",
    daysUntilAid,
    short: t("Aïd al-Adha · {date}", { date: aidLabel(locale) }),
    long: t(
      "Anticipez votre sacrifice de l'Aïd al-Adha {year} : réservez dès maintenant et confiez-nous l'essentiel en toute sérénité.",
      { year: AID_YEAR }
    ),
  };
}
