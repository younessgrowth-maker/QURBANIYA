import { og } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import MeatChoice from "@/components/blog/MeatChoice";
import DelegationComparison from "@/components/blog/DelegationComparison";
import ProofBlock from "@/components/sections/ProofBlock";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { AID_DATE_FULL, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { blogHreflangAlternates } from "@/lib/i18n";
import { MARKET_PRICE_RANGE, MARKET_PRICE_YEAR } from "@/lib/market-prices";

// Page permanente : l'adresse ne porte pas d'année. À chaque édition, relever
// de nouveaux prix, puis mettre à jour les blocs ci-dessous et UPDATED_*.
const SLUG = "prix-mouton-aid";
const PAGE_URL = `https://qurbaniya.fr/blog/${SLUG}`;
const UPDATED_ISO = "2027-01-01";
const UPDATED_LABEL = "1er janvier 2027";

// « prix mouton aïd <année> » est la recherche qui amène le plus de visites en saison.
const TITLE = `Prix du mouton de l'Aïd ${AID_YEAR} en France : vivant, au kilo`;
const DESCRIPTION = `Mouton de l'Aïd ${AID_YEAR} en France : premiers prix annoncés de 280 à 420 €, contre ${MARKET_PRICE_RANGE} relevés en ${MARKET_PRICE_YEAR}. Prix vivant, au kilo, et sacrifice délégué à ${PRICE_AMOUNT} €.`;

const SOURCES = {
  france3: {
    label: "France 3 Auvergne-Rhône-Alpes, 25 mai 2026",
    url: "https://france3-regions.franceinfo.fr/auvergne-rhone-alpes/puy-de-dome/clermont-ferrand/le-mouton-reste-le-parent-pauvre-de-l-agriculture-pourquoi-l-agneau-de-l-aid-el-kebir-coute-si-cher-3355252.html",
  },
  abattoir: {
    label: "Abattoir-halal.com, offre Aïd 2026",
    url: "https://abattoir-halal.com/nos-produits/paiement/",
  },
  ferme: {
    label: "La ferme des 3 frères, offre Aïd 2026",
    url: "https://lafermedes3freres.fr/",
  },
  interbev: {
    label: "Interbev, indicateurs ovins de décembre 2026",
    url: "https://www.interbev.fr/indicateurs-de-prix-du-marche-ovin/",
  },
  mayenne: {
    label: "Préfecture de la Mayenne, article L. 237-2 du code rural",
    url: "https://www.mayenne.gouv.fr/content/download/46845/321263/file/Affichette_Santions.pdf",
  },
  ministere: {
    label: "Ministère de l'Agriculture, page Aïd el-Kébir",
    url: "https://www.agriculture.gouv.fr/aid-el-kebir",
  },
  moutonSalam: {
    label: "Mouton Salam, offre Aïd 2027",
    url: "https://moutonsalam.com/aid-el-adha/",
  },
  azzoug: {
    label: "La ferme Azzoug, prix affichés en janvier 2027",
    url: "https://www.lafermeazzoug.fr/",
  },
} as const;
type SourceKey = keyof typeof SOURCES;

// Premiers prix annoncés pour la prochaine édition. À compléter quand d'autres
// vendeurs publient, ici et dans components/blog/guides/<langue>.ts.
const NEXT_PRICES: { what: string; where: string; price: string; source: SourceKey }[] = [
  { what: "Mouton avec abats, abattage compris, découpe à 20 €", where: "Vente en ligne, près de Montauban (82)", price: "349\xa0€", source: "moutonSalam" },
  { what: "Agneau de 30 à plus de 49 kg, abattage à 25 € en plus", where: "Ferme, Les Pennes-Mirabeau (13)", price: "280 à 420\xa0€", source: "azzoug" },
];

const OBSERVED: { what: string; where: string; price: string; source: SourceKey }[] = [
  { what: "Agneau entier", where: "Boucherie, Clermont-Ferrand", price: "250 €", source: "france3" },
  { what: "Mouton entier", where: "Boucherie, Clermont-Ferrand", price: "350 €", source: "france3" },
  { what: "Agneau entier, environ 25 kg", where: "Boucherie, Gerzat (16 €/kg)", price: "environ 400 €", source: "france3" },
  { what: "Agneau de l'Aïd", where: "Abattoir halal, vente en ligne", price: "360 à 390 €", source: "abattoir" },
  { what: "Agneau de l'Aïd", where: "Ferme, Mitry-Mory (77)", price: "360 à 400 €", source: "ferme" },
];

const FARM_PRICE_PER_KG = 9.8; // Interbev, novembre 2026, entrée abattoir
const BUTCHER_PRICE_PER_KG = 16; // France 3, mai 2026, agneau entier en boucherie
const CARCASS_WEIGHTS = [16, 18, 20, 22, 25];
const euros = (n: number) => `${Math.round(n)} €`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "Combien coûte un mouton en France ?",
    a: "Pour l'Aïd 2026, les prix que nous avons relevés pour un animal entier allaient de 250 à 400 € selon le vendeur, le poids et le type d'animal.",
  },
  {
    q: `Quel sera le prix du mouton pour l'Aïd ${AID_YEAR} ?`,
    a: `Les deux premiers vendeurs que nous avons relevés en janvier 2027 annoncent de 280 à 420 € l'animal, parfois avec l'abattage en plus. Autre repère : en novembre 2026, l'agneau français valait 9,80 €/kg à l'entrée de l'abattoir, soit 7 % de plus qu'un an plus tôt.`,
  },
  {
    q: "Quel est le prix du mouton au kilo ?",
    a: "Environ 9,80 €/kg de carcasse à l'entrée de l'abattoir en novembre 2026. En boucherie, un agneau entier était affiché à 16 €/kg près de Clermont-Ferrand en mai 2026.",
  },
  {
    q: "Quel est le prix d'un mouton vivant ?",
    a: "Il n'existe pas de barème officiel à la tête. Un animal de 45 kg vif donne environ 20 à 22 kg de carcasse, soit une valeur d'environ 195 à 220 € au cours de novembre 2026, avant la marge du vendeur, le transport et l'abattage.",
  },
  {
    q: "Peut-on sacrifier son mouton chez soi en France ?",
    a: "Non. L'abattage hors d'un abattoir agréé est un délit, passible de 6 mois d'emprisonnement et de 15 000 € d'amende (article L. 237-2 du code rural).",
  },
  {
    q: "Pourquoi un sacrifice délégué coûte-t-il moins cher ?",
    a: `L'animal est élevé et sacrifié sur place, à Madagascar, et la viande y est distribuée : vous ne la recevez pas. Chez Qurbaniya, le prix est de ${PRICE_AMOUNT} €, avec le mouton, le sacrifice, la vidéo nominative et la distribution.`,
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL, languages: blogHreflangAlternates(SLUG) },
  openGraph: og({
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    publishedTime: "2026-03-05T00:00:00Z",
    modifiedTime: `${UPDATED_ISO}T00:00:00Z`,
  }),
};

function PageJsonLd() {
  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      author: { "@type": "Organization", name: "Qurbaniya", url: "https://qurbaniya.fr" },
      datePublished: "2026-03-05",
      dateModified: UPDATED_ISO,
      image: "https://qurbaniya.fr/opengraph-image",
      publisher: {
        "@type": "Organization",
        name: "Qurbaniya",
        logo: { "@type": "ImageObject", url: "https://qurbaniya.fr/logos/qurbaniya-logo-dark.svg" },
      },
      mainEntityOfPage: PAGE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}

function Source({ id }: { id: SourceKey }) {
  return (
    <a
      href={SOURCES[id].url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gold underline underline-offset-2"
    >
      {SOURCES[id].label}
    </a>
  );
}

const h2 = "text-2xl font-bold text-text-primary mb-4 scroll-mt-32";
const p = "text-text-muted leading-relaxed mb-4";
const th = "text-left py-3 px-3 font-bold text-text-primary";
const td = "py-3 px-3 align-top";

function PriceTable({ rows }: { rows: typeof OBSERVED }) {
  return (
    <table className="w-full text-sm font-inter">
      <thead>
        <tr className="border-b-2 border-gold/30">
          <th className={th}>Animal</th>
          <th className={th}>Vendeur et source</th>
          <th className={th}>Prix</th>
        </tr>
      </thead>
      <tbody className="text-text-muted">
        {rows.map((o) => (
          <tr key={`${o.what}-${o.where}`} className="border-b border-gray-100">
            <td className={td}>{o.what}</td>
            <td className={td}>
              {o.where}
              <span className="block text-xs mt-1"><Source id={o.source} /></span>
            </td>
            <td className={`${td} font-bold text-text-primary sm:whitespace-nowrap`}>{o.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const SECTIONS = [
  { id: "aid", label: `Le prix pour l'Aïd ${AID_YEAR}` },
  { id: "releves", label: `Les prix relevés à l'Aïd ${MARKET_PRICE_YEAR}` },
  { id: "options", label: "Acheter en France ou déléguer" },
  { id: "kilo", label: "Le prix au kilo" },
  { id: "poids", label: "Le prix selon le poids" },
  { id: "vivant", label: "Le prix d'un mouton vivant" },
  { id: "faq", label: "Questions fréquentes" },
];

export default function PrixMoutonAidPage() {
  return (
    <>
      <PageJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Blog", url: "https://qurbaniya.fr/blog" },
          { name: "Prix du mouton", url: PAGE_URL },
        ]}
      />
      <article className="max-w-3xl mx-auto px-4">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-text-muted-light mb-8 font-inter">
          <Link href="/" className="hover:text-gold transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-text-primary">Prix du mouton</span>
        </nav>

        <p className="flex items-center gap-1 text-xs text-text-muted-light font-inter mb-4">
          <Calendar size={12} /> Mis à jour le {UPDATED_LABEL}
        </p>

        <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-6">
          Prix du mouton de l&apos;Aïd {AID_YEAR} en France : <span className="text-gold">combien prévoir ?</span>
        </h1>

        <p className="text-lg text-text-muted leading-relaxed mb-6">
          Les premiers prix annoncés pour {AID_YEAR}, ceux que nous avons relevés à l&apos;Aïd {MARKET_PRICE_YEAR}, le prix au kilo et le prix d&apos;un animal vivant, avec nos sources.
        </p>

        <div className="bg-gold/5 border border-gold/20 rounded-xl p-5 md:p-6 mb-8">
          <h2 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">En bref</h2>
          <ul className="space-y-2 text-text-muted leading-relaxed list-disc pl-5">
            <li>
              <strong className="text-text-primary">Aïd {AID_YEAR} : 280 à 420 €</strong> l&apos;animal chez les deux premiers vendeurs relevés, abattage parfois en plus.
            </li>
            <li>
              <strong className="text-text-primary">Aïd {MARKET_PRICE_YEAR} : {MARKET_PRICE_RANGE}</strong> l&apos;animal entier, selon nos relevés.
            </li>
            <li>
              <strong className="text-text-primary">Au kilo : 9,80 €</strong> de carcasse à l&apos;entrée de l&apos;abattoir en novembre 2026, et 16 € relevés en boucherie en mai.
            </li>
            <li>
              <strong className="text-text-primary">Sacrifice délégué à Madagascar : {PRICE_AMOUNT} €</strong> avec Qurbaniya, viande distribuée sur place.
            </li>
          </ul>
        </div>

        <p className="mb-8">
          <BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />
        </p>

        <nav aria-label="Sommaire" className="mb-10 font-inter text-sm">
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-text-primary hover:text-gold underline underline-offset-4 decoration-gold/40">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10">
          <section>
            <h2 id="aid" className={h2}>Quel prix pour un mouton à l&apos;Aïd {AID_YEAR} ?</h2>
            <p className={p}>
              L&apos;Aïd al-Adha {AID_YEAR} est attendu le {AID_DATE_FULL}, une date à confirmer selon l&apos;observation de la lune. La plupart des vendeurs n&apos;ont pas encore publié leurs prix. Voici les premiers que nous avons relevés en janvier 2027.
            </p>
            <PriceTable rows={NEXT_PRICES} />
            <p className="text-text-muted text-sm leading-relaxed mt-4">
              Ces prix peuvent changer avant l&apos;ouverture des ventes. Autre repère : fin 2026, le cours de l&apos;agneau était plus élevé qu&apos;un an plus tôt. Nous compléterons ce tableau au fur et à mesure.
            </p>
          </section>

          <section>
            <h2 id="releves" className={h2}>Combien coûtait un mouton à l&apos;Aïd 2026 ?</h2>
            <p className={p}>
              Il n&apos;existe pas de tarif officiel du mouton de l&apos;Aïd. Voici des prix réellement affichés ou cités par des vendeurs en France pour l&apos;édition 2026.
            </p>
            <PriceTable rows={OBSERVED} />
            <p className="text-text-muted text-sm leading-relaxed mt-4">
              Ces quelques relevés donnent un ordre de grandeur, pas une moyenne nationale. Le poids, l&apos;abattage et la découpe ne sont pas toujours précisés : demandez-les avant de comparer.
            </p>
          </section>

          <section>
            <h2 id="options" className={h2}>Acheter un mouton en France ou déléguer son sacrifice ?</h2>
            <DelegationComparison />
            <div className="space-y-4 mt-6">
              {[
                {
                  t: "Boucherie halal",
                  d: "Vous récupérez la viande, souvent découpée. Demandez si l'animal est bien sacrifié à votre nom, quel jour, et si la découpe est comprise.",
                },
                {
                  t: "Ferme ou abattoir agréé",
                  d: "Vous pouvez parfois choisir l'animal. Vérifiez l'agrément, l'horaire de retrait et ce que couvre le prix : animal, abattage, découpe.",
                },
                {
                  t: `Sacrifice délégué à l'étranger (${PRICE_AMOUNT} € avec Qurbaniya)`,
                  d: "Le sacrifice est fait en votre nom, vous recevez une vidéo nominative et la viande est distribuée à des familles sur place. Vous ne recevez donc pas de viande. Les avis des savants divergent sur le sacrifice hors de son pays : en cas de doute, posez la question à votre imam.",
                },
              ].map((o) => (
                <div key={o.t} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-text-primary mb-2">{o.t}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{o.d}</p>
                </div>
              ))}
            </div>
            <p className="text-text-muted leading-relaxed mt-4">
              Vous avez fait votre choix ?{" "}
              <Link href="/blog/reserver-mouton-aid" className="text-gold underline underline-offset-2">Voyez où et quand réserver votre mouton</Link>.
            </p>
          </section>

          <ProofBlock />

          <BookingCta source="blog_prix" />

          <section>
            <h2 id="kilo" className={h2}>Quel est le prix du mouton au kilo ?</h2>
            <p className={p}>
              Deux prix circulent, et ils ne désignent pas la même chose :
            </p>
            <ul className="space-y-3 text-text-muted leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-text-primary">Le cours à l&apos;entrée de l&apos;abattoir</strong>, par kilo de carcasse : 9,80 €/kg en novembre 2026, en hausse de 7 % sur un an (<Source id="interbev" />). Il était de 10,49 €/kg mi-mai 2026, juste avant l&apos;Aïd (<Source id="france3" />).
              </li>
              <li>
                <strong className="text-text-primary">Le prix en boucherie</strong> pour un agneau entier : 16 €/kg relevés près de Clermont-Ferrand en mai 2026. Il ajoute au cours les coûts et la marge jusqu&apos;à votre boucher.
              </li>
            </ul>
          </section>

          <MeatChoice source="prix" />

          <section>
            <h2 id="poids" className={h2}>Prix d&apos;un mouton entier selon son poids</h2>
            <p className={p}>
              Notre calcul à partir des deux prix au kilo ci-dessus. Le poids est celui de la carcasse, pas de l&apos;animal vivant.
            </p>
            <table className="w-full text-sm font-inter">
              <thead>
                <tr className="border-b-2 border-gold/30">
                  <th className={th}>Carcasse</th>
                  <th className={th}>Valeur à l&apos;abattoir</th>
                  <th className={th}>En boucherie</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                {CARCASS_WEIGHTS.map((kg) => (
                  <tr key={kg} className="border-b border-gray-100">
                    <td className={`${td} font-bold text-text-primary`}>{kg} kg</td>
                    <td className={td}>{euros(kg * FARM_PRICE_PER_KG)}</td>
                    <td className={td}>{euros(kg * BUTCHER_PRICE_PER_KG)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2 id="vivant" className={h2}>Quel est le prix d&apos;un mouton ou d&apos;un agneau vivant ?</h2>
            <p className={p}>
              Là non plus, pas de barème officiel à la tête. Pour vérifier un prix annoncé, partez du poids : la carcasse représente environ 45 à 50 % du poids vif. Un agneau de 45 kg donne donc 20 à 22 kg de carcasse, soit une valeur d&apos;environ 195 à 220 € au cours de novembre 2026. S&apos;y ajoutent la marge du vendeur, le transport, l&apos;abattage et la découpe.
            </p>
            <p className="text-text-muted leading-relaxed">
              Attention : en France, vous ne pouvez pas sacrifier l&apos;animal chez vous. L&apos;abattage hors d&apos;un abattoir agréé est un délit passible de 6 mois d&apos;emprisonnement et de 15 000 € d&apos;amende (<Source id="mayenne" />). Des abattoirs temporaires sont agréés pour la fête : le ministère en publie la liste (<Source id="ministere" />).
            </p>
          </section>

          <section>
            <h2 id="faq" className={h2}>Questions fréquentes</h2>
            <div className="space-y-3">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="group bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between gap-4 text-sm">
                    {q}
                    <span aria-hidden="true" className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-text-muted leading-relaxed text-sm">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="bg-bg-secondary rounded-xl p-5 md:p-6 border border-gold/10">
            <h2 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">Pour aller plus loin</h2>
            <ul className="space-y-2 text-sm font-inter">
              <li><Link href="/blog/reserver-mouton-aid" className="text-text-primary hover:text-gold transition-colors">→ Réserver son mouton pour l&apos;Aïd {AID_YEAR}</Link></li>
              <li><Link href="/blog/sacrifice-aid-en-ligne-comment-ca-marche" className="text-text-primary hover:text-gold transition-colors">→ Sacrifice de l&apos;Aïd en ligne : comment ça marche ?</Link></li>
              <li><Link href="/impact" className="text-text-primary hover:text-gold transition-colors">→ Où va la viande de votre sacrifice</Link></li>
              <li><Link href="/faq" className="text-text-primary hover:text-gold transition-colors">→ Toutes les questions sur le sacrifice avec Qurbaniya</Link></li>
            </ul>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-right">
          <Link href="/blog" className="inline-flex items-center gap-2 text-gold font-semibold font-inter text-sm">
            Tous les articles <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    </>
  );
}
