import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import CityLanding, { CityFaqJsonLd, CityServiceJsonLd } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";
import { AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

const city = CITIES.nimes;

export const metadata: Metadata = {
  title: `Mouton Aïd al-Adha ${AID_YEAR} à Nîmes — Sacrifice + vidéo nominative`,
  description:
    `Sacrifice du mouton de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}) pour Nîmes et le Gard. Conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    "mouton aid nimes",
    `mouton aid ${AID_YEAR} nimes`,
    "sacrifice aid nimes",
    "mouton aid gard",
    "qurbani nimes",
    "sacrifice mouton nimes",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/mouton-aid-nimes",
  },
  openGraph: {
    title: `Mouton Aïd al-Adha ${AID_YEAR} à Nîmes — ${PRICE_AMOUNT}€ tout inclus | Qurbaniya`,
    description:
      `Pour Nîmes et le Gard : sacrifice de l'Aïd ${AID_YEAR} conforme à la Sounnah, vidéo nominative WhatsApp, sans contrainte logistique.`,
    url: "https://qurbaniya.fr/mouton-aid-nimes",
  },
};

export default function MoutonAidNimes() {
  return (
    <>
      <CityFaqJsonLd city={city} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Mouton Aïd Nîmes", url: "https://qurbaniya.fr/mouton-aid-nimes" },
        ]}
      />
      <CityLanding city={city} />
    </>
  );
}
