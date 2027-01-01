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
import { AID_YEAR, MAX_QUANTITY_PER_ORDER } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";

// Page permanente. Contenu religieux : vérifier chaque affirmation dans la
// source citée avant publication.
const guide: GuideMeta = {
  slug: "un-mouton-par-famille",
  title: "Un mouton suffit-il pour toute la famille à l'Aïd ?",
  description: "Un seul mouton pour la famille ou un par personne ? L'avis des écoles, qui compte dans le foyer, et les cas du couple, des parents et des enfants adultes.",
  breadcrumb: "Un mouton par famille",
  publishedIso: "2027-01-01",
  updatedIso: "2027-01-01",
  updatedLabel: "1er janvier 2027",
};
export const metadata = guideMetadata(guide);

const strong = "text-text-primary";

const FAQ = [
  {
    q: "Combien de moutons faut-il pour un couple ?",
    a: "Un seul, selon la majorité des savants. Dans l'école hanafite, chaque époux qui remplit les conditions, notamment de ressources, fait le sien.",
  },
  {
    q: "Peut-on acheter un mouton à deux et partager le prix ?",
    a: "Non, pas pour en faire deux sacrifices. Mais l'un peut aider l'autre à payer le sien.",
  },
  {
    q: "Faut-il plusieurs moutons pour une famille nombreuse ?",
    a: "Non, selon la majorité des savants : le nombre de personnes dans le foyer ne change rien.",
  },
];

export default function MoutonFamillePage() {
  return (
    <GuidePage
      guide={guide}
      h1={<>Un mouton suffit-il <span className="text-gold">pour toute la famille</span> à l&apos;Aïd ?</>}
      brief={[
        <><strong className={strong}>Oui, selon la majorité des savants</strong> : un mouton suffit pour celui qui sacrifie et pour son foyer.</>,
        <><strong className={strong}>L&apos;école hanafite fait exception</strong> : l&apos;obligation est personnelle, pour chaque adulte qui en remplit les conditions.</>,
        <><strong className={strong}>Un enfant adulte installé dans son propre logement</strong> fait son propre sacrifice.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/sacrifice-aid-defunt", label: "Sacrifier pour un défunt ou un proche" },
        { href: "/blog/sacrifice-aid-etranger", label: "Faire son sacrifice à l'étranger : est-ce permis ?" },
        { href: "/blog/age-mouton-aid", label: "Âge et conditions du mouton de l'Aïd" },
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
      ]}
    >
      <section>
        <h2 id="preuve" className={guideH2}>D&apos;où vient cet avis ?</h2>
        <p className={guideP}>
          On a demandé au compagnon Abou Ayyoub comment se faisaient les sacrifices du temps du Prophète ﷺ. Il a répondu qu&apos;un homme sacrifiait un mouton pour lui-même et pour sa famille, qu&apos;ils en mangeaient et en offraient (Tirmidhi, n° 1505).
        </p>
        <p className={guideP}>
          La majorité des savants s&apos;appuie sur ce récit. Les hanafites font exception (<SourceLink href={S.famille.url}>{S.famille.label}</SourceLink>) : pour eux, chaque adulte qui remplit les conditions, notamment de ressources, doit son propre sacrifice.
        </p>
      </section>

      <section>
        <h2 id="foyer" className={guideH2}>Qui fait partie du foyer ?</h2>
        <p className={guideP}>
          Les avis diffèrent. L&apos;école malikite pose trois conditions pour inclure un proche dans son sacrifice (<SourceLink href={S.famille.url}>{S.famille.label}</SourceLink>) :
        </p>
        <ul className={guideList}>
          <li>il est de la famille ;</li>
          <li>il vit sous le même toit ;</li>
          <li>celui qui sacrifie subvient à ses besoins.</li>
        </ul>
        <p className={guideP}>
          L&apos;épouse est incluse elle aussi (<SourceLink href={S.freres.url}>{S.freres.label}</SourceLink>). D&apos;autres savants, chaféites notamment, retiennent une définition plus large : tous ceux qui vivent ensemble, ou tous ceux qui dépendent de la même personne.
        </p>
      </section>

      <section>
        <h2 id="cas" className={guideH2}>Quelques situations courantes</h2>
        <p className={guideP}>
          Ce tableau suit l&apos;avis de la majorité, et la définition malikite du foyer quand les avis diffèrent.
        </p>
        <GuideTable
          head={["Situation", "Combien de moutons ?"]}
          rows={[
            ["Couple, avec ou sans enfants à charge", "Un"],
            ["Parent âgé qui vit chez vous et à votre charge", "Le vôtre suffit"],
            ["Enfant adulte qui a son propre logement", "Un pour lui, s'il en a les moyens"],
            ["Deux frères qui ont chacun leur foyer", "Un par foyer"],
            ["Plusieurs familles sous le même toit", "Avis partagés : demandez à votre imam"],
          ]}
        />
        <p className={guideP}>
          Si vous suivez l&apos;école hanafite, comptez un mouton par adulte qui remplit les conditions. Votre imam peut vous aider à les vérifier.
        </p>
      </section>

      <section>
        <h2 id="payer" className={guideH2}>Peut-on se cotiser pour un mouton ?</h2>
        <p className={guideP}>
          Un mouton ne vaut que pour une seule personne, qui peut associer les siens à la récompense. Deux personnes ne peuvent donc pas en acheter chacune la moitié pour en faire deux sacrifices. En revanche, une épouse peut donner de l&apos;argent à son mari pour l&apos;acheter, ou l&apos;inverse (<SourceLink href={S.epoux.url}>{S.epoux.label}</SourceLink>).
        </p>
      </section>

      <section>
        <h2 id="commande" className={guideH2}>Quel nom donner lors de la commande ?</h2>
        <p className={guideP}>
          Si un seul mouton couvre votre foyer, indiquez le nom de la personne qui fait le sacrifice. L&apos;intention d&apos;y associer sa famille lui revient : elle se forme dans le cœur.
        </p>
        <p className={guideP}>
          Chez Qurbaniya, vous pouvez commander de 1 à {MAX_QUANTITY_PER_ORDER} moutons, chacun à un nom. Ne prenez pas plus de moutons que nécessaire : en cas de doute, demandez d&apos;abord à votre imam.
        </p>
      </section>

      <BookingCta source="blog_famille" />
    </GuidePage>
  );
}
