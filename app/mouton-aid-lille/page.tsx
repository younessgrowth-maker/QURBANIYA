import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.lille;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Lille — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour les habitants de Lille, Roubaix, Tourcoing et la métropole lilloise. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid lille",
    `mouton aid ${AID_YEAR} lille`,
    "sacrifice aid lille",
    "mouton aid roubaix",
    "mouton aid tourcoing",
    "mouton aid nord",
    "qurbani lille",
    "sacrifice mouton lille",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-lille",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Lille — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour les habitants de Lille et la métropole lilloise : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-lille",
  },
};

export default function MoutonAidLille() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Lille", url: "https://qurbaniya.fr/mouton-aid-lille" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
