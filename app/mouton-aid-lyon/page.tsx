import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.lyon;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Lyon — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour les habitants de Lyon et de la métropole lyonnaise. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid lyon",
    `mouton aid ${AID_YEAR} lyon`,
    "sacrifice aid lyon",
    "mouton aid rhone",
    "qurbani lyon",
    "sacrifice mouton lyon",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-lyon",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Lyon — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour les habitants de Lyon : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-lyon",
  },
};

export default function MoutonAidLyon() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Lyon", url: "https://qurbaniya.fr/mouton-aid-lyon" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
