import { ProductJsonLd, EventJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Sheikh from "@/components/sections/Sheikh";
import SheikhAudioMessage from "@/components/sections/SheikhAudioMessage";
import MadagascarVideo from "@/components/sections/MadagascarVideo";
import GoogleReviews from "@/components/sections/GoogleReviews";
import Offer from "@/components/sections/Offer";
import FAQ from "@/components/sections/FAQ";
import CTAFinal from "@/components/sections/CTAFinal";
import { AID_YEAR } from "@/lib/constants";
import { FAQS, type Faq } from "@/lib/faq";
import { localePath, type Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { UI } from "@/lib/ui-strings";

function Divider() {
  return <div className="section-divider" />;
}

/** L'accueil, commun aux langues dont le parcours est traduit en entier. */
export default function HomeSections({
  locale = "fr",
  faqs = FAQS,
}: {
  locale?: Locale;
  faqs?: Faq[];
}) {
  const url = (path: string) => `https://qurbaniya.fr${localePath(path, locale).replace(/\/$/, "")}`;
  return (
    <>
      <ProductJsonLd locale={locale} />
      <EventJsonLd locale={locale} />
      <BreadcrumbJsonLd items={[
        { name: UI[locale].home, url: url("/") },
        {
          name: getT(locale)("Sacrifice Aïd {year}", { year: AID_YEAR }),
          url: url("/commander"),
        },
      ]} />
      {/* Accroche, garanties et bouton de commande */}
      <Hero />

      {/* Comment ça marche */}
      <Divider />
      <HowItWorks />

      {/* Preuves : l'équipe sur place, puis les avis clients */}
      <Divider />
      <MadagascarVideo />
      <GoogleReviews locale={locale} />

      {/* Le prix et ce qu'il comprend */}
      <Divider />
      <Offer />

      {/* Le cheikh. Message audio seulement : la vidéo source avait un fond
          incrusté qui pouvait être perçu comme trompeur. */}
      <Divider />
      <Sheikh />
      <SheikhAudioMessage />

      {/* Dernières questions */}
      <Divider />
      <FAQ faqs={faqs} />
      <CTAFinal />
    </>
  );
}
