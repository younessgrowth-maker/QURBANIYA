// ─── Impact per sheep (source : Cheikh Omar, mars 2026) ───
export const MEALS_PER_SHEEP = 30;
export const FAMILIES_PER_SHEEP = 5;

// ─── Pricing ───
export const PRICE_AMOUNT = 140;
export const PRICE_DISPLAY = `${PRICE_AMOUNT}€`;

// ─── Multi-moutons par commande ───
// Le formulaire permet de commander 1 à 5 moutons en une transaction.
// Au-delà : message demandant de contacter via WhatsApp.
export const MAX_QUANTITY_PER_ORDER = 5;

// ─── Historical stats (source of truth) ───
export const STATS = {
  sacrificesCompleted: 300,
  mealsDistributed: 9000,   // 300 × MEALS_PER_SHEEP
  familiesFed: 1500,        // 300 × FAMILIES_PER_SHEEP
  rating: 5.0,              // = moyenne réelle Google (cf. lib/google-reviews)
} as const;

// Première édition de Qurbaniya (avant 2025, c'était une autre organisation :
// ne pas s'en prévaloir). Seule mention d'ancienneté autorisée sur le
// site : « depuis {SERVICE_SINCE_YEAR} » (pas de « X ans », qui devient faux
// chaque année, ni de taux de satisfaction non mesuré).
export const SERVICE_SINCE_YEAR = 2025;

// ═══ ÉDITION EN COURS — les seules valeurs à changer chaque année ═══════
// Tout le reste (libellés de dates, année affichée, JSON-LD, emails,
// référence commande, pages villes, landings traduites…) en est dérivé.
// Checklist passage à l'édition suivante :
//   1. Mettre à jour les 5 valeurs ci-dessous. Possible des mois à l'avance :
//      avant BOOKING_START_DATE, le site affiche « pas encore ouvert » et
//      collecte la liste d'attente de l'édition (cf. lib/booking).
//   2. Créer la ligne `inventory` de la nouvelle année dans Supabase.
//      Sans cette ligne, le site reste fermé (liste d'attente).
//   3. Figer la date de l'édition qui se termine dans PAST_AID_DATES
//      (lib/stripe-analytics.ts).
export const CURRENT_YEAR = 2027;
export const AID_HIJRI_YEAR = 1448; // 10 Dhul Hijjah de cette année hégirienne
// Date provisoire : à confirmer avec l'observation de la lune, ~10 jours avant.
export const AID_DATE = new Date("2027-05-16T06:00:00+02:00");

// Cut-off réel des commandes — date communiquée publiquement : 3h du matin
// (heure de Paris, UTC+2 en mai) le jour de l'Aïd, ce qui laisse 3h au cheikh
// pour finaliser la liste avant le sacrifice (06h).
export const ORDER_CUTOFF_DATE = new Date("2027-05-16T03:00:00+02:00");

// Première édition vendue sur ce site. Avant (2025), les ventes passaient
// par Shopify : pas de commandes en base ni de sessions de paiement.
export const FIRST_SITE_SEASON = 2026;

// Ouverture des réservations (heure de Paris, UTC+1 mi-mars). Aucune commande
// n'est acceptée avant, même si le stock est déjà configuré. Après, il faut
// en plus une ligne `inventory` ouverte pour l'année en cours.
export const BOOKING_START_DATE = new Date("2027-03-15T00:00:00+01:00");
// ═════════════════════════════════════════════════════════════════════════

// ─── Dérivés (ne pas modifier à la main) ───
export const AID_YEAR = String(CURRENT_YEAR);
// Édition suivante : utilisée par les textes « liste d'attente » hors saison.
export const NEXT_AID_YEAR = String(CURRENT_YEAR + 1);

// Jour calendaire de l'Aïd (heure de Paris), ramené à midi UTC pour que
// les décalages en jours et le formatage soient insensibles au fuseau.
const AID_DAY_UTC = (() => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(AID_DATE);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return Date.UTC(get("year"), get("month") - 1, get("day"), 12);
})();

/** Date à J+offset de l'Aïd (0 = jour de l'Aïd, -1 = Arafat, +1..+3 = tachriq). */
export function aidDay(offsetDays = 0): Date {
  return new Date(AID_DAY_UTC + offsetDays * 86_400_000);
}

/**
 * Nombre de jours CALENDAIRES (heure de Paris) entre `now` et le jour de
 * l'Aïd : 1 = veille, 0 = jour de l'Aïd, négatif = après. Indépendant du
 * fuseau de la machine qui exécute le code.
 */
export function daysUntilAidParis(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const todayUtc = Date.UTC(get("year"), get("month") - 1, get("day"), 12);
  return Math.round((AID_DAY_UTC - todayUtc) / 86_400_000);
}

/** Format ISO court `YYYY-MM-DD` à J+offset de l'Aïd. */
export function aidIso(offsetDays = 0): string {
  return aidDay(offsetDays).toISOString().slice(0, 10);
}

const FR_WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const FR_MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

// "long"    → mercredi 27 mai 2026      "full"  → 27 mai 2026
// "weekday" → mercredi 27 mai           "short" → 27 mai
export type AidDateStyle = "long" | "full" | "weekday" | "short";

/**
 * Libellé français d'une date relative à l'Aïd. Tables écrites à la main
 * (pas d'Intl) : rendu strictement identique serveur / navigateur, donc
 * aucun risque d'erreur d'hydratation dans les composants client.
 */
export function aidDateFr(offsetDays = 0, style: AidDateStyle = "full"): string {
  const d = aidDay(offsetDays);
  const weekday = FR_WEEKDAYS[d.getUTCDay()];
  const dayMonth = `${d.getUTCDate()} ${FR_MONTHS[d.getUTCMonth()]}`;
  switch (style) {
    case "long":
      return `${weekday} ${dayMonth} ${d.getUTCFullYear()}`;
    case "weekday":
      return `${weekday} ${dayMonth}`;
    case "short":
      return dayMonth;
    default:
      return `${dayMonth} ${d.getUTCFullYear()}`;
  }
}

/**
 * Même chose pour les landings traduites (en-GB, es-ES, ar, tr-TR…).
 * À n'utiliser que dans des composants serveur (Intl peut varier d'un
 * navigateur à l'autre).
 */
export function aidDateIntl(
  locale: string,
  offsetDays = 0,
  style: AidDateStyle = "full"
): string {
  const opts: Intl.DateTimeFormatOptions = { timeZone: "UTC", day: "numeric", month: "long" };
  if (style === "long" || style === "weekday") opts.weekday = "long";
  if (style === "long" || style === "full") opts.year = "numeric";
  return new Intl.DateTimeFormat(locale, opts)
    .format(aidDay(offsetDays))
    .replace(/[,،]\s*/g, " ");
}

export const AID_DATE_ISO = aidIso(0);                      // 2027-05-16
export const AID_DATE_LONG = aidDateFr(0, "long");          // dimanche 16 mai 2027
export const AID_DATE_FULL = aidDateFr(0, "full");          // 16 mai 2027
export const AID_DATE_WEEKDAY = aidDateFr(0, "weekday");    // dimanche 16 mai
export const AID_DATE_SHORT = aidDateFr(0, "short");        // 16 mai
export const ARAFAT_DATE_SHORT = aidDateFr(-1, "short");    // 15 mai
export const TASHRIQ_END_ISO = aidIso(3);                   // 2027-05-19
export const TASHRIQ_END_SHORT = aidDateFr(3, "short");     // 19 mai

const AID_MONTH_NAME = FR_MONTHS[aidDay(0).getUTCMonth()];
// « Mai 2026 » (badge Hero, image OG)
export const AID_MONTH_YEAR = `${AID_MONTH_NAME.charAt(0).toUpperCase()}${AID_MONTH_NAME.slice(1)} ${AID_YEAR}`;

// Les 3 jours de tachriq : « 28, 29 et 30 mai » / « du 28 au 30 mai ».
// Si la période chevauche deux mois, chaque jour porte son mois.
const tashriqSameMonth = aidDay(1).getUTCMonth() === aidDay(3).getUTCMonth();
export const TASHRIQ_DAYS_LABEL = tashriqSameMonth
  ? `${aidDay(1).getUTCDate()}, ${aidDay(2).getUTCDate()} et ${aidDateFr(3, "short")}`
  : `${aidDateFr(1, "short")}, ${aidDateFr(2, "short")} et ${aidDateFr(3, "short")}`;
export const TASHRIQ_RANGE_LABEL = tashriqSameMonth
  ? `du ${aidDay(1).getUTCDate()} au ${aidDateFr(3, "short")}`
  : `du ${aidDateFr(1, "short")} au ${aidDateFr(3, "short")}`;
// Période de validité du sacrifice : « du 27 au 30 mai ».
export const SACRIFICE_RANGE_LABEL =
  aidDay(0).getUTCMonth() === aidDay(3).getUTCMonth()
    ? `du ${aidDay(0).getUTCDate()} au ${aidDateFr(3, "short")}`
    : `du ${aidDateFr(0, "short")} au ${aidDateFr(3, "short")}`;

// Cut-off communiqué : « la nuit du 26 au 27 mai 2026 à 3h du matin ».
// L'heure reste un texte : si ORDER_CUTOFF_DATE change d'heure, l'adapter ici.
export const ORDER_CUTOFF_HOUR_LABEL = "3h du matin";
export const ORDER_CUTOFF_LABEL = `la nuit du ${
  aidDay(-1).getUTCMonth() === aidDay(0).getUTCMonth()
    ? aidDay(-1).getUTCDate()
    : aidDateFr(-1, "short")
} au ${AID_DATE_FULL} à ${ORDER_CUTOFF_HOUR_LABEL}`;

// « 15 mars 2027 » (heure de Paris)
export const BOOKING_START_LABEL = (() => {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(BOOKING_START_DATE)
    .split("-")
    .map(Number);
  return `${d} ${FR_MONTHS[m - 1]} ${y}`;
})();

export function isBeforeOpening(now: Date = new Date()): boolean {
  return now.getTime() < BOOKING_START_DATE.getTime();
}

// Hard cutoff pour les commandes — on n'accepte plus aucun paiement à partir
// du cut-off communiqué. Avant ça, le sacrifice est sourcé et préparé. Après,
// impossible de garantir l'exécution → on coupe l'API + l'UI.
// Faux également avant BOOKING_START_DATE.
export function isOrderingOpen(now: Date = new Date()): boolean {
  return !isBeforeOpening(now) && now.getTime() < ORDER_CUTOFF_DATE.getTime();
}

// ─── Contact ───
export const WHATSAPP_NUMBER = "33744798883";
export const WHATSAPP_DEFAULT_MESSAGE =
  `Salam, j'ai une question concernant le sacrifice de l'Aïd ${AID_YEAR}`;
export const whatsappUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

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
  notOpenYet = false
): UrgencyMessage {
  // Jours calendaires en heure de Paris : même résultat sur le serveur (UTC)
  // et dans le navigateur, donc pas d'écart d'un jour ni d'erreur d'hydratation.
  const daysUntilAid = Math.max(0, daysUntilAidParis(now));

  if (isBeforeOpening(now) || notOpenYet) {
    const opening = isBeforeOpening(now)
      ? `Ouverture le ${BOOKING_START_LABEL}`
      : "Ouverture prochaine";
    return {
      tier: "low",
      daysUntilAid,
      short: opening,
      long: `${opening} des réservations pour l'Aïd al-Adha ${AID_YEAR}. Inscrivez-vous sur la liste d'attente pour être prévenu(e) dès l'ouverture.`,
    };
  }

  // « Clôturé » suit la vraie clôture des commandes, pas le changement de
  // date : le matin de l'Aïd, tant que le cut-off n'est pas passé, on reste ouvert.
  if (!isOrderingOpen(now)) {
    return {
      tier: "closed",
      daysUntilAid: 0,
      short: "Réservations clôturées",
      long:
        "Les réservations pour l'Aïd al-Adha sont clôturées. Inscrivez-vous pour être averti de l'ouverture de l'édition suivante.",
    };
  }
  if (daysUntilAid <= 7) {
    return {
      tier: "critical",
      daysUntilAid,
      short:
        daysUntilAid === 0
          ? "Dernières heures pour réserver"
          : `Dernière ligne droite · ${daysUntilAid}j`,
      long:
        "Les dernières réservations ferment dans les prochains jours — ne tardez pas pour accomplir votre sacrifice en toute sérénité.",
    };
  }
  if (daysUntilAid <= 14) {
    return {
      tier: "high",
      daysUntilAid,
      short: `Moins de 2 semaines · ${daysUntilAid}j`,
      long:
        "Il vous reste moins de deux semaines pour réserver — sécurisez votre sacrifice avant la clôture.",
    };
  }
  if (daysUntilAid <= 30) {
    return {
      tier: "high",
      daysUntilAid,
      short: `Plus que ${daysUntilAid} jours avant l'Aïd`,
      long:
        "L'Aïd approche : réservez dès maintenant pour garantir votre sacrifice et recevoir votre preuve vidéo.",
    };
  }
  if (daysUntilAid <= 60) {
    return {
      tier: "medium",
      daysUntilAid,
      short: `Aïd dans ${daysUntilAid} jours · Réservez`,
      long:
        "L'Aïd approche et le nombre de moutons est limité. Anticipez votre sacrifice pour éviter la dernière minute.",
    };
  }
  return {
    tier: "low",
    daysUntilAid,
    short: `Aïd al-Adha · ${AID_DATE_FULL}`,
    long:
      `Anticipez votre sacrifice de l'Aïd al-Adha ${AID_YEAR} : réservez dès maintenant et confiez-nous l'essentiel en toute sérénité.`,
  };
}
