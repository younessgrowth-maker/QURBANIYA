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
import { AID_YEAR } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";

// Page permanente. Contenu religieux : vérifier chaque affirmation dans la
// source citée avant publication.
const guide: GuideMeta = {
  slug: "age-mouton-aid",
  title: "Âge du mouton de l'Aïd : 6 mois ou 1 an ?",
  description: "Âge minimum du mouton pour l'Aïd selon les quatre écoles, les défauts qui rendent le sacrifice invalide et les questions à poser au vendeur avant de payer.",
  breadcrumb: "Âge et conditions du mouton",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

const strong = "text-text-primary";
const link = "text-gold underline underline-offset-2";

const FAQ = [
  {
    q: "Un agneau de six mois est-il valable pour l'Aïd ?",
    a: "Oui pour l'école hanbalite. L'école hanafite l'accepte s'il est assez gros pour paraître avoir un an. Les écoles malikite et chaféite demandent un an révolu.",
  },
  {
    q: "Peut-on sacrifier une chèvre ?",
    a: "Oui. Elle doit avoir un an révolu, ou deux ans dans l'école chaféite.",
  },
  {
    q: "Une brebis est-elle acceptée ?",
    a: "Oui. Les conditions portent sur l'espèce, l'âge et l'état de santé.",
  },
  {
    q: "Que se passe-t-il si l'animal est trop jeune ?",
    a: "Le sacrifice n'est pas valable. Les savants sont d'accord sur le principe d'un âge minimum, pas sur l'âge exact du mouton.",
  },
];

export default function AgeMoutonPage() {
  return (
    <GuidePage
      guide={guide}
      h1={<>Quel âge doit avoir <span className="text-gold">le mouton de l&apos;Aïd ?</span></>}
      brief={[
        <><strong className={strong}>Six mois révolus</strong> pour l&apos;école hanbalite, et pour l&apos;école hanafite si l&apos;animal paraît avoir un an.</>,
        <><strong className={strong}>Un an révolu</strong> pour les écoles malikite et chaféite.</>,
        <><strong className={strong}>Quatre défauts l&apos;excluent</strong> : borgne, malade, boiteux ou très maigre, de façon évidente.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
        { href: "/blog/reserver-mouton-aid", label: `Réserver son mouton pour l'Aïd ${AID_YEAR}` },
        { href: "/blog/sacrifice-aid-etranger", label: "Faire son sacrifice à l'étranger : est-ce permis ?" },
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
      ]}
    >
      <section>
        <h2 id="age" className={guideH2}>L&apos;âge minimum selon les écoles</h2>
        <GuideTable
          head={["École", "Mouton", "Chèvre"]}
          rows={[
            ["Hanafite", "6 mois, s'il paraît avoir un an", "1 an"],
            ["Malikite", "1 an", "1 an"],
            ["Chaféite", "1 an", "2 ans"],
            ["Hanbalite", "6 mois", "1 an"],
          ]}
        />
        <p className={guideP}>
          Ce sont des âges révolus (<SourceLink href={S.age.url}>{S.age.label}</SourceLink>). Un animal plus âgé remplit aussi cette condition. Pour les hanafites, le mouton de six mois doit être assez gros pour ressembler, de loin, à un mouton d&apos;un an (<SourceLink href={S.ageHanafite.url}>{S.ageHanafite.label}</SourceLink>).
        </p>
        <p className={guideP}>
          D&apos;où vient l&apos;écart pour le mouton ? Un hadith demande un animal adulte et, si c&apos;est difficile, accepte un mouton plus jeune (Muslim, n° 1963). Pour ce mouton, il emploie un mot arabe, « jadha&apos;a », que les écoles ne traduisent pas par le même âge.
        </p>
      </section>

      <section>
        <h2 id="defauts" className={guideH2}>Les quatre défauts qui excluent l&apos;animal</h2>
        <p className={guideP}>
          Le Prophète ﷺ en a cité quatre, dans un hadith rapporté par al-Bara ibn Azib (<SourceLink href={S.conditions.url}>{S.conditions.label}</SourceLink>) :
        </p>
        <ul className={guideList}>
          <li>il est manifestement borgne ;</li>
          <li>il est manifestement malade, au point que sa santé ou sa viande en souffre ;</li>
          <li>il boite au point de ne pas suivre les autres ;</li>
          <li>il est si maigre qu&apos;il n&apos;a plus de moelle dans les os.</li>
        </ul>
        <p className={guideP}>
          Un défaut plus grave compte aussi : un animal aveugle ou amputé d&apos;une patte ne convient pas.
        </p>
      </section>

      <section>
        <h2 id="autres" className={guideH2}>Les autres conditions</h2>
        <ul className={guideList}>
          <li><strong className={strong}>L&apos;espèce</strong> : mouton, chèvre, bovin ou chameau.</li>
          <li><strong className={strong}>La propriété</strong> : l&apos;animal est à vous, ou son propriétaire vous autorise à le sacrifier. Vous pouvez charger quelqu&apos;un de l&apos;acheter. Il ne doit pas être donné en gage.</li>
          <li><strong className={strong}>Le moment</strong> : après la prière de l&apos;Aïd, jamais avant. Voir <Link href="/blog/date-aid-al-adha" className={link}>les jours du sacrifice</Link>.</li>
        </ul>
      </section>

      <section>
        <h2 id="acheter" className={guideH2}>Ce qu&apos;il faut demander avant de payer</h2>
        <ul className={guideList}>
          <li>Quel est l&apos;âge exact de l&apos;animal, et comment le savez-vous ?</li>
          <li>Qui vérifie son état de santé, et quand ?</li>
          <li>Que faites-vous s&apos;il tombe malade ou se blesse avant l&apos;Aïd ?</li>
        </ul>
        <p className={guideP}>
          Ces questions valent pour une ferme, une boucherie ou un service de sacrifice délégué, le nôtre compris.
        </p>
        <p className={guideP}>
          Chez Qurbaniya, les moutons ont plus d&apos;un an. Ils remplissent donc la condition d&apos;âge des quatre écoles. Pour toute autre question, <Link href="/faq" className={link}>écrivez-nous</Link> avant de commander.
        </p>
      </section>

      <section>
        <h2 id="madagascar" className={guideH2}>Pourquoi certains moutons ressemblent à des chèvres</h2>
        <p className={guideP}>
          Dans les pays chauds, beaucoup de moutons ont le poil court et pas de laine. C&apos;est le cas à Madagascar, où ont lieu nos sacrifices. Ce sont bien des moutons : la laine ne fait pas partie des conditions.
        </p>
      </section>

      <BookingCta source="blog_age" />
    </GuidePage>
  );
}
