import Link from "next/link";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import GuidePage, {
  SourceLink,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";

// Page permanente, en français seulement. Contenu religieux : toute modification
// de fond est à faire relire avant publication.
const guide: GuideMeta = {
  slug: "sacrifice-aid-defunt",
  title: "Sacrifice de l'Aïd pour un défunt ou un proche",
  description: "Peut-on sacrifier pour son père décédé, sa mère ou un proche ? Les trois cas à distinguer, l'avis des écoles et le nom à indiquer lors de la commande.",
  breadcrumb: "Pour un défunt ou un proche",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

const strong = "text-text-primary";
const link = "text-gold underline underline-offset-2";

const FAQ = [
  {
    q: "Peut-on sacrifier pour son père ou sa mère décédés ?",
    a: "Oui, selon de nombreux savants, mais tous ne sont pas d'accord. Vous pouvez aussi les associer simplement à votre propre sacrifice.",
  },
  {
    q: "Faut-il un mouton de plus pour un défunt ?",
    a: "Pas forcément. En sacrifiant pour vous et votre famille, vous pouvez avoir l'intention d'y associer vos proches décédés. Un testament est un cas à part.",
  },
  {
    q: "Peut-on offrir un sacrifice à un proche vivant ?",
    a: "Oui, si vous vous mettez d'accord avec lui. Il vous charge de faire le sacrifice en son nom.",
  },
  {
    q: "Quel nom indiquer à la commande ?",
    a: "Celui de la personne pour qui le sacrifice est fait, même si c'est vous qui payez.",
  },
];

export default function SacrificeDefuntPage() {
  return (
    <GuidePage
      guide={guide}
      h1={<>Sacrifier à l&apos;Aïd <span className="text-gold">pour un défunt ou un proche</span></>}
      brief={[
        <><strong className={strong}>Associer ses défunts à son propre sacrifice</strong> est permis : c&apos;est le cas le plus simple.</>,
        <><strong className={strong}>Si le défunt l&apos;a demandé dans son testament</strong>, il faut respecter sa volonté, sauf impossibilité.</>,
        <><strong className={strong}>Un mouton réservé à un défunt</strong>, sans testament, est discuté : beaucoup de savants le permettent, d&apos;autres non.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/un-mouton-par-famille", label: "Un mouton suffit-il pour toute la famille ?" },
        { href: "/blog/sacrifice-aid-etranger", label: "Faire son sacrifice à l'étranger : est-ce permis ?" },
        { href: "/blog/cheveux-ongles-aid", label: "Cheveux et ongles avant le sacrifice" },
        { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice en ligne : comment ça marche ?" },
      ]}
    >
      <section>
        <h2 id="trois-cas" className={guideH2}>Pour un défunt : trois cas à distinguer</h2>
        <p className={guideP}>
          Le cheikh Ibn Outhaymine distingue trois situations (<SourceLink href={S.defuntOuthaymine.url}>{S.defuntOuthaymine.label}</SourceLink>) :
        </p>
        <ul className={guideList}>
          <li><strong className={strong}>Vous sacrifiez pour vous et votre famille, vivants et morts.</strong> C&apos;est permis.</li>
          <li><strong className={strong}>Le défunt a demandé un sacrifice dans son testament.</strong> Il faut respecter sa volonté, sauf impossibilité.</li>
          <li><strong className={strong}>Vous offrez un mouton pour lui seul, de votre initiative.</strong> Il le juge permis, mais pas conforme à l&apos;usage du Prophète ﷺ, qui n&apos;a pas réservé de sacrifice à un proche décédé.</li>
        </ul>
      </section>

      <section>
        <h2 id="ecoles" className={guideH2}>L&apos;avis des écoles sur un sacrifice réservé au défunt</h2>
        <p className={guideP}>
          Sans testament, Dar al-Ifta de Jordanie le permet, et cite en ce sens des savants hanafites, hanbalites, malikites et une partie des chaféites (<SourceLink href={S.defuntJordanie.url}>{S.defuntJordanie.label}</SourceLink>). Le permettre ne veut pas dire que tous le recommandent. Cet avis s&apos;appuie sur une parole du Prophète ﷺ : en sacrifiant un bélier, il a demandé à Allah de l&apos;accepter de sa part, de la part de sa famille et de sa communauté. Or certains membres de sa communauté étaient déjà morts.
        </p>
        <p className={guideP}>
          D&apos;autres savants, notamment chaféites, ne l&apos;admettent pas sans testament. Demandez à votre imam quel avis suivre.
        </p>
      </section>

      <section>
        <h2 id="priorite" className={guideH2}>Par quoi commencer ?</h2>
        <p className={guideP}>
          Hors testament, si vous n&apos;avez les moyens que d&apos;un seul mouton, sacrifiez pour vous et votre foyer, en y associant vos défunts par l&apos;intention. C&apos;est le conseil d&apos;Ibn Outhaymine : ce sacrifice profite déjà aux vivants et aux morts de la famille (<SourceLink href={S.defuntOuthaymine.url}>{S.defuntOuthaymine.label}</SourceLink>).
        </p>
      </section>

      <section>
        <h2 id="vivant" className={guideH2}>Pour un proche vivant</h2>
        <p className={guideP}>
          Vous voulez offrir un sacrifice à vos parents ou à un ami ? Demandez-lui d&apos;abord son accord. Le sacrifice est un acte d&apos;adoration : il doit en avoir l&apos;intention et vous en charger.
        </p>
        <p className={guideP}>
          Vérifiez aussi qu&apos;il n&apos;est pas déjà couvert par le mouton de son foyer : <Link href="/blog/un-mouton-par-famille" className={link}>un mouton suffit souvent pour toute la famille</Link>.
        </p>
      </section>

      <section>
        <h2 id="nom" className={guideH2}>Quel nom indiquer à la commande ?</h2>
        <ul className={guideList}>
          <li><strong className={strong}>Pour vous et votre famille, défunts compris</strong> : votre nom.</li>
          <li><strong className={strong}>Pour un défunt seul</strong> : son nom.</li>
          <li><strong className={strong}>Pour un proche vivant</strong> : le sien, avec son accord.</li>
        </ul>
        <p className={guideP}>
          Chez Qurbaniya, le nom que vous indiquez est celui prononcé lors du sacrifice. Vous recevez la vidéo par email.
        </p>
      </section>

      <BookingCta source="blog_defunt" />
    </GuidePage>
  );
}
