import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import MeatChoice from "@/components/blog/MeatChoice";
import ProofBlock from "@/components/sections/ProofBlock";
import Link from "next/link";
import GuidePage, {
  HERD_IMAGE,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import {
  AID_DATE_FULL,
  AID_YEAR,
  BOOKING_START_LABEL,
  FAMILIES_PER_SHEEP,
  MAX_QUANTITY_PER_ORDER,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
  VIDEO_GUARANTEE_DAYS,
} from "@/lib/constants";

// Page permanente. Les versions traduites sont dans components/blog/guides/.
const guide: GuideMeta = {
  slug: "sacrifice-aid-en-ligne-comment-ca-marche",
  title: "Sacrifice de l'Aïd en ligne : comment ça marche ?",
  description: `Déléguer son sacrifice de l'Aïd en ligne : ce que comprennent les ${PRICE_AMOUNT} €, les étapes, la vidéo à votre nom, et 7 questions à poser avant de payer.`,
  breadcrumb: "Sacrifice en ligne",
  publishedIso: "2026-03-10",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
  image: {
    ...HERD_IMAGE,
    alt: "Troupeau de moutons à poil court, bruns, noirs et blancs, à Madagascar",
    caption: "Nos moutons à Madagascar, avant l'Aïd 2026. Ils ont le poil court et pas de laine.",
  },
};
export const metadata = guideMetadata(guide);

/** Questions à poser à tout service, avec notre propre réponse. */
const CHECKS: [string, string][] = [
  ["Qui encaisse votre argent ?", "Demandez le nom de la société et vérifiez-le dans l'annuaire officiel des entreprises. Le nôtre est sur la page « Qui sommes-nous »."],
  ["Dans quel pays a lieu le sacrifice ?", "Le pays doit être écrit avant le paiement. Chez nous, c'est Madagascar."],
  ["Quel âge a l'animal ?", "L'âge minimum dépend de l'école suivie. Nos moutons ont tous plus d'un an."],
  ["Le sacrifice est-il filmé à votre nom ?", "Une vidéo de groupe ne montre pas votre mouton. Chez nous, chaque sacrifice est filmé séparément."],
  ["La vidéo est-elle comprise dans le prix ?", "Certains services la facturent en plus. Chez nous, elle est comprise."],
  ["Que se passe-t-il si vous annulez ?", "Cherchez la règle écrite dans les conditions de vente. Chez nous, vous êtes remboursé intégralement tant que le sacrifice n'a pas eu lieu."],
  ["Que se passe-t-il sans vidéo ?", `Demandez une date limite. Chez nous, sans vidéo ${VIDEO_GUARANTEE_DAYS} jours après l'Aïd, vous êtes remboursé intégralement.`],
];

const link = "text-gold underline underline-offset-2";
const strong = "text-text-primary";

const FAQ = [
  {
    q: "Puis-je commander pour quelqu'un d'autre ?",
    a: "Oui. Vous indiquez le nom à la commande, et le sacrifice est fait au nom de cette personne.",
  },
  {
    q: "Puis-je corriger le nom après avoir commandé ?",
    a: "Oui, tant que le sacrifice n'a pas eu lieu. Écrivez-nous à support@qurbaniya.fr.",
  },
  {
    q: "Puis-je annuler ma commande ?",
    a: "Oui. Vous êtes remboursé intégralement tant que le sacrifice n'a pas eu lieu.",
  },
  {
    q: "Vais-je recevoir de la viande ?",
    a: "Non. Elle est entièrement distribuée à des familles dans le besoin, à Madagascar.",
  },
  {
    q: "Pourquoi le mouton de la vidéo ressemble-t-il à une chèvre ?",
    a: "Les moutons de Madagascar ont le poil très court et pas de laine : ils peuvent ressembler à des chèvres. Ce sont bien des moutons.",
  },
];

export default function SacrificeEnLignePage() {
  return (
    <GuidePage
      guide={guide}
      h1={
        <>
          Sacrifice de l&apos;Aïd en ligne : <span className="text-gold">comment ça marche ?</span>
        </>
      }
      brief={[
        "Vous commandez en ligne et indiquez le nom pour le sacrifice.",
        "Un cheikh fait le sacrifice à Madagascar, et la viande est distribuée à des familles dans le besoin.",
        <>Vous recevez une vidéo nominative par email. Prix : <strong className="text-text-primary">{PRICE_AMOUNT} € tout inclus</strong>.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
        { href: "/blog/sacrifice-aid-etranger", label: "Faire son sacrifice à l'étranger : l'avis des écoles" },
        { href: "/impact", label: "Où va la viande de votre sacrifice" },
        { href: "/faq", label: "Toutes les questions sur le sacrifice avec Qurbaniya" },
      ]}
    >
      <section>
        <h2 id="prix" className={guideH2}>Ce que comprennent les {PRICE_AMOUNT} €</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-text-primary mb-2">Compris</h3>
            <ul className="space-y-1 text-text-muted list-disc ps-5">
              <li>un mouton de plus d&apos;un an</li>
              <li>le sacrifice au nom que vous donnez</li>
              <li>la vidéo de ce sacrifice</li>
              <li>la distribution de la viande sur place</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-text-primary mb-2">Pas compris</h3>
            <ul className="space-y-1 text-text-muted list-disc ps-5">
              <li>la viande : vous ne la recevez pas</li>
              <li>un reçu fiscal : c&apos;est un achat, pas un don</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 id="etapes" className={guideH2}>Les étapes, de la commande à la vidéo</h2>
        <ol className="space-y-3 text-text-muted leading-relaxed list-decimal ps-5 mb-4">
          <li><strong className={strong}>Vous commandez.</strong> Vous choisissez de 1 à {MAX_QUANTITY_PER_ORDER} moutons, vous donnez un nom pour chacun et vous payez par carte. Les réservations ouvrent le {BOOKING_START_LABEL} et ferment {ORDER_CUTOFF_LABEL}.</li>
          <li><strong className={strong}>Votre commande reçoit un numéro.</strong> Il relie votre nom, votre mouton et votre vidéo. Vous recevez la confirmation par email.</li>
          <li><strong className={strong}>Le sacrifice a lieu à Madagascar,</strong> après la prière de l&apos;Aïd, prévu le {AID_DATE_FULL}. Un cheikh diplômé le fait et prononce le nom indiqué.</li>
          <li><strong className={strong}>La viande est donnée</strong> à environ {FAMILIES_PER_SHEEP} familles par mouton. <Link href="/impact" className={link}>Voir la distribution en photos</Link>.</li>
          <li><strong className={strong}>Vous recevez votre vidéo</strong> par email, et sur WhatsApp quand c&apos;est possible. Nous visons le jour de l&apos;Aïd, et au plus tard les trois jours qui suivent.</li>
        </ol>
      </section>

      <section>
        <h2 id="verifier" className={guideH2}>7 questions à poser avant de payer un sacrifice en ligne</h2>
        <p className={guideP}>Posez-les à tout service, et au nôtre. Une réponse vague est une bonne raison de ne pas payer.</p>
        <ol className="space-y-4">
          {CHECKS.map(([q, a], i) => (
            <li key={q} className="border-b border-gray-100 pb-4 last:border-0">
              <h3 className="font-bold text-text-primary mb-1">{i + 1}. {q}</h3>
              <p className="text-text-muted leading-relaxed">{a}</p>
            </li>
          ))}
        </ol>
        <p className={`${guideP} mt-4`}>
          Pour vérifier nos réponses : <Link href="/qui-sommes-nous" className={link}>qui nous sommes</Link> et{" "}
          <Link href="/cgv" className={link}>nos conditions de vente</Link>.
        </p>
      </section>

      <ProofBlock />

      <BookingCta source="blog_en_ligne" />

      <MeatChoice source="en_ligne" />

      <section>
        <h2 id="valable" className={guideH2}>Est-il valable de déléguer son sacrifice ?</h2>
        <p className={guideP}>
          Oui, les quatre écoles juridiques sunnites permettent de le confier à quelqu&apos;un d&apos;autre (tawkil). Lors de son pèlerinage d&apos;adieu, le Prophète ﷺ a chargé Ali de terminer les sacrifices qu&apos;il avait commencés.
        </p>
        <p className={guideP}>
          Les avis divergent sur le sacrifice fait dans un autre pays : des savants l&apos;acceptent, surtout là où les besoins sont plus grands, d&apos;autres conseillent de sacrifier là où l&apos;on vit. En cas de doute, demandez l&apos;avis de votre imam.
        </p>
      </section>

      <section>
        <h2 id="conditions" className={guideH2}>Les conditions du sacrifice</h2>
        <ul className={guideList}>
          <li>L&apos;animal a l&apos;âge requis et aucun défaut apparent. <Link href="/blog/age-mouton-aid" className={link}>Quel âge selon chaque école</Link></li>
          <li>Le sacrifice a lieu après la prière de l&apos;Aïd, pendant les jours prévus.</li>
          <li>Le nom d&apos;Allah est prononcé au moment du sacrifice.</li>
        </ul>
      </section>
    </GuidePage>
  );
}
