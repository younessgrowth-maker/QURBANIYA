import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.rouen;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Rouen — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Rouen et sa métropole. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid rouen",
    `mouton aid ${AID_YEAR} rouen`,
    "sacrifice aid rouen",
    "mouton aid seine-maritime",
    "qurbani rouen",
    "sacrifice mouton rouen",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-rouen",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Rouen — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Rouen et sa métropole : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-rouen",
  },
};

export default function MoutonAidRouen() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Rouen", url: "https://qurbaniya.fr/mouton-aid-rouen" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
