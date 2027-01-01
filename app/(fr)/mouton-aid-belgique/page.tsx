import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Heart, MapPin, Video } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import DelegationComparison from "@/components/blog/DelegationComparison";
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

const URL = "https://qurbaniya.fr/mouton-aid-belgique";
const TITLE = `Mouton Aïd ${AID_YEAR} en Belgique : sacrifice à Madagascar, ${PRICE_AMOUNT} €`;
const DESCRIPTION = `Aïd ${AID_YEAR} en Belgique : les règles à Bruxelles, en Wallonie et en Flandre, les prix, et le sacrifice délégué à Madagascar avec vidéo nominative. ${PRICE_AMOUNT} €.`;

// Règles et prix vérifiés à cette date. À relire chaque année, avec les sources.
const CHECKED_ON = "1er janvier 2027";
const LOCAL_PRICE = "240 à 380 €";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: og({ title: TITLE, description: DESCRIPTION, url: URL }),
};

type Source = { label: string; url: string };

const REGIONS: { name: string; rules: string[]; sources: Source[] }[] = [
  {
    name: "Bruxelles",
    rules: [
      "Le mouton doit être abattu dans un abattoir ou un établissement agréé. L'abattage chez soi est interdit.",
      "L'abattage sans étourdissement y reste autorisé, en abattoir. C'est la seule région dans ce cas.",
      "Pour l'Aïd 2026, l'abattoir d'Anderlecht n'acceptait pas les moutons vivants apportés par des particuliers. Il fallait commander auprès d'un boucher du Foodmet.",
    ],
    sources: [
      { label: "Commune d'Etterbeek, mai 2026", url: "https://etterbeek.brussels/fr/actualites/festivites/2026-05-22/information-pour-la-fete-du-sacrifice-2026" },
      { label: "Abattoir d'Anderlecht, 2026", url: "https://abattoir.be/en/node/15798" },
      { label: "La DH, février 2026", url: "https://www.dhnet.be/regions/bruxelles/2026/02/28/retour-du-debat-sur-labattage-rituel-a-bruxelles-bientot-sans-abattoir-ZEXWEMBY25DWPHYEICJOUSKZSM/" },
    ],
  },
  {
    name: "Wallonie",
    rules: [
      "L'étourdissement est obligatoire, à l'abattoir comme à domicile, même pour un motif religieux. Pour un abattage rituel, il doit être réversible : il ne tue pas l'animal.",
      "L'abattage d'un mouton à domicile reste possible avec étourdissement, s'il est déclaré à la commune au moins 2 jours avant. La viande est réservée au ménage.",
      "Une commune peut l'interdire sur son territoire pour des raisons d'ordre public, et la Région a annoncé vouloir l'interdire partout.",
    ],
    sources: [
      { label: "Union des Villes et Communes de Wallonie, mars 2026", url: "https://www.uvcw.be/police-administrative/articles/art-9987" },
      { label: "Ville de Mons", url: "https://www.mons.be/fr/vivre-a-mons/environnement-transition-ecologique/bien-etre-animal/recommandations-autres/abattages-prives" },
      { label: "La DH, février 2025", url: "https://www.dhnet.be/dernieres-depeches/2025/02/21/la-wallonie-va-interdire-labattage-a-domicile-de-porcs-chevres-et-moutons-CZPAMAAJ5RCBPPJLLY724Y7R6Q/" },
    ],
  },
  {
    name: "Flandre",
    rules: [
      "L'abattage à domicile des moutons est interdit depuis le 1er janvier 2025, sauf rares exceptions.",
      "Le sacrifice se fait dans un abattoir agréé ou un lieu temporaire agréé, avec étourdissement. Pour un lieu temporaire, il faut d'abord faire une déclaration à la commune.",
    ],
    sources: [
      { label: "Autorité flamande, en néerlandais, 2026", url: "https://www.vlaanderen.be/landbouw-en-visserij/landbouwdieren/slachten-van-dieren/offerfeest-praktische-organisatie" },
    ],
  },
];

const PRICE_SOURCE = "https://allomouton.com/mag/prix-mouton-belgique/";
const FINE_SOURCE =
  "https://www.dhnet.be/dernieres-depeches/2026/05/22/tc-anvers-une-amende-de-1600-euros-pour-un-abattage-rituel-sans-etourdissement-a-willebroek-4WNBPOP2HRGQRIENENPTC5TNYQ/";

// Source unique : la FAQ affichée et les données structurées sont identiques.
const FAQS: LandingFaq[] = [
  {
    q: "Puis-je commander depuis la Belgique ?",
    a: `Oui. Tout se fait en ligne, au même prix qu'en France : ${PRICE_AMOUNT} € tout compris. Vous payez en euros par carte bancaire, et vous recevez la confirmation et la vidéo par email.`,
  },
  {
    q: "Vais-je recevoir la viande en Belgique ?",
    a: "Non. Le sacrifice a lieu à Madagascar et la viande y est distribuée aux familles dans le besoin. Vous recevez par email la vidéo nominative de votre sacrifice.",
  },
  {
    q: "Peut-on égorger un mouton chez soi en Belgique ?",
    a: "À Bruxelles, non. En Flandre, non, sauf rares exceptions. En Wallonie, c'est possible seulement avec étourdissement, après une déclaration à la commune au moins 2 jours avant, et si la commune ne l'a pas interdit.",
  },
  {
    q: "Quelle amende pour un abattage illégal en Belgique ?",
    a: "Les sanctions dépendent de la région et de l'infraction. Un exemple : en mai 2026, le tribunal correctionnel d'Anvers a prononcé une amende de 1 600 € pour un abattage rituel clandestin sans étourdissement. Le parquet demandait six mois de prison ou 8 000 € d'amende.",
  },
  {
    q: "Combien coûte un mouton pour l'Aïd en Belgique ?",
    a: `Nous n'avons pas trouvé de prix officiel. Un vendeur spécialisé indique ${LOCAL_PRICE} dans les annonces entre particuliers, sans le transport ni l'abattage. Avec Qurbaniya, le sacrifice à Madagascar coûte ${PRICE_AMOUNT} € tout compris, mais vous ne recevez pas la viande.`,
  },
  {
    q: "Déléguer son sacrifice à l'étranger est-il valable ?",
    a: "Confier son sacrifice à une autre personne (tawkil) est admis par les quatre écoles juridiques sunnites. Les avis divergent en revanche sur le fait de le faire accomplir dans un autre pays : des savants l'acceptent, surtout là où les besoins sont plus grands, d'autres recommandent de sacrifier là où l'on vit. En cas de doute, demandez l'avis de votre imam.",
    link: { label: "Lire les avis et leurs sources", href: "/blog/sacrifice-aid-etranger" },
  },
  {
    q: `Quelle est la date de l'Aïd al-Adha ${AID_YEAR} en Belgique ?`,
    a: `L'Aïd al-Adha ${AID_YEAR} est prévu le ${AID_DATE_LONG}. La date reste à confirmer selon l'observation de la lune : suivez l'annonce de votre mosquée. Le jour d'Arafat serait alors le ${ARAFAT_DATE_SHORT}, et le sacrifice possible ${SACRIFICE_RANGE_LABEL} inclus.`,
  },
  {
    q: `Quand commander pour l'Aïd ${AID_YEAR} ?`,
    a: `À partir du ${BOOKING_START_LABEL}, et au plus tard ${ORDER_CUTOFF_LABEL}, dans la limite des places disponibles.`,
  },
];

const BENEFITS = [
  {
    icon: MapPin,
    title: "Sacrifice à Madagascar",
    text: "Un cheikh diplômé accomplit le sacrifice en votre nom, selon les règles de la Sounnah.",
  },
  {
    icon: Heart,
    title: "Viande distribuée sur place",
    text: "Elle est remise à des familles dans le besoin. Vous ne la recevez pas en Belgique.",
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

const h2 = "text-2xl font-bold text-text-primary mb-4";
const p = "text-text-muted leading-relaxed";
const link = "text-gold hover:underline";

function SourceLink({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  );
}

export default function MoutonAidBelgique() {
  return (
    <>
      <LandingFaqJsonLd faqs={FAQS} />
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Sacrifice de l'Aïd al-Adha ${AID_YEAR} — Belgique`,
          description: `Sacrifice délégué en ligne : mouton sacrifié à Madagascar au nom du client, viande distribuée sur place, vidéo nominative. ${PRICE_AMOUNT} € tout compris.`,
          provider: { "@type": "Organization", name: "Qurbaniya", url: "https://qurbaniya.fr" },
          areaServed: { "@type": "Country", name: "Belgique" },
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
          { name: "Mouton Aïd Belgique", url: URL },
        ]}
      />
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Mouton Aïd Belgique" }]} />

          <section className="text-center mb-12 mt-4">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block font-inter">
              Aïd al-Adha {AID_YEAR} · Bruxelles, Wallonie, Flandre
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-5">
              Mouton de l&apos;Aïd {AID_YEAR} <span className="text-gold">en Belgique</span> : confiez votre sacrifice à Madagascar
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              Vous commandez en ligne depuis la Belgique. Votre mouton est sacrifié en votre nom{" "}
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
                  La date reste à confirmer selon l&apos;observation de la lune. Suivez l&apos;annonce de votre mosquée.
                </p>
              </div>
            </div>
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <ProofBlock />
          </div>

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
            <h2 className={h2}>Abattage du mouton en Belgique : les règles par région</h2>
            <p className={`${p} mb-4`}>
              Si vous souhaitez garder la viande, vérifiez d&apos;abord la règle de votre région. Elles ne sont pas les mêmes à Bruxelles, en Wallonie et en Flandre.
            </p>
            <div className="space-y-4">
              {REGIONS.map(({ name, rules, sources }) => (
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
            <p className={`${p} text-sm mt-4`}>
              Règles vérifiées le {CHECKED_ON}. Elles peuvent changer avant l&apos;Aïd {AID_YEAR} : confirmez auprès de votre commune ou de l&apos;AFSCA.
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className={h2}>Quelle amende en cas d&apos;abattage illégal ?</h2>
            <p className={p}>
              Les sanctions dépendent de la région et de l&apos;infraction. Un exemple : en mai 2026, le tribunal correctionnel d&apos;Anvers a prononcé une amende de 1 600 € pour un abattage rituel clandestin sans étourdissement. Le parquet demandait six mois de prison ou 8 000 € d&apos;amende (<SourceLink url={FINE_SOURCE}>La DH</SourceLink>).
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className={h2}>Prix du mouton de l&apos;Aïd en Belgique</h2>
            <DelegationComparison
              country="en Belgique"
              localPrice={`${LOCAL_PRICE} entre particuliers, sans transport ni abattage (ordre de grandeur)`}
            />
            <p className={`${p} text-sm mt-4`}>
              Nous n&apos;avons pas trouvé de prix officiel. Cette fourchette vient d&apos;
              <SourceLink url={PRICE_SOURCE}>un vendeur spécialisé</SourceLink>, consulté le {CHECKED_ON}. Demandez toujours si l&apos;abattage et la découpe sont compris.
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Comment se passe la commande ?</h2>
            <OrderSteps />
          </section>

          <div className="mb-12 max-w-3xl mx-auto">
            <BookingCta source="pays_belgique" />
          </div>

          <section className="mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Questions fréquentes</h2>
            <FaqList faqs={FAQS} />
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
