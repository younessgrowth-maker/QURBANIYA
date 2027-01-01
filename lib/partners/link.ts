import { siteUrl } from "@/lib/site";

// Chaque partenaire a son lien : utm_source = type, utm_campaign = nom. Les
// commandes et inscriptions venues de là portent ces deux valeurs
// (lib/traffic-source.ts), sans table supplémentaire.

export const PARTNER_KINDS = {
  mosquee: "Mosquée",
  association: "Association",
  commerce: "Commerce",
  createur: "Créateur de contenu",
} as const;
export type PartnerKind = keyof typeof PARTNER_KINDS;

export function isPartnerKind(value: unknown): value is PartnerKind {
  return typeof value === "string" && Object.hasOwn(PARTNER_KINDS, value);
}

/** « Mosquée de Créteil » → « mosquee-de-creteil ». Vide si rien d'exploitable. */
export function partnerSlug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 50)
    .replace(/^-+|-+$/g, "");
}

export function partnerUrl(kind: PartnerKind, name: string): string {
  return `${siteUrl("fr")}/?utm_source=${kind}&utm_campaign=${partnerSlug(name)}`;
}
