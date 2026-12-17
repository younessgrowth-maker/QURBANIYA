import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.marseille;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Marseille — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour les habitants de Marseille et des Bouches-du-Rhône. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid marseille",
    `mouton aid ${AID_YEAR} marseille`,
    "sacrifice aid marseille",
    "mouton aid bouches du rhone",
    "qurbani marseille",
    "sacrifice mouton marseille",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-marseille",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Marseille — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour les habitants de Marseille : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-marseille",
  },
};

export default function MoutonAidMarseille() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Marseille", url: "https://qurbaniya.fr/mouton-aid-marseille" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
