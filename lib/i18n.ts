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

export const LOCALES = ["fr", "en", "ar", "tr", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

export interface LocaleConfig {
  code: Locale;
  label: string;          // Nom natif de la langue
  flag: string;           // Emoji drapeau pour le switcher
  dir: "ltr" | "rtl";     // Direction d'écriture
  htmlLang: string;       // Attribut lang HTML standard
  baseUrl: string;        // Préfixe d'URL pour cette langue (sans trailing slash)
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  fr: { code: "fr", label: "Français",  flag: "🇫🇷", dir: "ltr", htmlLang: "fr-FR", baseUrl: ""    },
  en: { code: "en", label: "English",   flag: "🇬🇧", dir: "ltr", htmlLang: "en",    baseUrl: "/en" },
  ar: { code: "ar", label: "العربية",   flag: "🇸🇦", dir: "rtl", htmlLang: "ar",    baseUrl: "/ar" },
  tr: { code: "tr", label: "Türkçe",    flag: "🇹🇷", dir: "ltr", htmlLang: "tr",    baseUrl: "/tr" },
  es: { code: "es", label: "Español",   flag: "🇪🇸", dir: "ltr", htmlLang: "es",    baseUrl: "/es" },
};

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
    en: "day-of-arafah-2026",
    ar: "yawm-arafah-2026",
    tr: "arefe-gunu-2026",
    es: "dia-de-arafah-2026",
  },
  "date-aid-al-adha": {
    fr: "date-aid-al-adha",
    en: "eid-al-adha-2026-date",
    ar: "tarikh-eid-al-adha-2026",
    tr: "kurban-bayrami-2026-tarihi",
    es: "fecha-eid-al-adha-2026",
  },
  "sacrifice-aid-en-ligne-comment-ca-marche": {
    fr: "sacrifice-aid-en-ligne-comment-ca-marche",
    en: "online-qurbani-how-it-works",
    ar: "qurbani-online-kayfa-yaamal",
    tr: "online-kurban-nasil-yapilir",
    es: "qurbani-online-como-funciona",
  },
  // Page permanente (sans année), issue de la fusion des deux articles prix 2026.
  "prix-mouton-aid": {
    fr: "prix-mouton-aid",
    en: "sheep-price-france-2026",
    ar: "siar-al-kharuf-fransa-2026",
    tr: "fransa-koyun-fiyati-2026",
    es: "precio-cordero-francia-2026",
  },
  "combien-coute-mouton-aid-2026-france": {
    fr: "combien-coute-mouton-aid-2026-france",
    en: "how-much-eid-sheep-2026-france",
    ar: "thaman-kharuf-eid-2026-fransa",
    tr: "kurban-koyunu-fiyati-2026-fransa",
    es: "cuanto-cuesta-cordero-eid-2026-francia",
  },
  "tabaski": {
    fr: "tabaski",
    en: "tabaski-2026-france",
    ar: "tabaski-2026-fransa",
    tr: "tabaski-2026-fransa",
    es: "tabaski-2026-francia",
  },
  "aid-al-adha-2026-dans-combien-de-jours": {
    fr: "aid-al-adha-2026-dans-combien-de-jours",
    en: "eid-al-adha-2026-countdown",
    ar: "eid-al-adha-2026-aad-tanazuli",
    tr: "kurban-bayrami-2026-geri-sayim",
    es: "eid-al-adha-2026-cuenta-regresiva",
  },
  "reserver-mouton-aid-derniere-minute-2026": {
    fr: "reserver-mouton-aid-derniere-minute-2026",
    en: "last-minute-eid-sheep-booking-2026",
    ar: "hajz-kharuf-eid-akhir-lahza-2026",
    tr: "son-dakika-kurban-rezervasyonu-2026",
    es: "reserva-ultima-hora-cordero-eid-2026",
  },
};

// ─── Articles RÉELLEMENT publiés par langue ───────────────────────────────
// `BLOG_ARTICLES_I18N` prévoit un slug dans chaque langue, mais toutes les
// traductions n'existent pas sur disque (turc : 1 article sur 8). Source
// unique utilisée par le sitemap, les balises hreflang et les sélecteurs de
// langue, pour ne jamais pointer vers une page en 404. Ajouter ici le slug
// FR d'un article quand sa traduction est commitée.
const ALL_ARTICLES = Object.keys(BLOG_ARTICLES_I18N);
// Articles dont la version française a été fusionnée dans une autre page
// (redirection dans next.config) : seules leurs traductions existent encore.
const MERGED_IN_FRENCH: Record<string, string> = {
  "combien-coute-mouton-aid-2026-france": "prix-mouton-aid",
  "aid-al-adha-2026-dans-combien-de-jours": "date-aid-al-adha",
};
export const BLOG_PUBLISHED: Record<Locale, ReadonlySet<string>> = {
  fr: new Set(ALL_ARTICLES.filter((slug) => !(slug in MERGED_IN_FRENCH))),
  en: new Set(ALL_ARTICLES),
  ar: new Set(ALL_ARTICLES),
  es: new Set(ALL_ARTICLES),
  tr: new Set(["jour-arafat"]),
};

export function isBlogArticlePublished(canonicalSlug: string, locale: Locale): boolean {
  return BLOG_PUBLISHED[locale].has(canonicalSlug);
}

// ─── Helper : URL absolue d'un article dans une langue donnée ─────────────
// Si la traduction n'existe pas, renvoie l'index du blog de cette langue.
export function blogArticleUrl(canonicalSlug: string, locale: Locale): string {
  const base = "https://qurbaniya.fr";
  const slugs = BLOG_ARTICLES_I18N[canonicalSlug];
  if (!slugs) {
    // Article sans traduction encore : fallback sur FR
    return `${base}/blog/${canonicalSlug}`;
  }
  const config = LOCALE_CONFIG[locale];
  if (locale === "fr" && MERGED_IN_FRENCH[canonicalSlug]) {
    return `${base}/blog/${MERGED_IN_FRENCH[canonicalSlug]}`;
  }
  if (!isBlogArticlePublished(canonicalSlug, locale)) {
    return `${base}${config.baseUrl}/blog`;
  }
  const slug = slugs[locale];
  return `${base}${config.baseUrl}/blog/${slug}`;
}

// ─── Helper : objet `alternates.languages` pour Next Metadata ─────────────
// À utiliser dans `metadata.alternates.languages` pour générer les hreflang.
export function blogHreflangAlternates(canonicalSlug: string): Record<string, string> {
  const slugs = BLOG_ARTICLES_I18N[canonicalSlug];
  if (!slugs) return {};
  // Une balise hreflang ne doit viser que des traductions qui existent.
  const out: Record<string, string> = {};
  for (const locale of LOCALES) {
    if (!isBlogArticlePublished(canonicalSlug, locale)) continue;
    out[locale === "fr" ? "fr-FR" : locale] = blogArticleUrl(canonicalSlug, locale);
  }
  out["x-default"] = blogArticleUrl(
    canonicalSlug,
    isBlogArticlePublished(canonicalSlug, "fr") ? "fr" : "en"
  );
  return out;
}

// ─── Mapping inverse : slug traduit → slug FR canonique ───────────────────
// Pré-calculé une fois pour que translatePath() soit instantané.
// Ex: "day-of-arafah-2026" → { canonical: "jour-arafat", from: "en" }
type ReverseMapEntry = { canonical: string; from: Locale };
const REVERSE_SLUG_MAP: Record<string, ReverseMapEntry> = {};
for (const [canonical, slugs] of Object.entries(BLOG_ARTICLES_I18N)) {
  for (const locale of LOCALES) {
    REVERSE_SLUG_MAP[slugs[locale]] = { canonical, from: locale };
  }
}

// ─── Helper : traduit un chemin courant vers la même page en autre langue ─
// Exemples :
//   translatePath("/blog/jour-arafat", "en") → "/en/blog/day-of-arafah-2026"
//   translatePath("/en/blog/day-of-arafah-2026", "fr") → "/blog/jour-arafat"
//   translatePath("/blog", "tr") → "/tr/blog"
//   translatePath("/commander", "en") → "/en" (pas de version /en/commander → fallback homepage)
//   translatePath("/", "ar") → "/ar"
//
// Logique :
//   1. Si on est sur "/" ou "/{lang}" exact → renvoie "/{target}"
//   2. Si on est sur un index blog "/blog" ou "/{lang}/blog" → renvoie "/{target}/blog"
//   3. Si on est sur un article blog (matched dans REVERSE_SLUG_MAP) → translate
//   4. Sinon (page non traduite : /commander, /faq, /mouton-aid-paris…) →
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
      if (targetLocale === "fr" && MERGED_IN_FRENCH[reverse.canonical]) {
        return `/blog/${MERGED_IN_FRENCH[reverse.canonical]}`;
      }
      // Traduction absente dans la langue cible → index du blog de cette langue.
      if (!isBlogArticlePublished(reverse.canonical, targetLocale)) {
        return `${targetPrefix}/blog`;
      }
      const targetSlug = BLOG_ARTICLES_I18N[reverse.canonical][targetLocale];
      return `${targetPrefix}/blog/${targetSlug}`;
    }
  }

  // 4. Fallback : homepage de la langue cible (pour /commander, /faq, etc.
  //    qui n'ont pas de version traduite à ce jour)
  return targetPrefix || "/";
}
