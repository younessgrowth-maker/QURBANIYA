import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.nantes;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Nantes — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Nantes Métropole. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid nantes",
    `mouton aid ${AID_YEAR} nantes`,
    "sacrifice aid nantes",
    "mouton aid loire-atlantique",
    "qurbani nantes",
    "sacrifice mouton nantes",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-nantes",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Nantes — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Nantes Métropole : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-nantes",
  },
};

export default function MoutonAidNantes() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Nantes", url: "https://qurbaniya.fr/mouton-aid-nantes" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
