import type { Metadata } from "next";
import { ProductJsonLd, EventJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Sheikh from "@/components/sections/Sheikh";
import SheikhAudioMessage from "@/components/sections/SheikhAudioMessage";
import MadagascarVideo from "@/components/sections/MadagascarVideo";
import GoogleReviews from "@/components/sections/GoogleReviews";
import Offer from "@/components/sections/Offer";
import FAQ from "@/components/sections/FAQ";
import CTAFinal from "@/components/sections/CTAFinal";
import { AID_YEAR } from "@/lib/constants";

function Divider() {
  return <div className="section-divider" />;
}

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
  return (
    <>
      <ProductJsonLd />
      <EventJsonLd />
      <BreadcrumbJsonLd items={[
        { name: "Accueil", url: "https://qurbaniya.fr" },
        { name: `Sacrifice Aïd ${AID_YEAR}`, url: "https://qurbaniya.fr/commander" },
      ]} />
      {/* Accroche, garanties et bouton de commande */}
      <Hero />

      {/* Comment ça marche */}
      <Divider />
      <HowItWorks />

      {/* Preuves : l'équipe sur place, puis les avis clients */}
      <Divider />
      <MadagascarVideo />
      <GoogleReviews />

      {/* Le prix et ce qu'il comprend */}
      <Divider />
      <Offer />

      {/* Le cheikh. Message audio seulement : la vidéo source avait un fond
          incrusté qui pouvait être perçu comme trompeur. */}
      <Divider />
      <Sheikh />
      <SheikhAudioMessage />

      {/* Dernières questions */}
      <Divider />
      <FAQ />
      <CTAFinal />
    </>
  );
}
