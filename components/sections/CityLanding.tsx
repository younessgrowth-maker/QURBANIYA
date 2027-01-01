import { og } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Heart, MapPin, Video } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import DelegationComparison from "@/components/blog/DelegationComparison";
import ProofBlock from "@/components/sections/ProofBlock";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import type { City } from "@/lib/cities";
import { MARKET_PRICE_RANGE, MARKET_PRICE_YEAR } from "@/lib/market-prices";
import {
  AID_DATE_FULL,
  AID_DATE_ISO,
  AID_DATE_LONG,
  AID_YEAR,
  ARAFAT_DATE_SHORT,
  BOOKING_START_LABEL,
  MAX_QUANTITY_PER_ORDER,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
  SACRIFICE_RANGE_LABEL,
} from "@/lib/constants";

const MINISTRY_URL = "https://www.agriculture.gouv.fr/aid-el-kebir";

const cityUrl = (city: City) => `https://qurbaniya.fr/mouton-aid-${city.slug}`;

export function cityMetadata(city: City): Metadata {
  // Madagascar dès le titre Google : le visiteur sait avant de cliquer que le
  // mouton n'est pas à retirer dans sa ville.
  const title = `Mouton Aïd ${AID_YEAR} ${city.at} : sacrifice à Madagascar, ${PRICE_AMOUNT} €`;
  const description = `Aïd ${AID_YEAR} ${city.at} : confiez votre sacrifice en ligne. Mouton sacrifié en votre nom à Madagascar, viande distribuée sur place, vidéo nominative. ${PRICE_AMOUNT} €.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: cityUrl(city) },
    openGraph: og({ title, description, url: cityUrl(city) }),
  };
}

export type LandingFaq = { q: string; a: string; link?: { label: string; href: string } };

// Source unique : la FAQ affichée et les données structurées sont identiques.
function cityFaqs(city: City): LandingFaq[] {
  return [
    {
      q: `Vais-je recevoir la viande ${city.at} ?`,
      a: "Non. Le sacrifice a lieu à Madagascar et la viande y est distribuée aux familles dans le besoin. Vous recevez par email la vidéo nominative de votre sacrifice.",
    },
    {
      q: `Puis-je sacrifier moi-même un mouton ${city.at} ?`,
      a: "Pas chez vous. En France, l'abattage doit avoir lieu dans un abattoir agréé. En dehors, c'est un délit passible de 6 mois d'emprisonnement et de 15 000 € d'amende (article L. 237-2 du Code rural et de la pêche maritime).",
    },
    {
      q: "Déléguer son sacrifice à l'étranger est-il valable ?",
      a: "Confier son sacrifice à une autre personne (tawkil) est admis par les quatre écoles juridiques sunnites. Les avis divergent en revanche sur le fait de le faire accomplir dans un autre pays : des savants l'acceptent, surtout là où les besoins sont plus grands, d'autres recommandent de sacrifier là où l'on vit. En cas de doute, demandez l'avis de votre imam.",
    },
    {
      q: `Combien coûte un mouton pour l'Aïd ${city.at} ?`,
      a: `Avec Qurbaniya, ${PRICE_AMOUNT} € tout compris, quelle que soit votre ville : le mouton, le sacrifice, la vidéo et la distribution. Pour un animal entier acheté en France, les prix que nous avons relevés pour l'Aïd ${MARKET_PRICE_YEAR} allaient de ${MARKET_PRICE_RANGE}.`,
      link: { label: "Voir les prix relevés et leurs sources", href: "/blog/prix-mouton-aid" },
    },
    {
      q: `Quand commander pour l'Aïd ${AID_YEAR} ?`,
      a: `À partir du ${BOOKING_START_LABEL}, et au plus tard ${ORDER_CUTOFF_LABEL}, dans la limite des places disponibles.`,
    },
    {
      q: `Quelle est la date de l'Aïd al-Adha ${AID_YEAR} ${city.at} ?`,
      a: `L'Aïd al-Adha ${AID_YEAR} est prévu le ${AID_DATE_LONG}, partout en France. La date reste à confirmer selon l'observation de la lune. Le jour d'Arafat serait alors le ${ARAFAT_DATE_SHORT}, et le sacrifice possible ${SACRIFICE_RANGE_LABEL} inclus.`,
    },
  ];
}

const BENEFITS = [
  {
    icon: MapPin,
    title: "Sacrifice à Madagascar",
    text: "Un cheikh diplômé accomplit le sacrifice en votre nom, selon les règles de la Sounnah.",
  },
  {
    icon: Heart,
    title: "Viande distribuée sur place",
    text: "Elle est remise à des familles dans le besoin. Vous ne la recevez pas en France.",
  },
  {
    icon: Video,
    title: "Vidéo nominative",
    text: "Vous la recevez par email, et sur WhatsApp quand c'est possible : nous visons le jour de l'Aïd, au plus tard durant les 3 jours de l'Aïd.",
  },
];

const STEPS = [
  {
    title: "Remplissez le formulaire",
    text: `Choisissez de 1 à ${MAX_QUANTITY_PER_ORDER} moutons, indiquez un nom pour chaque sacrifice et vos coordonnées, puis réglez par carte bancaire (Stripe).`,
  },
  {
    title: "Recevez votre confirmation",
    text: "Elle arrive par email, avec votre numéro de commande.",
  },
  {
    title: "Le sacrifice est accompli en votre nom",
    text: `Il est prévu à partir du ${AID_DATE_FULL}, jour de l'Aïd (date à confirmer).`,
  },
  {
    title: "Recevez votre vidéo",
    text: "Elle montre le sacrifice de votre mouton. Vous la recevez par email.",
  },
];

const h2 = "text-2xl font-bold text-text-primary mb-4";
const p = "text-text-muted leading-relaxed";
const link = "text-gold hover:underline";

/** Étapes de commande (pages villes et pays). */
export function OrderSteps() {
  return (
    <ol className="space-y-4 font-inter">
      {STEPS.map(({ title, text }, i) => (
        <li key={title} className="flex gap-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/15 text-gold text-sm font-bold flex items-center justify-center">
            {i + 1}
          </span>
          <div>
            <p className="font-bold text-text-primary text-sm mb-1">{title}</p>
            <p className="text-text-muted text-sm leading-relaxed">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ faqs }: { faqs: LandingFaq[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details key={faq.q} className="group bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
          <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between gap-3 text-sm">
            {faq.q}
            <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p className="mt-3 text-text-muted leading-relaxed text-sm">{faq.a}</p>
          {faq.link && (
            <Link href={faq.link.href} className={`${link} mt-2 inline-block text-sm`}>
              {faq.link.label}
            </Link>
          )}
        </details>
      ))}
    </div>
  );
}

export default function CityLanding({ city }: { city: City }) {
  const faqs = cityFaqs(city);
  return (
    <>
      <LandingFaqJsonLd faqs={faqs} />
      <CityServiceJsonLd city={city} />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: `Mouton Aïd ${city.name}`, url: cityUrl(city) },
        ]}
      />
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <Breadcrumb items={[{ label: `Mouton Aïd ${city.name}` }]} />

          <section className="text-center mb-12 mt-4">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block font-inter">
              Aïd al-Adha {AID_YEAR} · {city.region}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-5">
              Mouton de l&apos;Aïd {AID_YEAR} <span className="text-gold">{city.at}</span> : confiez votre sacrifice à Madagascar
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              Vous commandez en ligne. Votre mouton est sacrifié en votre nom{" "}
              <strong className="text-text-primary">à Madagascar</strong>, où la viande est distribuée à des familles dans le besoin. Vous recevez la vidéo nominative par email.{" "}
              <strong className="text-text-primary">{PRICE_AMOUNT} € tout compris.</strong>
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
                  La date est la même dans toute la France. Elle reste à confirmer selon l&apos;observation de la lune.
                </p>
              </div>
            </div>
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <ProofBlock />
          </div>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className={h2}>Mouton {city.at} ou sacrifice délégué : que choisir ?</h2>
            <DelegationComparison />
            <p className={`${p} text-sm mt-4`}>
              L&apos;achat en France convient si vous voulez partager la viande en famille. Le sacrifice délégué convient si vous préférez que toute la viande revienne à des familles dans le besoin.{" "}
              <Link href="/blog/prix-mouton-aid" className={link}>Voir les prix relevés et leurs sources</Link>
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className={h2}>Ce que vous recevez, et ce que vous ne recevez pas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <Icon className="text-gold mb-3" size={22} />
                  <h3 className="font-bold text-text-primary mb-2 text-sm">{title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className={h2}>Faire abattre un mouton {city.at}</h2>
            <p className={`${p} mb-4`}>
              Si vous souhaitez garder la viande, il faut passer par un abattoir agréé, permanent ou ouvert le temps de la fête, et réserver à l&apos;avance. Abattre un animal ailleurs est un délit, même pour un motif religieux.
            </p>
            {city.local && (
              <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm mb-4">
                <h3 className="font-bold text-text-primary mb-2">{city.local.heading}</h3>
                <p className={`${p} text-sm mb-2`}>{city.local.intro}</p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-text-muted leading-relaxed">
                  {city.local.sites.map((site) => (
                    <li key={site}>{site}</li>
                  ))}
                </ul>
                {city.local.note && <p className={`${p} text-sm mt-3`}>{city.local.note}</p>}
                <p className="text-xs text-text-muted mt-3">
                  Source :{" "}
                  <a href={city.local.source.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {city.local.source.label}
                  </a>
                </p>
              </div>
            )}
            <p className={p}>
              Les abattoirs ouverts changent d&apos;une année à l&apos;autre. Pour l&apos;Aïd {AID_YEAR}, renseignez-vous auprès de la direction de la protection des populations {city.department}, ou consultez{" "}
              <a href={MINISTRY_URL} target="_blank" rel="noopener noreferrer" className={link}>
                la page Aïd du ministère de l&apos;Agriculture
              </a>
              , qui renvoie vers la liste des abattoirs temporaires.
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Comment se passe la commande ?</h2>
            <OrderSteps />
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <BookingCta source={`ville_${city.slug}`} />
          </div>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Questions fréquentes</h2>
            <FaqList faqs={faqs} />
          </section>

          <section className="bg-bg-secondary rounded-xl p-5 md:p-6 border border-gold/10 max-w-3xl mx-auto">
            <h3 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">Pour aller plus loin</h3>
            <ul className="space-y-2 text-sm font-inter">
              <li><Link href="/blog/prix-mouton-aid" className="text-text-primary hover:text-gold transition-colors">→ Prix du mouton en France : relevés et prix au kilo</Link></li>
              <li><Link href="/blog/reserver-mouton-aid" className="text-text-primary hover:text-gold transition-colors">→ Réserver son mouton pour l&apos;Aïd {AID_YEAR}</Link></li>
              <li><Link href="/blog/sacrifice-aid-en-ligne-comment-ca-marche" className="text-text-primary hover:text-gold transition-colors">→ Sacrifice de l&apos;Aïd en ligne : comment ça marche ?</Link></li>
              <li><Link href="/blog/date-aid-al-adha" className="text-text-primary hover:text-gold transition-colors">→ Date de l&apos;Aïd al-Adha {AID_YEAR}</Link></li>
              <li><Link href="/impact" className="text-text-primary hover:text-gold transition-colors">→ La distribution à Madagascar</Link></li>
              <li><Link href="/faq" className="text-text-primary hover:text-gold transition-colors">→ Toutes les questions fréquentes</Link></li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function JsonLd({ schema }: { schema: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function LandingFaqJsonLd({ faqs }: { faqs: LandingFaq[] }) {
  return (
    <JsonLd
      schema={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}

function CityServiceJsonLd({ city }: { city: City }) {
  return (
    <JsonLd
      schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Sacrifice de l'Aïd al-Adha ${AID_YEAR} — ${city.name}`,
        description: `Sacrifice délégué en ligne : mouton sacrifié à Madagascar au nom du client, viande distribuée sur place, vidéo nominative. ${PRICE_AMOUNT} € tout compris.`,
        provider: { "@type": "Organization", name: "Qurbaniya", url: "https://qurbaniya.fr" },
        areaServed: {
          "@type": city.slug === "ile-de-france" ? "AdministrativeArea" : "City",
          name: city.name,
        },
        offers: {
          "@type": "Offer",
          url: "https://qurbaniya.fr/commander",
          price: String(PRICE_AMOUNT),
          priceCurrency: "EUR",
          validThrough: AID_DATE_ISO,
        },
      }}
    />
  );
}
