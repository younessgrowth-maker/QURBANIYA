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
import { AID_ALT_WEEKDAY, ARAFAT_WEEKDAY, DATE_SOURCES } from "@/lib/aid-dates";
import { AID_DATE_LONG, AID_DATE_WEEKDAY, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

// Page permanente : à chaque édition, relire le tableau par pays.
const guide: GuideMeta = {
  slug: "tabaski",
  title: `Tabaski ${AID_YEAR} : ${AID_DATE_WEEKDAY}, date à confirmer`,
  description: `La Tabaski ${AID_YEAR} est prévue le ${AID_DATE_LONG}. Pourquoi elle peut différer entre la France et le Sénégal, et comment sacrifier depuis la France.`,
  breadcrumb: "Tabaski",
  publishedIso: "2026-05-11",
  updatedIso: "2026-12-26",
  updatedLabel: "26 décembre 2026",
};
export const metadata = guideMetadata(guide);

const FAQ = [
  {
    q: `Quelle est la date de la Tabaski ${AID_YEAR} ?`,
    a: `Elle est prévue le ${AID_DATE_LONG}, à confirmer selon l'observation de la lune. Le ${AID_ALT_WEEKDAY} reste possible, et la date peut varier d'un pays à l'autre.`,
  },
  {
    q: "La Tabaski et l'Aïd al-Adha, est-ce la même fête ?",
    a: "Oui. Tabaski est le nom courant en Afrique de l'Ouest, par exemple au Sénégal, au Mali, en Côte d'Ivoire et en Guinée. On dit aussi Aïd el-Kébir ou fête du mouton.",
  },
  {
    q: "La Tabaski a-t-elle lieu le même jour en France et au Sénégal ?",
    a: "Pas toujours. En 2026, elle était fixée au 27 mai en France. Au Sénégal, la commission nationale a retenu le 28 mai, tandis que la Coordination des musulmans a retenu le 27.",
  },
  {
    q: "Avec Qurbaniya, le sacrifice est-il fait au Sénégal ou au Mali ?",
    a: "Non. Nos sacrifices ont lieu à Madagascar, et la viande y est distribuée à des familles dans le besoin.",
  },
  {
    q: "Peut-on faire faire son sacrifice par quelqu'un d'autre ?",
    a: "Oui, la délégation est admise par les quatre écoles juridiques sunnites. Les avis divergent en revanche sur le sacrifice accompli dans un autre pays que le sien : en cas de doute, demandez l'avis de votre imam.",
  },
];

export default function TabaskiPage() {
  return (
    <GuidePage
      guide={guide}
      h1={
        <>
          Tabaski {AID_YEAR} : prévue le <span className="text-gold">{AID_DATE_LONG}</span>
        </>
      }
      brief={[
        <><strong className="text-text-primary">Tabaski : {AID_DATE_WEEKDAY}</strong>, date à confirmer. Le {AID_ALT_WEEKDAY} reste possible.</>,
        <><strong className="text-text-primary">Jour d&apos;Arafat : {ARAFAT_WEEKDAY}</strong>, la veille.</>,
        <>La date peut différer d&apos;un jour entre la France et votre pays d&apos;origine.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR} : le calendrier complet` },
        { href: "/blog/jour-arafat", label: `Jour d'Arafat ${AID_YEAR} : date et jeûne` },
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
        { href: "/impact", label: "Où va la viande de votre sacrifice" },
      ]}
    >
      <section>
        <h2 id="pays" className={guideH2}>Pourquoi la date change-t-elle selon les pays ?</h2>
        <p className={guideP}>
          La Tabaski a lieu le 10 du mois lunaire de Dhoul Hijja. Certains pays suivent l&apos;annonce de l&apos;Arabie saoudite, d&apos;autres attendent de voir le croissant chez eux. D&apos;où un écart possible d&apos;un jour, comme en 2026 :
        </p>
        <GuideTable
          head={["Pays", "Tabaski 2026"]}
          rows={[
            ["France", <>27 mai (<SourceLink href={DATE_SOURCES.gmp2026.url}>Grande Mosquée de Paris</SourceLink>)</>],
            ["Côte d'Ivoire", <>27 mai (<SourceLink href={DATE_SOURCES.coteIvoire.url}>{DATE_SOURCES.coteIvoire.label}</SourceLink>)</>],
            [
              "Sénégal",
              <>28 mai pour la commission nationale (<SourceLink href={DATE_SOURCES.senegal28.url}>{DATE_SOURCES.senegal28.label}</SourceLink>), 27 mai pour la Coordination des musulmans (<SourceLink href={DATE_SOURCES.senegal27.url}>{DATE_SOURCES.senegal27.label}</SourceLink>)</>,
            ],
          ]}
        />
        <p className={guideP}>
          Pour {AID_YEAR}, le {AID_DATE_WEEKDAY} vient du calendrier saoudien, calculé à l&apos;avance (<SourceLink href={DATE_SOURCES.ummAlQura.url}>{DATE_SOURCES.ummAlQura.label}</SourceLink>). Chaque pays confirmera sa date une dizaine de jours avant la fête.
        </p>
      </section>

      <section>
        <h2 id="france" className={guideH2}>Faire la Tabaski depuis la France</h2>
        <p className={guideP}>Si vous ne rentrez pas au pays, trois solutions existent :</p>
        <ul className={guideList}>
          <li><strong className="text-text-primary">Envoyer de l&apos;argent à un proche</strong>, qui achète le mouton et sacrifie en votre nom. Votre famille profite de la viande.</li>
          <li><strong className="text-text-primary">Passer par un abattoir agréé en France.</strong> Vous gardez la viande. Sacrifier chez soi est interdit.</li>
          <li><strong className="text-text-primary">Déléguer à un service.</strong> Avec Qurbaniya, le sacrifice est fait en votre nom à Madagascar et la viande y est distribuée. Vous recevez une vidéo nominative, pour {PRICE_AMOUNT} €.</li>
        </ul>
        <p className={guideP}>
          Si vous faites sacrifier dans un autre pays, le sacrifice doit avoir lieu pendant les jours de la fête, après la prière de l&apos;Aïd. Demandez quelle date y est suivie.
        </p>
      </section>

      <BookingCta source="blog_tabaski" />
    </GuidePage>
  );
}
