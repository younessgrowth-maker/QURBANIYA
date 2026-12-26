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
import { ARAFAT_LONG, ARAFAT_WEEKDAY, DATE_SOURCES } from "@/lib/aid-dates";
import { AID_DATE_LONG, AID_DATE_WEEKDAY, AID_YEAR, TASHRIQ_DAYS_LABEL } from "@/lib/constants";

// Page permanente : à chaque édition, relire les heures de coucher du soleil
// et la question sur le jour de la semaine.
const guide: GuideMeta = {
  slug: "jour-arafat",
  title: `Jour d'Arafat ${AID_YEAR} : ${ARAFAT_WEEKDAY}, date du jeûne`,
  description: `Le jour d'Arafat ${AID_YEAR} est prévu le ${ARAFAT_LONG}, veille de l'Aïd al-Adha. Qui jeûne, à quelles heures, quelles invocations, et si la date change.`,
  breadcrumb: "Jour d'Arafat",
  publishedIso: "2026-05-24",
  updatedIso: "2026-12-26",
  updatedLabel: "26 décembre 2026",
};
export const metadata = guideMetadata(guide);

const FAQ = [
  {
    q: `Quand jeûner pour Arafat en ${AID_YEAR} ?`,
    a: `Le ${ARAFAT_LONG}, si l'Aïd est confirmé au ${AID_DATE_WEEKDAY}. Arafat est toujours la veille de l'Aïd : si l'Aïd est décalé d'un jour, le jeûne l'est aussi.`,
  },
  {
    q: "Le jeûne d'Arafat est-il obligatoire ?",
    a: "Non. Il est fortement recommandé à ceux qui ne sont pas en pèlerinage. Ne pas le faire n'est pas un péché.",
  },
  {
    q: "Peut-on jeûner Arafat quand il tombe un samedi ?",
    a: "Pour la majorité des savants, oui : on jeûne pour le jour d'Arafat, pas pour le samedi. Certains conseillent d'ajouter la veille. En cas de doute, demandez l'avis de votre imam.",
  },
  {
    q: "Faut-il jeûner aussi les jours précédents ?",
    a: "Ce n'est pas nécessaire. Jeûner les premiers jours de Dhoul Hijja est recommandé, mais vous pouvez jeûner le seul jour d'Arafat.",
  },
  {
    q: "Les pèlerins jeûnent-ils le jour d'Arafat ?",
    a: "Non, le jeûne est recommandé à ceux qui ne sont pas en pèlerinage. Le Prophète ﷺ n'a pas jeûné ce jour-là lors de son pèlerinage.",
  },
];

const Quote = ({ children, source }: { children: React.ReactNode; source: string }) => (
  <blockquote className="border-s-4 border-gold bg-gold/5 rounded-e-xl p-5 mb-4">
    <p className="text-text-primary leading-relaxed">{children}</p>
    <footer className="text-sm text-text-muted mt-2">{source}</footer>
  </blockquote>
);

export default function JourArafatPage() {
  return (
    <GuidePage
      guide={guide}
      h1={
        <>
          Jour d&apos;Arafat {AID_YEAR} : prévu le <span className="text-gold">{ARAFAT_LONG}</span>
        </>
      }
      brief={[
        <><strong className="text-text-primary">Arafat : {ARAFAT_WEEKDAY}</strong>, date à confirmer, veille de l&apos;Aïd al-Adha.</>,
        <><strong className="text-text-primary">Jeûne recommandé</strong> à ceux qui ne sont pas en pèlerinage, de l&apos;aube au coucher du soleil.</>,
        <><strong className="text-text-primary">Pas de jeûne ensuite</strong> : ni le jour de l&apos;Aïd, ni les trois jours suivants.</>,
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={FAQ}
      related={[
        { href: "/blog/date-aid-al-adha", label: `Date de l'Aïd al-Adha ${AID_YEAR} : le calendrier complet` },
        { href: "/blog/tabaski", label: `Tabaski ${AID_YEAR} : la date en France et en Afrique de l'Ouest` },
        { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice en ligne : comment ça marche ?" },
      ]}
    >
      <section>
        <h2 id="date" className={guideH2}>Quelle date suivre pour le jeûne ?</h2>
        <p className={guideP}>
          Le jour d&apos;Arafat est le 9 du mois de Dhoul Hijja. Les pèlerins se rassemblent alors à Arafat, près de La Mecque. Le calendrier saoudien place l&apos;Aïd au {AID_DATE_LONG}, donc Arafat au {ARAFAT_WEEKDAY} (<SourceLink href={DATE_SOURCES.ummAlQura.url}>{DATE_SOURCES.ummAlQura.label}</SourceLink>).
        </p>
        <p className={guideP}>
          La date sera confirmée une dizaine de jours avant, au début du mois. Vérifiez-la auprès de votre mosquée avant de prévoir votre jeûne.
        </p>
      </section>

      <section>
        <h2 id="jeune" className={guideH2}>Le jeûne du jour d&apos;Arafat</h2>
        <Quote source="Rapporté par Muslim (n° 1162), d'après Abou Qatada">
          « Le jeûne du jour d&apos;Arafat, j&apos;espère d&apos;Allah qu&apos;il expie les péchés de l&apos;année passée et ceux de l&apos;année à venir. »
        </Quote>
        <p className={guideP}>
          Il suit les règles de tout jeûne : ni manger, ni boire, ni rapports, de l&apos;aube (Fajr) au coucher du soleil (Maghrib). Voici l&apos;heure du coucher du soleil le 15 mai, calculée à quelques minutes près :
        </p>
        <GuideTable
          head={["Ville", "Coucher du soleil"]}
          rows={[
            ["Paris", "vers 21 h 24"],
            ["Lille", "vers 21 h 27"],
            ["Lyon", "vers 21 h 03"],
            ["Marseille", "vers 20 h 54"],
            ["Strasbourg", "vers 21 h 01"],
            ["Toulouse", "vers 21 h 11"],
          ]}
        />
        <p className={guideP}>
          L&apos;heure de l&apos;aube varie selon la méthode de calcul : suivez les horaires de votre mosquée.
        </p>
      </section>

      <section>
        <h2 id="invocations" className={guideH2}>Que dire et que faire ce jour-là ?</h2>
        <Quote source="Rapporté par Tirmidhi (n° 3585)">
          « La meilleure invocation est celle du jour d&apos;Arafat. » Le hadith cite ensuite cette parole : <em>La ilaha illa Allah, wahdahou la charika lah, lahou-l-moulk wa lahou-l-hamd, wa houwa &apos;ala koulli chay&apos;in qadir.</em>
        </Quote>
        <ul className={guideList}>
          <li>Invoquer Allah pour soi et ses proches, en particulier en fin de journée.</li>
          <li>Demander pardon, lire le Coran, donner une aumône.</li>
          <li>Si vous ne pouvez pas jeûner (maladie, voyage, règles, allaitement), ces actes restent ouverts à tous.</li>
        </ul>
      </section>

      <section>
        <h2 id="apres" className={guideH2}>Après Arafat : l&apos;Aïd et le sacrifice</h2>
        <p className={guideP}>
          Le lendemain, {AID_DATE_WEEKDAY}, c&apos;est l&apos;Aïd al-Adha : la prière, puis le sacrifice. Les trois jours suivants ({TASHRIQ_DAYS_LABEL}) sont les jours de tachriq. On ne jeûne ni le jour de l&apos;Aïd, ni ces trois jours.
        </p>
      </section>

      <BookingCta source="blog_arafat" />
    </GuidePage>
  );
}
