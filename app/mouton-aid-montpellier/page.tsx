import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.montpellier;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Montpellier — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour les habitants de Montpellier et de l'Hérault. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid montpellier",
    `mouton aid ${AID_YEAR} montpellier`,
    "sacrifice aid montpellier",
    "mouton aid herault",
    "mouton aid mosson",
    "qurbani montpellier",
    "sacrifice mouton montpellier",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-montpellier",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Montpellier — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour les habitants de Montpellier : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-montpellier",
  },
};

export default function MoutonAidMontpellier() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Montpellier", url: "https://qurbaniya.fr/mouton-aid-montpellier" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
