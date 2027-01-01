import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Heart, MapPin, Video } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import ProofBlock from "@/components/sections/ProofBlock";
import {
  FaqList,
  JsonLd,
  LandingFaqJsonLd,
  OrderSteps,
  type LandingFaq,
} from "@/components/sections/CityLanding";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { og } from "@/lib/og";
import {
  AID_DATE_ISO,
  AID_DATE_LONG,
  AID_YEAR,
  ARAFAT_DATE_SHORT,
  BOOKING_START_LABEL,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
  SACRIFICE_RANGE_LABEL,
} from "@/lib/constants";

// Trame commune des pages pays en français (Belgique, Suisse, Québec). Les
// règles, les prix et leurs sources sont propres à chaque page.

export interface Country {
  slug: string;
  name: string;
  /** « en Belgique », « au Québec » */
  at: string;
  /** « depuis la Belgique » */
  from: string;
  /** Villes ou régions, en haut de page. */
  places: string;
  title: string;
  description: string;
  /** Vrai hors du fuseau de Paris : l'heure de clôture précise « heure de France ». */
  otherTimeZone?: boolean;
  areaServed: { "@type": "Country" | "AdministrativeArea"; name: string };
}

const countryUrl = (country: Country) => `https://qurbaniya.fr/mouton-aid-${country.slug}`;

export function countryMetadata(country: Country): Metadata {
  const { title, description } = country;
  const url = countryUrl(country);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: og({ title, description, url }),
  };
}

/** Questions dont la réponse est la même dans tous les pays. */
export function commonFaqs({ at, otherTimeZone }: Country): LandingFaq[] {
  return [
    {
      q: "Déléguer son sacrifice à l'étranger est-il valable ?",
      a: "Confier son sacrifice à une autre personne (tawkil) est admis par les quatre écoles juridiques sunnites. Les avis divergent en revanche sur le fait de le faire accomplir dans un autre pays : des savants l'acceptent, surtout là où les besoins sont plus grands, d'autres recommandent de sacrifier là où l'on vit. En cas de doute, demandez l'avis de votre imam.",
      link: { label: "Lire les avis et leurs sources", href: "/blog/sacrifice-aid-etranger" },
    },
    {
      q: `Quelle est la date de l'Aïd al-Adha ${AID_YEAR} ${at} ?`,
      a: `L'Aïd al-Adha ${AID_YEAR} est prévu le ${AID_DATE_LONG}. La date reste à confirmer selon l'observation de la lune : suivez l'annonce de votre mosquée. Le jour d'Arafat serait alors le ${ARAFAT_DATE_SHORT}, et le sacrifice possible ${SACRIFICE_RANGE_LABEL} inclus.`,
    },
    {
      q: `Quand commander pour l'Aïd ${AID_YEAR} ?`,
      a: `À partir du ${BOOKING_START_LABEL}, et au plus tard ${ORDER_CUTOFF_LABEL}${otherTimeZone ? " (heure de France)" : ""}, dans la limite des places disponibles.`,
    },
  ];
}

const benefits = (at: string) => [
  {
    icon: MapPin,
    title: "Sacrifice à Madagascar",
    text: "Un cheikh diplômé accomplit le sacrifice en votre nom, selon les règles de la Sounnah.",
  },
  {
    icon: Heart,
    title: "Viande distribuée sur place",
    text: `Elle est remise à des familles dans le besoin. Vous ne la recevez pas ${at}.`,
  },
  {
    icon: Video,
    title: "Vidéo nominative",
    text: "Vous la recevez par email : nous visons le jour de l'Aïd, au plus tard durant les 3 jours de l'Aïd.",
  },
];

const MORE = [
  { href: "/blog/sacrifice-aid-etranger", label: "Sacrifice de l'Aïd à l'étranger : est-ce permis ?" },
  { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice de l'Aïd en ligne : comment ça marche ?" },
  { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
  { href: "/impact", label: "La distribution à Madagascar" },
  { href: "/faq", label: "Toutes les questions fréquentes" },
];

export const countryP = "text-text-muted leading-relaxed";

export function SourceLink({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
      {children}
    </a>
  );
}

export function CountrySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-text-primary mb-4">{title.replace(/ ([:?])/g, "\xa0$1")}</h2>
      {children}
    </section>
  );
}

export interface RuleGroup {
  name: string;
  rules: string[];
  sources: { label: string; url: string }[];
}

export function RuleCards({ groups }: { groups: RuleGroup[] }) {
  return (
    <div className="space-y-4">
      {groups.map(({ name, rules, sources }) => (
        <div key={name} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
          <h3 className="font-bold text-text-primary mb-2">{name}</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-text-muted leading-relaxed">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <p className="text-xs text-text-muted mt-3">
            {sources.length > 1 ? "Sources" : "Source"} :{" "}
            {sources.map(({ label, url }, i) => (
              <span key={url}>
                {i > 0 && " · "}
                <SourceLink url={url}>{label}</SourceLink>
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function CountryLanding({
  country,
  faqs,
  localPrice,
  children,
}: {
  country: Country;
  faqs: LandingFaq[];
  /** Équivalent du prix dans la monnaie du pays, hors zone euro. */
  localPrice?: string | null;
  /** Règles, sanctions et prix du pays. */
  children: React.ReactNode;
}) {
  const breadcrumb = `Mouton Aïd ${country.name}`;
  return (
    <>
      <LandingFaqJsonLd faqs={faqs} />
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Sacrifice de l'Aïd al-Adha ${AID_YEAR} — ${country.name}`,
          description: `Sacrifice délégué en ligne : mouton sacrifié à Madagascar au nom du client, viande distribuée sur place, vidéo nominative. ${PRICE_AMOUNT} € tout compris.`,
          provider: { "@type": "Organization", name: "Qurbaniya", url: "https://qurbaniya.fr" },
          areaServed: country.areaServed,
          offers: {
            "@type": "Offer",
            url: "https://qurbaniya.fr/commander",
            price: String(PRICE_AMOUNT),
            priceCurrency: "EUR",
            validThrough: AID_DATE_ISO,
          },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: breadcrumb, url: countryUrl(country) },
        ]}
      />
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <Breadcrumb items={[{ label: breadcrumb }]} />

          <section className="text-center mb-12 mt-4">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block font-inter">
              Aïd al-Adha {AID_YEAR} · {country.places}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-5">
              Mouton de l&apos;Aïd {AID_YEAR} <span className="text-gold">{country.at}</span> : confiez votre sacrifice à Madagascar
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              Vous commandez en ligne {country.from}. Votre mouton est sacrifié en votre nom{" "}
              <strong className="text-text-primary">à Madagascar</strong>, où la viande est distribuée à des familles dans le besoin. Vous recevez la vidéo nominative par email.{" "}
              <strong className="text-text-primary">
                {PRICE_AMOUNT} € tout compris{localPrice && ` (environ ${localPrice})`}.
              </strong>
            </p>
            <BookingLink className="mt-7 inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />
          </section>

          <section className="bg-gold/5 border border-gold/20 rounded-xl p-5 md:p-6 mb-12 max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <Calendar className="text-gold flex-shrink-0 mt-1" size={22} />
              <div>
                <h2 className="text-base font-bold text-text-primary mb-1">
                  Aïd al-Adha {AID_YEAR} : prévu le {AID_DATE_LONG}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  La date reste à confirmer selon l&apos;observation de la lune. Suivez l&apos;annonce de votre mosquée.
                </p>
              </div>
            </div>
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <ProofBlock />
          </div>

          <CountrySection title="Ce que vous recevez, et ce que vous ne recevez pas">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {benefits(country.at).map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <Icon className="text-gold mb-3" size={22} />
                  <h3 className="font-bold text-text-primary mb-2 text-sm">{title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </CountrySection>

          {children}

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Comment se passe la commande ?</h2>
            <OrderSteps />
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <BookingCta source={`pays_${country.slug}`} />
          </div>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Questions fréquentes</h2>
            <FaqList faqs={faqs} />
          </section>

          <section className="bg-bg-secondary rounded-xl p-5 md:p-6 border border-gold/10 max-w-3xl mx-auto">
            <h3 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">Pour aller plus loin</h3>
            <ul className="space-y-2 text-sm font-inter">
              {MORE.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-text-primary hover:text-gold transition-colors">→ {label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
