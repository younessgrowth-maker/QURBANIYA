import type { Metadata } from "next";
import { AID_YEAR } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

// Image de partage, générée par app/opengraph-image/route.tsx.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `Qurbaniya — Sacrifice Aïd al-Adha ${AID_YEAR} avec vidéo nominative`,
};

const OG_LOCALE: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_GB",
  ar: "ar_AR",
  es: "es_ES",
  tr: "tr_TR",
};

/**
 * Bloc Open Graph d'une page. Celui d'une page remplace en entier celui du
 * layout racine : sans cette fonction, l'image, le nom du site et la langue
 * disparaissent des partages WhatsApp et Facebook.
 */
export function og({
  locale = "fr",
  ...page
}: {
  title: string;
  description: string;
  url: string;
  locale?: Locale;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: "Qurbaniya",
    images: [OG_IMAGE],
    locale: OG_LOCALE[locale],
    ...page,
  };
}
