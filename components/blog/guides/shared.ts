import { aidDateIntl, aidIso, daysUntilAidParis, type AidDateStyle } from "@/lib/constants";
import { DATE_SOURCES, EID_FITR_ISO, RAMADAN_START_ISO } from "@/lib/aid-dates";
import type { Locale } from "@/lib/i18n";

/** Sources des pages traduites (les mêmes que les pages françaises). */
export const SRC = {
  ...Object.fromEntries(Object.entries(DATE_SOURCES).map(([k, v]) => [k, v.url])),
  france3:
    "https://france3-regions.franceinfo.fr/auvergne-rhone-alpes/puy-de-dome/clermont-ferrand/le-mouton-reste-le-parent-pauvre-de-l-agriculture-pourquoi-l-agneau-de-l-aid-el-kebir-coute-si-cher-3355252.html",
  abattoir: "https://abattoir-halal.com/nos-produits/paiement/",
  ferme: "https://lafermedes3freres.fr/",
  interbev: "https://www.interbev.fr/indicateurs-de-prix-du-marche-ovin/",
  mayenne: "https://www.mayenne.gouv.fr/content/download/46845/321263/file/Affichette_Santions.pdf",
  ministere: "https://www.agriculture.gouv.fr/aid-el-kebir",
} as Record<
  keyof typeof DATE_SOURCES | "france3" | "abattoir" | "ferme" | "interbev" | "mayenne" | "ministere",
  string
>;

/** Dates de l'édition en cours dans une langue (rendu serveur uniquement). */
export function eidDates(intl: string) {
  const day = (offset: number) => aidDateIntl(intl, offset, "weekday");
  return {
    day,
    eid: day(0),
    eidLong: aidDateIntl(intl, 0, "long"),
    alt: day(1),
    arafah: day(-1),
    arafahLong: aidDateIntl(intl, -1, "long"),
    daysLeft: daysUntilAidParis(),
  };
}

/** Ramadan et Aïd el-Fitr de l'édition en cours : `start(6)` = 7e jour du mois. */
export function ramadanDates(intl: string) {
  const days = (iso: string) => Math.round((Date.parse(iso) - Date.parse(aidIso())) / 86_400_000);
  const from = (iso: string) => (offset = 0, style: AidDateStyle = "weekday") =>
    aidDateIntl(intl, days(iso) + offset, style);
  return { start: from(RAMADAN_START_ISO), fitr: from(EID_FITR_ISO), length: days(EID_FITR_ISO) - days(RAMADAN_START_ISO) };
}

// Réponses IslamQA absentes dans la langue (vérifié le 1er janvier 2027) :
// on renvoie alors vers la version anglaise, en le disant.
const FATWA_MISSING: Partial<Record<Locale, readonly number[]>> = {
  es: [143611, 145046, 296398, 436389],
  tr: [143611, 145046, 160395, 175475, 224032, 296398, 436389, 36596, 96741],
};
const IN_ENGLISH: Partial<Record<Locale, string>> = { es: "en inglés", tr: "İngilizce" };

/** Lien vers une réponse IslamQA, dans la langue de la page si elle existe. */
export function fatwa(locale: Locale, id: number): string {
  const missing = FATWA_MISSING[locale]?.includes(id);
  const label = `IslamQA ${id}${missing ? `, ${IN_ENGLISH[locale]}` : ""}`;
  return `[${label}](https://islamqa.info/${missing ? "en" : locale}/answers/${id})`;
}

/** Coucher du soleil, calculé à quelques minutes près : début et fin du Ramadan 2027. */
export const RAMADAN_SUNSETS: [string, string, string][] = [
  ["Paris", "17:59", "18:43"],
  ["Lille", "17:51", "18:39"],
  ["Lyon", "17:56", "18:35"],
  ["Marseille", "17:59", "18:35"],
  ["Strasbourg", "17:38", "18:22"],
  ["Toulouse", "18:14", "18:50"],
];

/** Lever du soleil le 16 mai 2027, calculé à quelques minutes près. */
export const EID_SUNRISES: [string, string][] = [
  ["Paris", "06:09"],
  ["Lille", "05:59"],
  ["Lyon", "06:09"],
  ["Marseille", "06:15"],
  ["Strasbourg", "05:48"],
  ["Toulouse", "06:30"],
];

/** Coucher du soleil le 15 mai, calculé ; mêmes valeurs que /blog/jour-arafat. */
export const SUNSETS = {
  Paris: "21:24",
  Lille: "21:27",
  Lyon: "21:03",
  Marseille: "20:54",
  Strasbourg: "21:01",
  Toulouse: "21:11",
} as const;

export const UPDATED = "2026-12-26";
