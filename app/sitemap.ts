import type { MetadataRoute } from "next";
import { guidesOf } from "@/components/blog/guides/render";
import { FR_ARTICLES } from "@/lib/blog-fr";
import { headers } from "next/headers";
import { CITY_SLUGS } from "@/lib/cities";
import { BLOG_ARTICLES_I18N, BLOG_PUBLISHED, hasFullJourney, LOCALES, LOCALE_CONFIG, localeUrl } from "@/lib/i18n";
import { HAS_INTL_SITE, isIntlHost, SITE_FR, siteUrl } from "@/lib/site";

// Un plan par domaine : le .fr annonce le français, le domaine international le
// reste. Tant qu'il n'y a qu'un domaine, le plan contient toutes les langues.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = entries();
  if (!HAS_INTL_SITE) return all;
  const french = (url: string) => url === SITE_FR || url.startsWith(`${SITE_FR}/`);
  const intl = isIntlHost((await headers()).get("host"));
  return all.filter(({ url }) => french(url) !== intl);
}

function entries(): MetadataRoute.Sitemap {
  const baseUrl = SITE_FR;

  // ─── Articles blog FR (slugs canoniques) ───────────────────────────────
  const blogFrEntries = FR_ARTICLES.map(({ slug, updatedIso }) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: updatedIso,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // ─── Articles blog traduits (EN, AR, TR, ES) ───────────────────────────
  // Filtré sur BLOG_PUBLISHED pour ne pas exposer de 404 dans le sitemap.
  const translatedLocales = LOCALES.filter((l) => l !== "fr");
  const blogTranslatedEntries = translatedLocales.flatMap((locale) =>
    guidesOf(locale)
      .filter(({ slug }) => BLOG_PUBLISHED[locale].has(slug))
      .map(({ slug, updatedIso }) => ({
        url: `${siteUrl(locale)}${LOCALE_CONFIG[locale].baseUrl}/blog/${BLOG_ARTICLES_I18N[slug][locale]}`,
        lastModified: updatedIso,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }))
  );

  // ─── Index blog par langue ─────────────────────────────────────────────
  const blogIndexEntries = LOCALES.map((locale) => ({
    url: `${siteUrl(locale)}${LOCALE_CONFIG[locale].baseUrl}/blog`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // ─── Homepages par langue ──────────────────────────────────────────────
  const localeHomeEntries = translatedLocales.map((locale) => ({
    url: `${siteUrl(locale)}${LOCALE_CONFIG[locale].baseUrl}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // ─── Pages de commande traduites ───────────────────────────────────────
  const localeOrderEntries = translatedLocales.filter(hasFullJourney).map((locale) => ({
    url: localeUrl("/commander", locale),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // ─── Landing pages villes et pays ──────────────────────────────────────────────
  const cityEntries = [...CITY_SLUGS, "belgique", "suisse", "quebec"].map((slug) => ({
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
