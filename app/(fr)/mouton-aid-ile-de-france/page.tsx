import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES["ile-de-france"];

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} en Île-de-France — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour toute l'Île-de-France. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid ile de france",
    `mouton aid ${AID_YEAR} ile de france`,
    "sacrifice aid ile de france",
    "mouton aid idf",
    "mouton aid banlieue parisienne",
    "qurbani ile de france",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-ile-de-france",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} en Île-de-France — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour toute l'Île-de-France : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-ile-de-france",
  },
};

export default function MoutonAidIleDeFrance() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Île-de-France", url: "https://qurbaniya.fr/mouton-aid-ile-de-france" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
