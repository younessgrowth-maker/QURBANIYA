import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.rennes;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Rennes — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Rennes et sa métropole. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid rennes",
    `mouton aid ${AID_YEAR} rennes`,
    "sacrifice aid rennes",
    "mouton aid ille-et-vilaine",
    "qurbani rennes",
    "sacrifice mouton rennes",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-rennes",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Rennes — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Rennes et sa métropole : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-rennes",
  },
};

export default function MoutonAidRennes() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Rennes", url: "https://qurbaniya.fr/mouton-aid-rennes" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
