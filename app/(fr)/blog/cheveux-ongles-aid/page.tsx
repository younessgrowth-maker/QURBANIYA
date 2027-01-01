import Link from "next/link";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import GuidePage, {
  GuideTable,
  SourceLink,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import { AID_YEAR, aidDateFr } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";

// Page permanente, en français seulement. Contenu religieux : toute modification
// de fond est à faire relire avant publication.
const guide: GuideMeta = {
  slug: "cheveux-ongles-aid",
  title: `Cheveux et ongles avant l'Aïd ${AID_YEAR} : que faire ?`,
  description: `À partir de quand ne plus se couper les cheveux et les ongles avant l'Aïd ${AID_YEAR}, qui est concerné, en cas d'oubli et si vous déléguez le sacrifice.`,
  breadcrumb: "Cheveux et ongles",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

// 1er Dhoul Hijja : neuf jours avant l'Aïd.
const FIRST_DAY = aidDateFr(-9, "weekday");
const strong = "text-text-primary";
const link = "text-gold underline underline-offset-2";

const FAQ = [
  {
    q: "Jusqu'à quand faut-il éviter de se couper les cheveux et les ongles ?",
    a: "Jusqu'à ce que votre sacrifice soit fait. Ce n'est pas l'heure de la prière de l'Aïd qui compte, mais celle du sacrifice.",
  },
  {
    q: "Je me suis coupé les ongles par oubli, mon sacrifice est-il valable ?",
    a: "Oui. Aucune compensation n'est demandée, et il n'y a pas de péché en cas d'oubli.",
  },
  {
    q: "Ma femme et mes enfants sont-ils concernés ?",
    a: "Non, selon les savants Ibn Baz et Ibn Outhaymine : seul celui qui fait le sacrifice l'est. Il existe un autre avis.",
  },
  {
    q: "Et si je décide de sacrifier après le début du mois ?",
    a: "Vous commencez à partir du moment où vous prenez cette décision. Ce que vous avez fait avant ne compte pas.",
  },
];

export default function CheveuxOnglesPage() {
  return (
    <GuidePage
      guide={guide}
      h1={<>Cheveux et ongles avant l&apos;Aïd : <span className="text-gold">que faut-il faire ?</span></>}
      brief={[
        <><strong className={strong}>Qui ?</strong> Celui qui fait le sacrifice. Selon plusieurs savants, sa famille n&apos;est pas concernée.</>,
        <><strong className={strong}>Quand ?</strong> Du début de Dhoul Hijja, prévu le {FIRST_DAY}, jusqu&apos;au sacrifice.</>,
        <><strong className={strong}>Et si vous oubliez ?</strong> Votre sacrifice reste valable.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
        { href: "/blog/sacrifice-aid-etranger", label: "Faire son sacrifice à l'étranger : est-ce permis ?" },
        { href: "/blog/un-mouton-par-famille", label: "Un mouton suffit-il pour toute la famille ?" },
        { href: "/blog/jour-arafat", label: `Jour d'Arafat ${AID_YEAR} : date et jeûne` },
      ]}
    >
      <section>
        <h2 id="hadith" className={guideH2}>Ce que dit le hadith</h2>
        <p className={guideP}>
          Oumm Salama rapporte que le Prophète ﷺ a dit : « Quand vous voyez le croissant de Dhoul Hijja et que l&apos;un de vous veut faire un sacrifice, qu&apos;il s&apos;abstienne de couper ses cheveux et ses ongles » (Muslim, n° 1977).
        </p>
      </section>

      <section>
        <h2 id="ecoles" className={guideH2}>Obligation ou recommandation ?</h2>
        <p className={guideP}>
          Les écoles ne lui donnent pas la même force (<SourceLink href={S.cheveuxEcoles.url}>{S.cheveuxEcoles.label}</SourceLink>) :
        </p>
        <GuideTable
          head={["École", "Se couper les cheveux ou les ongles"]}
          rows={[
            ["Hanbalite", "Interdit"],
            ["Malikite et chaféite", "Déconseillé, mais sans péché"],
            ["Hanafite", "Permis pour Abou Hanifa. Des hanafites ont ensuite recommandé de s'en abstenir."],
          ]}
        />
        <p className={guideP}>
          Ceux qui n&apos;y voient pas d&apos;obligation s&apos;appuient sur un récit d&apos;Aïcha : le Prophète ﷺ avait envoyé une offrande à sacrifier à La Mecque, et ne s&apos;était rien interdit pour autant.
        </p>
      </section>

      <section>
        <h2 id="dates" className={guideH2}>À partir de quelle date en {AID_YEAR} ?</h2>
        <p className={guideP}>
          Le 1er Dhoul Hijja est prévu le {FIRST_DAY}. Le jour musulman commence au coucher du soleil : la période débute donc la veille au soir. Cette date sera confirmée une dizaine de jours avant la fête, comme <Link href="/blog/date-aid-al-adha" className={link}>celle de l&apos;Aïd</Link>.
        </p>
        <p className={guideP}>
          Si vous comptez vous couper les cheveux ou les ongles, faites-le avant.
        </p>
      </section>

      <section>
        <h2 id="delegue" className={guideH2}>Et si vous déléguez votre sacrifice ?</h2>
        <p className={guideP}>
          Si le sacrifice est à votre nom, vous restez concerné, même si un autre tient le couteau. Celui qui égorge à votre place ne l&apos;est pas (<SourceLink href={S.cheveuxOubli.url}>{S.cheveuxOubli.label}</SourceLink>).
        </p>
        <p className={guideP}>
          La période se termine quand l&apos;animal est sacrifié, pas quand la vidéo arrive. Comme vous n&apos;êtes pas sur place, le plus sûr est d&apos;attendre d&apos;avoir la confirmation. Avec Qurbaniya, la vidéo nominative vous l&apos;apporte.
        </p>
      </section>

      <section>
        <h2 id="exceptions" className={guideH2}>Oubli, ongle cassé, nécessité</h2>
        <ul className={guideList}>
          <li><strong className={strong}>Oubli ou ignorance</strong> : aucun péché.</li>
          <li><strong className={strong}>Ongle cassé qui fait mal, blessure à soigner</strong> : vous pouvez couper ce qu&apos;il faut.</li>
          <li><strong className={strong}>Cheveux qui tombent tout seuls</strong> : aucune conséquence.</li>
        </ul>
        <p className={guideP}>
          Dans tous les cas, le sacrifice reste valable (<SourceLink href={S.cheveuxOubli.url}>{S.cheveuxOubli.label}</SourceLink>). Pour la famille, le détail des arguments est ici (<SourceLink href={S.cheveuxFamille.url}>{S.cheveuxFamille.label}</SourceLink>).
        </p>
      </section>

      <BookingCta source="blog_cheveux" />
    </GuidePage>
  );
}
