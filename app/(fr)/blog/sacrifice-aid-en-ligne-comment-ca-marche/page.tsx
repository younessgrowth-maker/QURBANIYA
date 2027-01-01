import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import MeatChoice from "@/components/blog/MeatChoice";
import GuidePage, {
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

// Page permanente. Les versions traduites sont dans components/blog/guides/.
const guide: GuideMeta = {
  slug: "sacrifice-aid-en-ligne-comment-ca-marche",
  title: "Sacrifice de l'Aïd en ligne : comment ça marche ?",
  description: `Déléguer son sacrifice de l'Aïd en ligne : les étapes, la vidéo nominative, le prix (${PRICE_AMOUNT} €), l'annulation et ce qu'en disent les savants.`,
  breadcrumb: "Sacrifice en ligne",
  publishedIso: "2026-03-10",
  updatedIso: "2026-12-26",
  updatedLabel: "26 décembre 2026",
};
export const metadata = guideMetadata(guide);

const FAQ = [
  {
    q: "Puis-je commander pour quelqu'un d'autre ?",
    a: "Oui. Vous indiquez le nom à la commande, et le sacrifice est fait au nom de cette personne.",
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
        <h2 id="etapes" className={guideH2}>Les quatre étapes</h2>
        <ul className={guideList}>
          <li><strong className="text-text-primary">Vous commandez.</strong> Vous indiquez le nom pour le sacrifice et payez par carte.</li>
          <li><strong className="text-text-primary">Nous réservons un mouton</strong> qui remplit les conditions du sacrifice.</li>
          <li><strong className="text-text-primary">Le sacrifice a lieu</strong> après la prière de l&apos;Aïd. Un cheikh diplômé le réalise et prononce le nom indiqué.</li>
          <li><strong className="text-text-primary">Vous recevez votre vidéo</strong> par email, et sur WhatsApp quand c&apos;est possible. Nous visons le jour de l&apos;Aïd, et au plus tard les trois jours qui suivent.</li>
        </ul>
      </section>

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

      <BookingCta source="blog_en_ligne" />

      <section>
        <h2 id="conditions" className={guideH2}>Les conditions du sacrifice</h2>
        <ul className={guideList}>
          <li>L&apos;animal a l&apos;âge requis et aucun défaut apparent.</li>
          <li>Le sacrifice a lieu après la prière de l&apos;Aïd, pendant les jours prévus.</li>
          <li>Le nom d&apos;Allah est prononcé au moment du sacrifice.</li>
        </ul>
      </section>
    </GuidePage>
  );
}
