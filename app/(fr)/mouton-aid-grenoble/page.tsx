import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.grenoble;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Grenoble — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Grenoble et son agglomération. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid grenoble",
    `mouton aid ${AID_YEAR} grenoble`,
    "sacrifice aid grenoble",
    "mouton aid isere",
    "qurbani grenoble",
    "sacrifice mouton grenoble",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-grenoble",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Grenoble — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Grenoble et son agglomération : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-grenoble",
  },
};

export default function MoutonAidGrenoble() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Grenoble", url: "https://qurbaniya.fr/mouton-aid-grenoble" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
