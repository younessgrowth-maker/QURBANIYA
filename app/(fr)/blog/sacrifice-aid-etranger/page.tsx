import Link from "next/link";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import MeatChoice from "@/components/blog/MeatChoice";
import GuidePage, {
  GuideTable,
  SourceLink,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";

// Page permanente. Contenu religieux : vérifier chaque affirmation dans la
// source citée avant publication.
const guide: GuideMeta = {
  slug: "sacrifice-aid-etranger",
  title: "Sacrifice de l'Aïd à l'étranger : est-ce permis ?",
  description: "Faire son sacrifice de l'Aïd dans un autre pays : ce que disent les quatre écoles, les avis contraires, la date à suivre et la viande donnée en totalité.",
  breadcrumb: "Sacrifice à l'étranger",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

const strong = "text-text-primary";
const link = "text-gold underline underline-offset-2";

const FAQ = [
  {
    q: "Peut-on faire son sacrifice de l'Aïd dans un autre pays ?",
    a: "Les avis divergent. Des savants l'acceptent, surtout pour aider des musulmans qui en ont davantage besoin. D'autres demandent de sacrifier là où l'on vit. En cas de doute, demandez l'avis de votre imam.",
  },
  {
    q: "Quelle date compte : celle de la France ou celle du pays du sacrifice ?",
    a: "Les avis divergent. Des savants retiennent la date du pays où l'animal est sacrifié. D'autres demandent un jour valable dans les deux pays.",
  },
  {
    q: "Faut-il manger une part de son sacrifice ?",
    a: "Ce n'est pas obligatoire selon la majorité des savants. D'autres estiment qu'il faut en manger une part.",
  },
  {
    q: "Ai-je le droit de ne pas assister au sacrifice ?",
    a: "Oui. Y assister est recommandé, pas obligatoire.",
  },
];

export default function SacrificeEtrangerPage() {
  return (
    <GuidePage
      guide={guide}
      h1={<>Faire son sacrifice de l&apos;Aïd à l&apos;étranger : <span className="text-gold">est-ce permis ?</span></>}
      brief={[
        <><strong className={strong}>Déléguer est permis.</strong> Vous pouvez charger une personne ou un organisme de sacrifier pour vous.</>,
        <><strong className={strong}>Le faire dans un autre pays est discuté.</strong> Beaucoup de savants préfèrent le sacrifice là où l&apos;on vit. D&apos;autres l&apos;acceptent ailleurs quand les besoins y sont plus grands.</>,
        <><strong className={strong}>Donner toute la viande est permis</strong> selon la majorité des savants.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice en ligne : comment ça marche ?" },
        { href: "/blog/un-mouton-par-famille", label: "Un mouton suffit-il pour toute la famille ?" },
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR}` },
        { href: "/blog/don-association-sacrifice-aid", label: "Don à une association ou sacrifice délégué ?" },
        { href: "/impact", label: "Où va la viande de votre sacrifice" },
      ]}
    >
      <section>
        <h2 id="deleguer" className={guideH2}>Peut-on confier son sacrifice à quelqu&apos;un ?</h2>
        <p className={guideP}>
          Oui. Le Prophète ﷺ a égorgé soixante-trois bêtes de sa main, puis a laissé Ali égorger les autres (Muslim, n° 1218). Il reste préférable de sacrifier soi-même, ou au moins d&apos;être présent (<SourceLink href={S.transfert.url}>{S.transfert.label}</SourceLink>).
        </p>
        <p className={guideP}>
          Le mandat peut aussi être donné à un organisme. Dar al-Ifta d&apos;Égypte l&apos;a confirmé pour une association qui sacrifie et distribue la viande à la place des donateurs (<SourceLink href={S.mandatOrganisme.url}>{S.mandatOrganisme.label}</SourceLink>).
        </p>
      </section>

      <section>
        <h2 id="ecoles" className={guideH2}>Ce que disent les quatre écoles sur un autre pays</h2>
        <p className={guideP}>
          Les juristes ont discuté du transfert d&apos;un sacrifice hors du lieu où l&apos;on vit. Voici leurs positions, telles que les résume le savant syrien Wahbah az-Zouhayli (<SourceLink href={S.transfert.url}>{S.transfert.label}</SourceLink>) :
        </p>
        <GuideTable
          head={["École", "Position"]}
          rows={[
            ["Hanafite", "Valable mais réprouvé, sauf pour ses proches parents ou pour des gens qui en ont davantage besoin."],
            ["Malikite", "Non permis au-delà d'environ 85 km, sauf pour des gens qui en ont davantage besoin. L'essentiel leur est alors envoyé, et le reste distribué sur place."],
            ["Chaféite et hanbalite", "Non permis au-delà de cette distance, mais le sacrifice reste valable s'il a été fait."],
          ]}
        />
        <p className={guideP}>
          Az-Zouhayli ajoute que des savants contemporains l&apos;autorisent au profit de musulmans qui en ont le plus besoin. Le cheikh saoudien Ibn Jibrine a donné un avis dans ce sens à une organisation de secours.
        </p>
      </section>

      <section>
        <h2 id="contre" className={guideH2}>Pourquoi certains savants le déconseillent</h2>
        <p className={guideP}>
          Le cheikh Ibn Outhaymine considérait comme une erreur d&apos;envoyer de l&apos;argent pour sacrifier ailleurs (<SourceLink href={S.contreEtranger.url}>{S.contreEtranger.label}</SourceLink>). Ses raisons méritent d&apos;être connues :
        </p>
        <ul className={guideList}>
          <li>Le sacrifice est un rite à faire vivre là où l&apos;on habite.</li>
          <li>On ne l&apos;accomplit pas soi-même et on n&apos;y assiste pas.</li>
          <li>On n&apos;en mange pas, et on ne partage pas avec ses voisins.</li>
          <li>On ne sait pas si l&apos;animal a été sacrifié au bon moment et dans les règles.</li>
        </ul>
        <p className={guideP}>
          Si cet avis est le vôtre, réservez plutôt un mouton en France, dans un abattoir agréé : <Link href="/blog/reserver-mouton-aid" className={link}>voici comment faire</Link>. En Belgique, <Link href="/mouton-aid-belgique" className={link}>les règles dépendent de la région</Link>. Voyez aussi les règles <Link href="/mouton-aid-suisse" className={link}>en Suisse</Link> et <Link href="/mouton-aid-quebec" className={link}>au Québec</Link>.
        </p>
      </section>

      <section>
        <h2 id="date" className={guideH2}>Quel jour suivre si les deux pays n&apos;ont pas la même date ?</h2>
        <p className={guideP}>
          Le sacrifice se fait après la prière de l&apos;Aïd. S&apos;il n&apos;y a qu&apos;un décalage horaire, Dar al-Ifta d&apos;Égypte retient le lieu du sacrifice (<SourceLink href={S.mandatOrganisme.url}>{S.mandatOrganisme.label}</SourceLink>).
        </p>
        <p className={guideP}>
          Si l&apos;Aïd ne tombe pas le même jour dans les deux pays, les avis divergent. Pour certains, seul compte le pays où l&apos;animal est sacrifié. Pour d&apos;autres, le jour doit être valable dans les deux pays (<SourceLink href={S.datesDifferentes.url}>{S.datesDifferentes.label}</SourceLink>).
        </p>
        <p className={guideP}>
          Pour la fin, la majorité des savants s&apos;arrête au 12 Dhoul Hijja. D&apos;autres, dont l&apos;école chaféite, vont jusqu&apos;au 13. Dar al-Ifta conseille de sacrifier avant le coucher du soleil du 12, pour sortir de la divergence (<SourceLink href={S.dateLimite.url}>{S.dateLimite.label}</SourceLink>).
        </p>
      </section>

      <section>
        <h2 id="viande" className={guideH2}>Peut-on donner toute la viande ?</h2>
        <p className={guideP}>
          Oui, selon la majorité des savants. Manger de son sacrifice n&apos;est pas obligatoire : on peut tout donner en aumône (<SourceLink href={S.toutDonner.url}>{S.toutDonner.label}</SourceLink>). D&apos;autres savants estiment qu&apos;il faut en manger une part (<SourceLink href={S.contreEtranger.url}>{S.contreEtranger.label}</SourceLink>).
        </p>
      </section>

      <MeatChoice source="etranger" />

      <section>
        <h2 id="questions" className={guideH2}>Les questions à poser avant de déléguer</h2>
        <ul className={guideList}>
          <li>Dans quel pays et à quelles dates le sacrifice a-t-il lieu ?</li>
          <li>Un mouton entier est-il attribué à mon nom ? Des savants exigent que chaque animal soit rattaché à une personne précise (<SourceLink href={S.nomParMouton.url}>{S.nomParMouton.label}</SourceLink>).</li>
          <li>Qui sacrifie, et après quelle prière ?</li>
          <li>Quelle preuve vais-je recevoir ?</li>
          <li>À qui va la viande ?</li>
          <li>Que se passe-t-il si le sacrifice n&apos;a pas pu avoir lieu ?</li>
        </ul>
        <p className={guideP}>
          Avec Qurbaniya, le sacrifice a lieu à Madagascar, au nom que vous indiquez, et toute la viande y est distribuée à des familles dans le besoin. Vous recevez une vidéo nominative. Le prix est de {PRICE_AMOUNT} €. <Link href="/blog/sacrifice-aid-en-ligne-comment-ca-marche" className={link}>Voir les étapes</Link>
        </p>
      </section>

      <BookingCta source="blog_etranger" />
    </GuidePage>
  );
}
