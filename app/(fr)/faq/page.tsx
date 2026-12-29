import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/sections/FAQ";
import { FAQPageJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { AID_DATE_LONG, AID_DATE_SHORT, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

export const metadata: Metadata = {
  title: `FAQ Aïd ${AID_YEAR} : sacrifice en ligne, vidéo, prix`,
  description:
    `Toutes les réponses sur le sacrifice de l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_SHORT}) en ligne : conformité à la Sounnah, vidéo nominative par email, paiement sécurisé, annulation, distribution de la viande. ${PRICE_AMOUNT}€ tout inclus.`,
  keywords: [
    `faq aid al adha ${AID_YEAR}`,
    "questions sacrifice aid",
    "sacrifice mouton en ligne questions",
    `aid ${AID_YEAR} faq`,
    "qurbani france questions",
    "comment ca marche sacrifice aid",
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/faq",
  },
  openGraph: {
    title: `FAQ Aïd al-Adha ${AID_YEAR} — Sacrifice mouton en ligne | Qurbaniya`,
    description:
      `Toutes les réponses sur le sacrifice de l'Aïd al-Adha ${AID_YEAR} en ligne : conformité, vidéo nominative par email, paiement, annulation. ${PRICE_AMOUNT}€ tout inclus.`,
    url: "https://qurbaniya.fr/faq",
  },
};

export default function FAQPage() {
  return (
    <>
      <FAQPageJsonLd />
      <BreadcrumbJsonLd items={[
        { name: "Accueil", url: "https://qurbaniya.fr" },
        { name: "FAQ", url: "https://qurbaniya.fr/faq" },
      ]} />
      <Header />
      <main className="pt-24 pb-16 bg-bg-primary">
        <div className="max-w-3xl mx-auto px-4">
          <Breadcrumb items={[
            { label: "FAQ" },
          ]} />
          <div className="text-center mt-4 mb-10">
            <h1 className="text-3xl md:text-4xl lg:text-[2.5rem] font-black leading-tight mb-4">
              FAQ Aïd al-Adha {AID_YEAR} — <span className="text-gold">sacrifice du mouton en ligne</span>
            </h1>
            <p className="text-text-muted leading-relaxed">
              L&apos;Aïd al-Adha est prévu le <strong className="text-text-primary">{AID_DATE_LONG}</strong>, une date à confirmer. Voici les réponses aux questions les plus posées sur le sacrifice en ligne avec Qurbaniya : conformité à la Sounnah, vidéo nominative par email, paiement, annulation, distribution de la viande.
            </p>
          </div>
        </div>
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
