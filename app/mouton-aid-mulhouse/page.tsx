import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.mulhouse;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Mulhouse — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Mulhouse et son agglomération. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid mulhouse",
    `mouton aid ${AID_YEAR} mulhouse`,
    "sacrifice aid mulhouse",
    "mouton aid haut-rhin",
    "qurbani mulhouse",
    "sacrifice mouton mulhouse",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-mulhouse",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Mulhouse — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Mulhouse et son agglomération : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-mulhouse",
  },
};

export default function MoutonAidMulhouse() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Mulhouse", url: "https://qurbaniya.fr/mouton-aid-mulhouse" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
