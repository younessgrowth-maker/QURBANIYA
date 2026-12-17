import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.strasbourg;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Strasbourg — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour les habitants de Strasbourg et de l'Eurométropole. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid strasbourg",
    `mouton aid ${AID_YEAR} strasbourg`,
    "sacrifice aid strasbourg",
    "mouton aid bas-rhin",
    "mouton aid alsace",
    "qurbani strasbourg",
    "sacrifice mouton strasbourg",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-strasbourg",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Strasbourg — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour les habitants de Strasbourg et l'Eurométropole : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-strasbourg",
  },
};

export default function MoutonAidStrasbourg() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Strasbourg", url: "https://qurbaniya.fr/mouton-aid-strasbourg" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
