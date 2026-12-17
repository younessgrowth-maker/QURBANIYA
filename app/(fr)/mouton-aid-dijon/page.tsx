import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.dijon;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Dijon — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Dijon Métropole. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid dijon",
    `mouton aid ${AID_YEAR} dijon`,
    "sacrifice aid dijon",
    "mouton aid cote-dor",
    "qurbani dijon",
    "sacrifice mouton dijon",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-dijon",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Dijon — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Dijon Métropole : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-dijon",
  },
};

export default function MoutonAidDijon() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Dijon", url: "https://qurbaniya.fr/mouton-aid-dijon" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
