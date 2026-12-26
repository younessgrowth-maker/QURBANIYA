import { aidDateIntl, daysUntilAidParis } from "@/lib/constants";
import { DATE_SOURCES } from "@/lib/aid-dates";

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
