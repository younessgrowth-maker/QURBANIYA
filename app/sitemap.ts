import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { HAS_INTL_SITE, isIntlHost, SITE_FR } from "@/lib/site";
import { sitemapEntries } from "@/lib/sitemap-entries";

// Un plan par domaine : le .fr annonce le français, le domaine international le
// reste. Tant qu'il n'y a qu'un domaine, le plan contient toutes les langues.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = sitemapEntries();
  if (!HAS_INTL_SITE) return all;
  const french = (url: string) => url === SITE_FR || url.startsWith(`${SITE_FR}/`);
  const intl = isIntlHost((await headers()).get("host"));
  return all.filter(({ url }) => french(url) !== intl);
}
