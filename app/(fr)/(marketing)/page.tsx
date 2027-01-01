import type { Metadata } from "next";
import HomeSections from "@/components/sections/HomeSections";

export const revalidate = 60;

// Canonical et hreflang propres à l'accueil (le reste des métadonnées vient
// du layout racine).
export const metadata: Metadata = {
  alternates: {
    canonical: "https://qurbaniya.fr",
    languages: {
      "fr-FR": "https://qurbaniya.fr",
      en: "https://qurbaniya.fr/en",
      ar: "https://qurbaniya.fr/ar",
      tr: "https://qurbaniya.fr/tr",
      es: "https://qurbaniya.fr/es",
      "x-default": "https://qurbaniya.fr",
    },
  },
};

export default function HomePage() {
  return <HomeSections />;
}
