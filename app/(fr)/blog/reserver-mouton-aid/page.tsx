import Link from "next/link";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import MeatChoice from "@/components/blog/MeatChoice";
import DelegationComparison from "@/components/blog/DelegationComparison";
import GuidePage, {
  SourceLink,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import ProofBlock from "@/components/sections/ProofBlock";
import {
  AID_DATE_LONG,
  AID_YEAR,
  BOOKING_START_LABEL,
  MAX_QUANTITY_PER_ORDER,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
} from "@/lib/constants";
import { CITIES } from "@/lib/cities";
import { MARKET_PRICE_RANGE, MARKET_PRICE_YEAR } from "@/lib/market-prices";

// Page permanente, en français seulement. Elle répond à « réserver / commander
// un mouton pour l'Aïd » : les options en France d'abord, puis la délégation.
const guide: GuideMeta = {
  slug: "reserver-mouton-aid",
  title: `Réserver un mouton pour l'Aïd ${AID_YEAR} : où et quand`,
  description: `Réserver ou commander son mouton pour l'Aïd ${AID_YEAR} : ferme, abattoir, boucherie ou sacrifice délégué à Madagascar (${PRICE_AMOUNT} €). Ce qu'il faut vérifier avant de payer.`,
  breadcrumb: "Réserver son mouton",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

const FAQ = [
  {
    q: `Quand réserver son mouton pour l'Aïd ${AID_YEAR} ?`,
    a: `L'Aïd al-Adha ${AID_YEAR} est prévu le ${AID_DATE_LONG}, à confirmer selon l'observation de la lune. En France, chaque vendeur fixe ses dates : appelez-le tôt. Chez Qurbaniya, les commandes ouvrent le ${BOOKING_START_LABEL} et ferment au plus tard ${ORDER_CUTOFF_LABEL}, dans la limite des places.`,
  },
  {
    q: "Puis-je réserver un mouton et le sacrifier chez moi ?",
    a: "Non. En France, l'abattage doit avoir lieu dans un abattoir agréé. En dehors, c'est un délit passible de 6 mois d'emprisonnement et de 15 000 € d'amende (article L. 237-2 du code rural).",
  },
  {
    q: "Si je réserve avec Qurbaniya, est-ce que je reçois la viande ?",
    a: "Non. Le sacrifice a lieu à Madagascar et toute la viande y est distribuée à des familles dans le besoin. Vous recevez la vidéo nominative par email.",
  },
  {
    q: "Puis-je annuler ma réservation ?",
    a: "Chez Qurbaniya, vous êtes remboursé intégralement tant que le sacrifice n'a pas eu lieu. Chez un autre vendeur, demandez ses conditions avant de verser un acompte.",
  },
];

const strong = "text-text-primary";

// Seules les pages villes qui ont des informations locales sourcées.
const LOCAL_CITIES = Object.values(CITIES).filter((city) => city.local);

export default function ReserverMoutonAidPage() {
  return (
    <GuidePage
      guide={guide}
      h1={
        <>
          Réserver son mouton pour l&apos;Aïd {AID_YEAR} : <span className="text-gold">où, quand et comment</span>
        </>
      }
      brief={[
        <><strong className={strong}>Pour garder la viande</strong> : ferme, abattoir agréé ou boucherie halal en France. Nos relevés de l&apos;Aïd {MARKET_PRICE_YEAR} allaient de {MARKET_PRICE_RANGE} l&apos;animal entier.</>,
        <><strong className={strong}>Pour la donner</strong> : sacrifice délégué à Madagascar, {PRICE_AMOUNT} € avec Qurbaniya. Vous ne recevez pas la viande.</>,
        <><strong className={strong}>Date de l&apos;Aïd</strong> : prévue le {AID_DATE_LONG}, à confirmer.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
        { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice en ligne : comment ça marche ?" },
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
        { href: "/impact", label: "Où va la viande de votre sacrifice" },
      ]}
    >
      <section>
        <h2 id="choisir" className={guideH2}>Mouton en France ou sacrifice délégué ?</h2>
        <DelegationComparison />
      </section>

      <MeatChoice source="reserver" />

      <section>
        <h2 id="france" className={guideH2}>Réserver un mouton en France</h2>
        <p className={guideP}>
          Vous pouvez passer par une ferme, un abattoir ou une boucherie halal. Avant de verser un acompte, demandez :
        </p>
        <ul className={guideList}>
          <li><strong className={strong}>Où l&apos;animal est abattu.</strong> Ce doit être un abattoir agréé, permanent ou ouvert le temps de la fête.</li>
          <li><strong className={strong}>Ce que couvre le prix :</strong> l&apos;animal seul, ou aussi l&apos;abattage et la découpe.</li>
          <li><strong className={strong}>Quel jour et à quelle heure</strong> le sacrifice et le retrait ont lieu.</li>
          <li><strong className={strong}>Si l&apos;animal est sacrifié à votre nom,</strong> et comment vous en êtes informé.</li>
          <li><strong className={strong}>Les conditions d&apos;annulation,</strong> par écrit.</li>
        </ul>
        <p className={guideP}>
          Les abattoirs ouverts changent d&apos;une année à l&apos;autre. Le{" "}
          <SourceLink href="https://www.agriculture.gouv.fr/aid-el-kebir">ministère de l&apos;Agriculture</SourceLink>{" "}
          renvoie vers la liste des abattoirs temporaires.
        </p>
        <p className={guideP}>
          Nous avons relevé ce que les préfectures annonçaient pour l&apos;Aïd {MARKET_PRICE_YEAR} :{" "}
          {LOCAL_CITIES.map((city, i) => (
            <span key={city.slug}>
              {i > 0 && (i === LOCAL_CITIES.length - 1 ? " et " : ", ")}
              <Link href={`/mouton-aid-${city.slug}`} className="text-gold underline underline-offset-2">{city.at}</Link>
            </span>
          ))}
          .
        </p>
        <p className={guideP}>
          Vous vivez en Belgique ? Les règles y changent selon la région :{" "}
          <Link href="/mouton-aid-belgique" className="text-gold underline underline-offset-2">voir Bruxelles, la Wallonie et la Flandre</Link>. Nous avons aussi résumé les règles{" "}
          <Link href="/mouton-aid-suisse" className="text-gold underline underline-offset-2">en Suisse</Link> et{" "}
          <Link href="/mouton-aid-quebec" className="text-gold underline underline-offset-2">au Québec</Link>.
        </p>
      </section>

      <section>
        <h2 id="deleguer" className={guideH2}>Commander un sacrifice délégué en ligne avec Qurbaniya</h2>
        <ul className={guideList}>
          <li>Vous choisissez de 1 à {MAX_QUANTITY_PER_ORDER} moutons et indiquez un nom pour chaque sacrifice.</li>
          <li>Vous réglez {PRICE_AMOUNT} € par mouton, par carte bancaire. Tout est compris.</li>
          <li>Un cheikh diplômé fait le sacrifice en votre nom à Madagascar. La viande y est distribuée.</li>
          <li>Vous recevez la vidéo nominative par email. Nous visons le jour de l&apos;Aïd, et au plus tard les trois jours qui suivent.</li>
        </ul>
        <p className={guideP}>
          Les avis des savants divergent sur le sacrifice fait dans un autre pays.{" "}
          <Link href="/blog/sacrifice-aid-en-ligne-comment-ca-marche#valable" className="text-gold underline underline-offset-2">
            Ce qu&apos;il faut savoir avant de déléguer
          </Link>
        </p>
      </section>

      <ProofBlock />

      <BookingCta source="blog_reserver" />
    </GuidePage>
  );
}
