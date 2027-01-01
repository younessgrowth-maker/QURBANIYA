import { hreflang, LOCALE_CONFIG, LOCALES } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import HomeSections from "@/components/sections/HomeSections";

export const revalidate = 60;

// Canonical et hreflang propres à l'accueil (le reste des métadonnées vient
// du layout racine).
export const metadata: Metadata = {
  alternates: {
    canonical: "https://qurbaniya.fr",
    languages: hreflang(LOCALES, (l) => `${siteUrl(l)}${LOCALE_CONFIG[l].baseUrl}`),
  },
};

export default function HomePage() {
  return <HomeSections />;
}
