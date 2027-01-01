import type { Locale } from "@/lib/i18n";

// Les deux adresses du site. Le français est sur qurbaniya.fr ; les autres
// langues sont sur le domaine international dès que NEXT_PUBLIC_INTL_URL est
// renseignée (en production seulement). Sans elle, tout reste sur le .fr : la
// bascule se fait et s'annule dans Vercel, suivie d'un redéploiement.
export const SITE_FR = "https://qurbaniya.fr";

const INTL_URL = (process.env.NEXT_PUBLIC_INTL_URL ?? "").trim().replace(/\/+$/, "");

export const HAS_INTL_SITE = INTL_URL !== "";
export const SITE_INTL = INTL_URL || SITE_FR;

/** Domaine qui porte les pages d'une langue. */
export function siteUrl(locale: Locale): string {
  return locale === "fr" ? SITE_FR : SITE_INTL;
}

/**
 * Lien vers une page de la langue `target` depuis une page en `current` :
 * adresse complète si la page est sur l'autre domaine, chemin simple sinon.
 */
export function crossSiteHref(path: string, target: Locale, current: Locale): string {
  return siteUrl(target) === siteUrl(current) ? path : `${siteUrl(target)}${path}`;
}

const bareHost = (host: string) => host.toLowerCase().replace(/^www\./, "");
const FR_HOST = new URL(SITE_FR).host;
const INTL_HOST = new URL(SITE_INTL).host;

export function isIntlHost(host: string | null): boolean {
  return HAS_INTL_SITE && bareHost(host ?? "") === bareHost(INTL_HOST);
}

// Chemins propres à une langue étrangère, et chemins servis sur les deux domaines.
const INTL_PATH = /^\/(en|ar|es|tr)(\/|$)/;
const SHARED_PATH = /^\/(api|_next|_vercel|opengraph-image)(\/|$)|\.[a-z0-9]+$/i;

/**
 * Adresse à laquelle renvoyer une visite arrivée sur le mauvais domaine, sinon
 * null. Un hôte inconnu (localhost, aperçu Vercel) sert toutes les pages.
 */
export function siteRedirect(host: string | null, pathname: string): string | null {
  if (!HAS_INTL_SITE || SHARED_PATH.test(pathname)) return null;
  const intlPage = INTL_PATH.test(pathname);
  if (isIntlHost(host)) {
    // Le domaine international n'a pas d'accueil propre : il ouvre en anglais.
    if (pathname === "/") return `${SITE_INTL}/en`;
    if (!intlPage) return `${SITE_FR}${pathname}`;
    return host?.toLowerCase() === INTL_HOST ? null : `${SITE_INTL}${pathname}`;
  }
  return intlPage && bareHost(host ?? "") === FR_HOST ? `${SITE_INTL}${pathname}` : null;
}
