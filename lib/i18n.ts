// ─── i18n config — articles blog multilingues ─────────────────────────────
// Mai 2026 : on étend le blog FR vers EN / AR / TR / ES pour capter du
// trafic SEO international (Aïd al-Adha = recherche mondiale).
//
// Architecture choisie : 1 dossier par langue (app/en/blog/, app/ar/blog/,
// etc.) avec 1 fichier statique par article. Pas de [lang] dynamique pour
// rester cohérent avec le pattern existant et garder du SSG.
//
// Chaque article a un slug SEO-optimisé par langue (pas une transliteration
// littérale, mais ce que les locuteurs natifs taperaient sur Google).

import { crossSiteHref, HAS_INTL_SITE, siteUrl } from "@/lib/site";

export const LOCALES = ["fr", "en", "ar", "tr", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

export interface LocaleConfig {
  code: Locale;
  label: string;          // Nom natif de la langue
  flag: string;           // Emoji du switcher (plusieurs pays possibles)
  dir: "ltr" | "rtl";     // Direction d'écriture
  htmlLang: string;       // Attribut lang HTML standard
  baseUrl: string;        // Préfixe d'URL pour cette langue (sans trailing slash)
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  fr: { code: "fr", label: "Français",  flag: "🇫🇷", dir: "ltr", htmlLang: "fr-FR", baseUrl: ""    },
  en: { code: "en", label: "English",   flag: "🇬🇧 🇺🇸", dir: "ltr", htmlLang: "en",    baseUrl: "/en" },
  ar: { code: "ar", label: "العربية",   flag: "🇸🇦", dir: "rtl", htmlLang: "ar",    baseUrl: "/ar" },
  tr: { code: "tr", label: "Türkçe",    flag: "🇹🇷", dir: "ltr", htmlLang: "tr",    baseUrl: "/tr" },
  es: { code: "es", label: "Español",   flag: "🇪🇸", dir: "ltr", htmlLang: "es",    baseUrl: "/es" },
};

// ─── Parcours client traduit ───────────────────────────────────────────────
// Langues où l'accueil, la commande, le suivi et les emails existent en entier
// (textes : lib/messages). Les autres langues mènent aux pages françaises.
export const FULL_LOCALES: readonly Locale[] = ["fr", "en", "ar"];

export function hasFullJourney(locale: Locale): boolean {
  return FULL_LOCALES.includes(locale);
}

const JOURNEY_PATHS: Record<string, Partial<Record<Locale, string>>> = {
  "/commander": { en: "/en/order", ar: "/ar/order" },
  "/confirmation": { en: "/en/confirmation", ar: "/ar/confirmation" },
  "/ma-commande": { en: "/en/my-order", ar: "/ar/my-order" },
  "/ma-video": { en: "/en/my-video", ar: "/ar/my-video" },
  "/faq": { en: "/en#faq", ar: "/ar#faq" },
};

/** Langue d'une commande ou d'une requête : inconnue ou absente → français. */
export function parseLocale(value: unknown): Locale {
  return LOCALES.includes(value as Locale) ? (value as Locale) : DEFAULT_LOCALE;
}

/**
 * Langue des emails d'un inscrit à la liste d'attente : sa source commence par
 * « en_ », « es_ »… Français tant que la langue n'a pas le parcours complet.
 */
export function sourceLocale(source: string | null | undefined): Locale {
  const locale = parseLocale(source?.match(/^([a-z]{2})_/)?.[1]);
  return hasFullJourney(locale) ? locale : "fr";
}

/**
 * Adresse d'une page du parcours (donnée en français) dans une langue :
 * `/commander` → `/en/order`, `/ma-commande/<id>` → `/en/my-order/<id>`, `/` → `/en`.
 * Page non traduite : adresse française inchangée.
 */
export function localePath(path: string, locale: Locale): string {
  if (!hasFullJourney(locale)) return path;
  if (path === "/") return LOCALE_CONFIG[locale].baseUrl || "/";
  const [, head, tail] = path.match(/^(\/[^/?#]+)(.*)$/) ?? [];
  const target = head && JOURNEY_PATHS[head]?.[locale];
  return target ? `${target}${tail}` : path;
}

/** Langue de la page que `localePath` désigne : le français si elle n'est pas traduite. */
function pathLocale(path: string, locale: Locale): Locale {
  const translated = localePath(path, locale);
  return translated.startsWith(`/${locale}`) ? locale : "fr";
}

/** Comme `localePath`, pour un lien : adresse complète si la page est sur l'autre domaine. */
export function localeHref(path: string, locale: Locale): string {
  return crossSiteHref(localePath(path, locale), pathLocale(path, locale), locale);
}

/** Adresse complète d'une page du parcours, avec son domaine (emails, balises). */
export function localeUrl(path: string, locale: Locale): string {
  return `${siteUrl(pathLocale(path, locale))}${localePath(path, locale)}`.replace(/\/$/, "");
}

/**
 * Balises hreflang d'une page. `fr` sans pays : la Belgique, la Suisse et le
 * Québec sont concernés aussi. Visiteur d'une autre langue (x-default) :
 * l'anglais dès que le domaine international existe.
 */
export function hreflang(locales: readonly Locale[], url: (l: Locale) => string): Record<string, string> {
  const fallback = HAS_INTL_SITE && locales.includes("en") ? "en" : locales.includes("fr") ? "fr" : "en";
  return {
    ...Object.fromEntries(locales.map((l) => [l, url(l)])),
    "x-default": url(fallback),
  };
}

/** Adresse d'une page du parcours dans chaque langue où elle existe (sitemap, hreflang). */
export function journeyAlternates(path: string, locale: Locale) {
  return {
    canonical: localeUrl(path, locale),
    languages: hreflang(FULL_LOCALES, (l) => localeUrl(path, l)),
  };
}

// Accordés à « الأضحية » (féminin), seul nom numéroté du parcours.
const ORDINALS_AR = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة"];

/** « 1er », « 2e »… ; « 1st », « 2nd »… */
export function ordinal(n: number, locale: Locale): string {
  if (locale === "en") return `${n}${["th", "st", "nd", "rd"][n] ?? "th"}`;
  if (locale === "ar") return ORDINALS_AR[n - 1] ?? String(n);
  return n === 1 ? "1er" : `${n}e`;
}

/** L'inverse : `/en/my-order/<id>` → `/ma-commande/<id>`. */
function frenchPath(path: string): string {
  for (const [fr, slugs] of Object.entries(JOURNEY_PATHS)) {
    for (const slug of Object.values(slugs)) {
      if (path === slug || path.startsWith(`${slug}/`)) return fr + path.slice(slug.length);
    }
  }
  return path;
}

// ─── Mapping des slugs blog par langue ─────────────────────────────────────
// On ne fait PAS une transliteration littérale : chaque slug est optimisé
// pour la requête SEO la plus tapée dans la langue cible.
//
// La clé est le slug FR (canonical). Les valeurs sont les slugs locaux.

export interface BlogArticleI18n {
  fr: string;
  en: string;
  ar: string;
  tr: string;
  es: string;
}

export const BLOG_ARTICLES_I18N: Record<string, BlogArticleI18n> = {
  "jour-arafat": {
    fr: "jour-arafat",
    en: "day-of-arafah",
    ar: "yawm-arafah",
    tr: "arefe-gunu",
    es: "dia-de-arafah",
  },
  "date-aid-al-adha": {
    fr: "date-aid-al-adha",
    en: "eid-al-adha-date",
    ar: "tarikh-eid-al-adha",
    tr: "kurban-bayrami-tarihi",
    es: "fecha-eid-al-adha",
  },
  "sacrifice-aid-en-ligne-comment-ca-marche": {
    fr: "sacrifice-aid-en-ligne-comment-ca-marche",
    en: "online-qurbani-how-it-works",
    ar: "qurbani-online-kayfa-yaamal",
    tr: "online-kurban-nasil-yapilir",
    es: "qurbani-online-como-funciona",
  },
  "prix-mouton-aid": {
    fr: "prix-mouton-aid",
    en: "sheep-price-france",
    ar: "siar-al-kharuf-fransa",
    tr: "fransa-koyun-fiyati",
    es: "precio-cordero-francia",
  },
  "tabaski": {
    fr: "tabaski",
    en: "tabaski",
    ar: "tabaski",
    tr: "tabaski",
    es: "tabaski",
  },
  "date-ramadan": {
    fr: "date-ramadan",
    en: "ramadan-eid-al-fitr-date",
    ar: "tarikh-ramadan-eid-al-fitr",
    tr: "ramazan-tarihi",
    es: "fecha-ramadan",
  },
  "premiers-jours-dhoul-hijja": {
    fr: "premiers-jours-dhoul-hijja",
    en: "first-ten-days-dhul-hijjah",
    ar: "ashr-dhul-hijjah",
    tr: "zilhicce-ilk-on-gun",
    es: "primeros-diez-dias-dhul-hijjah",
  },
  "jours-sacrifice-aid": {
    fr: "jours-sacrifice-aid",
    en: "days-of-sacrifice-eid",
    ar: "ayyam-dhabh-al-udhiyah",
    tr: "kurban-kesim-gunleri",
    es: "dias-sacrificio-eid",
  },
  "priere-aid-al-adha": {
    fr: "priere-aid-al-adha",
    en: "eid-al-adha-prayer",
    ar: "salat-eid-al-adha",
    tr: "bayram-namazi",
    es: "oracion-eid-al-adha",
  },
  "don-association-sacrifice-aid": {
    fr: "don-association-sacrifice-aid",
    en: "qurbani-donation-or-sacrifice",
    ar: "tabarru-am-udhiyah",
    tr: "kurban-bagisi-mi-vekalet-mi",
    es: "donativo-o-sacrificio-eid",
  },
  "sacrifice-aid-etranger": {
    fr: "sacrifice-aid-etranger",
    en: "qurbani-abroad",
    ar: "udhiyah-kharij-al-balad",
    tr: "yurt-disinda-kurban",
    es: "sacrificio-eid-otro-pais",
  },
  "un-mouton-par-famille": {
    fr: "un-mouton-par-famille",
    en: "one-sheep-per-family",
    ar: "udhiyah-wahida-lil-aila",
    tr: "aile-icin-bir-kurban",
    es: "un-cordero-por-familia",
  },
  "sacrifice-aid-defunt": {
    fr: "sacrifice-aid-defunt",
    en: "qurbani-for-deceased",
    ar: "udhiyah-an-al-mayyit",
    tr: "vefat-eden-icin-kurban",
    es: "sacrificio-eid-difunto",
  },
  "cheveux-ongles-aid": {
    fr: "cheveux-ongles-aid",
    en: "cutting-hair-nails-before-eid",
    ar: "qass-al-shaar-wal-azafir",
    tr: "kurban-sac-tirnak-kesme",
    es: "cortar-pelo-unas-eid",
  },
  "age-mouton-aid": {
    fr: "age-mouton-aid",
    en: "qurbani-sheep-age",
    ar: "umr-al-udhiyah",
    tr: "kurbanlik-koyun-yasi",
    es: "edad-cordero-eid",
  },
};

// ─── Articles RÉELLEMENT publiés par langue ───────────────────────────────
// `BLOG_ARTICLES_I18N` prévoit un slug dans chaque langue, mais toutes les
// traductions n'existent pas forcément. Source unique utilisée
// par le sitemap, les balises hreflang et les sélecteurs de langue, pour ne
// jamais pointer vers une page en 404. Les textes traduits sont dans
// components/blog/guides/.
const ALL_ARTICLES = Object.keys(BLOG_ARTICLES_I18N);
export const BLOG_PUBLISHED: Record<Locale, ReadonlySet<string>> = {
  // Articles en français seulement : pas d'entrée dans BLOG_ARTICLES_I18N.
  fr: new Set([...ALL_ARTICLES, "reserver-mouton-aid"]),
  en: new Set(ALL_ARTICLES),
  ar: new Set(ALL_ARTICLES),
  es: new Set(ALL_ARTICLES),
  tr: new Set(ALL_ARTICLES),
};

export function isBlogArticlePublished(canonicalSlug: string, locale: Locale): boolean {
  return BLOG_PUBLISHED[locale].has(canonicalSlug);
}

// ─── Helper : URL absolue d'un article dans une langue donnée ─────────────
// Si la traduction n'existe pas, renvoie l'index du blog de cette langue.
export function blogArticleUrl(canonicalSlug: string, locale: Locale): string {
  const base = siteUrl(locale);
  const slugs = BLOG_ARTICLES_I18N[canonicalSlug];
  if (!slugs) {
    // Article sans traduction encore : fallback sur FR
    return `${siteUrl("fr")}/blog/${canonicalSlug}`;
  }
  const config = LOCALE_CONFIG[locale];
  if (!isBlogArticlePublished(canonicalSlug, locale)) {
    return `${base}${config.baseUrl}/blog`;
  }
  const slug = slugs[locale];
  return `${base}${config.baseUrl}/blog/${slug}`;
}

/** Même chose, sans le domaine : pour les liens internes. */
export function blogArticlePath(canonicalSlug: string, locale: Locale): string {
  return blogArticleUrl(canonicalSlug, locale).replace(siteUrl(locale), "");
}

// ─── Helper : objet `alternates.languages` pour Next Metadata ─────────────
// À utiliser dans `metadata.alternates.languages` pour générer les hreflang.
export function blogHreflangAlternates(canonicalSlug: string): Record<string, string> {
  const slugs = BLOG_ARTICLES_I18N[canonicalSlug];
  if (!slugs) return {};
  // Une balise hreflang ne doit viser que des traductions qui existent.
  return hreflang(
    LOCALES.filter((l) => isBlogArticlePublished(canonicalSlug, l)),
    (l) => blogArticleUrl(canonicalSlug, l)
  );
}

// ─── Mapping inverse : slug traduit → slug FR canonique ───────────────────
// Pré-calculé une fois pour que translatePath() soit instantané.
// Ex: "day-of-arafah" → { canonical: "jour-arafat", from: "en" }
type ReverseMapEntry = { canonical: string; from: Locale };
const REVERSE_SLUG_MAP: Record<string, ReverseMapEntry> = {};
for (const [canonical, slugs] of Object.entries(BLOG_ARTICLES_I18N)) {
  for (const locale of LOCALES) {
    REVERSE_SLUG_MAP[slugs[locale]] = { canonical, from: locale };
  }
}

// ─── Helper : traduit un chemin courant vers la même page en autre langue ─
// Exemples :
//   translatePath("/blog/jour-arafat", "en") → "/en/blog/day-of-arafah"
//   translatePath("/en/blog/day-of-arafah", "fr") → "/blog/jour-arafat"
//   translatePath("/blog", "tr") → "/tr/blog"
//   translatePath("/commander", "en") → "/en/order" ; en "es" → "/es" (page non traduite)
//   translatePath("/", "ar") → "/ar"
//
// Logique :
//   1. Si on est sur "/" ou "/{lang}" exact → renvoie "/{target}"
//   2. Si on est sur un index blog "/blog" ou "/{lang}/blog" → renvoie "/{target}/blog"
//   3. Si on est sur un article blog (matched dans REVERSE_SLUG_MAP) → translate
//   4. Si c'est une page du parcours client (JOURNEY_PATHS) → la même, traduite
//   5. Sinon (page non traduite : /commander, /faq, /mouton-aid-paris…) →
//      renvoie homepage langue cible "/" ou "/{target}" — c'est le fallback
//      acceptable pour les pages qui n'existent que en français.
export function translatePath(currentPath: string, targetLocale: Locale): string {
  const targetPrefix = LOCALE_CONFIG[targetLocale].baseUrl;
  const path = currentPath.split("?")[0].replace(/\/$/, "") || "/";

  // 1. Homepage racine ou racine localisée
  if (path === "/") return targetPrefix || "/";
  for (const loc of LOCALES) {
    if (path === LOCALE_CONFIG[loc].baseUrl) return targetPrefix || "/";
  }

  // 2. Index blog
  if (path === "/blog") return `${targetPrefix}/blog`;
  for (const loc of LOCALES) {
    if (loc === "fr") continue;
    if (path === `${LOCALE_CONFIG[loc].baseUrl}/blog`) return `${targetPrefix}/blog`;
  }

  // 3. Article blog (FR ou traduit) : extrait le slug puis remappe
  const blogMatch = path.match(/^(\/[a-z]{2})?\/blog\/([^/]+)$/);
  if (blogMatch) {
    const slug = blogMatch[2];
    const reverse = REVERSE_SLUG_MAP[slug];
    if (reverse) {
      // Traduction absente dans la langue cible → index du blog de cette langue.
      if (!isBlogArticlePublished(reverse.canonical, targetLocale)) {
        return `${targetPrefix}/blog`;
      }
      const targetSlug = BLOG_ARTICLES_I18N[reverse.canonical][targetLocale];
      return `${targetPrefix}/blog/${targetSlug}`;
    }
  }

  // 4. Commande, suivi, vidéo : même page dans la langue cible si elle existe
  const french = frenchPath(path);
  if (JOURNEY_PATHS[french.match(/^\/[^/]+/)?.[0] ?? ""] && hasFullJourney(targetLocale)) {
    return localePath(french, targetLocale);
  }

  // 5. Fallback : homepage de la langue cible (pour /faq, etc.
  //    qui n'ont pas de version traduite à ce jour)
  return targetPrefix || "/";
}
