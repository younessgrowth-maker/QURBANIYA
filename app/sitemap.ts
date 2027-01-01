import type { MetadataRoute } from "next";
import { CITY_SLUGS } from "@/lib/cities";
import { BLOG_ARTICLES_I18N, BLOG_PUBLISHED, hasFullJourney, LOCALES, LOCALE_CONFIG, localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://qurbaniya.fr";

  // ─── Articles blog FR (slugs canoniques) ───────────────────────────────
  const blogFrEntries = [...BLOG_PUBLISHED.fr].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // ─── Articles blog traduits (EN, AR, TR, ES) ───────────────────────────
  // Filtré sur BLOG_PUBLISHED pour ne pas exposer de 404 dans le sitemap.
  const translatedLocales = LOCALES.filter((l) => l !== "fr");
  const blogTranslatedEntries = translatedLocales.flatMap((locale) =>
    Object.entries(BLOG_ARTICLES_I18N)
      .filter(([canonicalSlug]) => BLOG_PUBLISHED[locale].has(canonicalSlug))
      .map(([, slugs]) => ({
        url: `${baseUrl}${LOCALE_CONFIG[locale].baseUrl}/blog/${slugs[locale]}`,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }))
  );

  // ─── Index blog par langue ─────────────────────────────────────────────
  const blogIndexEntries = LOCALES.map((locale) => ({
    url: `${baseUrl}${LOCALE_CONFIG[locale].baseUrl}/blog`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // ─── Homepages par langue ──────────────────────────────────────────────
  const localeHomeEntries = translatedLocales.map((locale) => ({
    url: `${baseUrl}${LOCALE_CONFIG[locale].baseUrl}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // ─── Pages de commande traduites ───────────────────────────────────────
  const localeOrderEntries = translatedLocales.filter(hasFullJourney).map((locale) => ({
    url: `${baseUrl}${localePath("/commander", locale)}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // ─── Landing pages villes ──────────────────────────────────────────────
  const cityEntries = CITY_SLUGS.map((slug) => ({
    url: `${baseUrl}/mouton-aid-${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/commander`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogIndexEntries,
    ...blogFrEntries,
    ...blogTranslatedEntries,
    ...localeHomeEntries,
    ...localeOrderEntries,
    ...cityEntries,
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/qui-sommes-nous`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/impact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
