import Link from "next/link";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import GuidePage, {
  GuideTable,
  SourceLink,
  guideH2,
  guideMetadata,
  guideP,
  type GuideMeta,
} from "@/components/blog/GuidePage";
import { AID_ALT_WEEKDAY, ARAFAT_WEEKDAY, DATE_SOURCES } from "@/lib/aid-dates";
import {
  AID_DATE_LONG,
  AID_DATE_WEEKDAY,
  AID_HIJRI_YEAR,
  AID_YEAR,
  SACRIFICE_RANGE_LABEL,
  aidDateFr,
  daysUntilAidParis,
} from "@/lib/constants";

// Page permanente : l'adresse ne porte pas d'année. Les dates suivent
// lib/constants ; relire les textes propres à l'édition à chaque saison.
const guide: GuideMeta = {
  slug: "date-aid-al-adha",
  title: `Date de l'Aïd al-Adha ${AID_YEAR} : ${AID_DATE_WEEKDAY}`,
  description: `L'Aïd al-Adha ${AID_YEAR} (Aïd el-Kébir) est prévu le ${AID_DATE_LONG} en France, à confirmer début mai. Jour d'Arafat, jours du sacrifice et compte à rebours.`,
  breadcrumb: "Date de l'Aïd al-Adha",
  publishedIso: "2026-03-15",
  updatedIso: "2026-12-26",
  updatedLabel: "26 décembre 2026",
};
export const metadata = guideMetadata(guide);

export default function DateAidPage() {
  const days = daysUntilAidParis();
  const countdown =
    days > 1 ? `Il reste ${days} jours` : days === 1 ? "L'Aïd est demain" : days === 0 ? "L'Aïd est aujourd'hui" : null;
  const faq = [
    {
      q: `Quand est l'Aïd al-Adha ${AID_YEAR} en France ?`,
      a: `Il est prévu le ${AID_DATE_LONG}, selon le calendrier saoudien. S'il fallait attendre un jour de plus pour voir le croissant, ce serait le ${AID_ALT_WEEKDAY}. La date est confirmée une dizaine de jours avant la fête.`,
    },
    {
      q: "L'Aïd el-Kébir et l'Aïd al-Adha, est-ce la même fête ?",
      a: "Oui. Aïd al-Adha, la fête du sacrifice, est le nom arabe. Aïd el-Kébir, la grande fête, est courant au Maghreb et en France. En Afrique de l'Ouest, on dit Tabaski.",
    },
    {
      q: "Pourquoi la date change-t-elle chaque année ?",
      a: "L'Aïd a lieu le 10 du mois de Dhoul Hijja. Le calendrier musulman suit la lune et compte 10 à 12 jours de moins que l'année civile : la fête avance donc d'autant chaque année.",
    },
    {
      q: `L'Aïd al-Adha ${AID_YEAR} tombe-t-il un jour férié ?`,
      a: "L'Aïd n'est pas un jour férié en France. En 2027, il est prévu le dimanche de la Pentecôte, et le lendemain, lundi 17 mai, est férié.",
    },
    {
      q: "Jusqu'à quand peut-on sacrifier ?",
      a: "Après la prière de l'Aïd, et pendant les jours qui suivent. Les écoles hanafite, malikite et hanbalite s'arrêtent au 12 Dhoul Hijja, l'école chaféite au 13.",
    },
  ];
  return (
    <GuidePage
      guide={guide}
      h1={
        <>
          Aïd al-Adha {AID_YEAR} : prévu le <span className="text-gold">{AID_DATE_LONG}</span>
        </>
      }
      brief={[
        <><strong className="text-text-primary">Aïd al-Adha (Aïd el-Kébir) : {AID_DATE_WEEKDAY}</strong>, date à confirmer. Le {AID_ALT_WEEKDAY} reste possible.</>,
        <><strong className="text-text-primary">Jour d&apos;Arafat : {ARAFAT_WEEKDAY}</strong>, la veille.</>,
        ...(countdown ? [<strong key="d" className="text-text-primary">{countdown}{days > 1 ? ` avant l'Aïd ${AID_YEAR}.` : "."}</strong>] : []),
      ]}
      action={<BookingLink className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter" />}
      faq={faq}
      related={[
        { href: "/blog/jour-arafat", label: `Jour d'Arafat ${AID_YEAR} : date et jeûne` },
        { href: "/blog/premiers-jours-dhoul-hijja", label: `Les dix premiers jours de Dhoul Hijja ${AID_YEAR}` },
        { href: "/blog/date-ramadan", label: `Ramadan ${AID_YEAR} : dates de début et de l'Aïd el-Fitr` },
        { href: "/blog/tabaski", label: `Tabaski ${AID_YEAR} : la date en France et en Afrique de l'Ouest` },
        { href: "/blog/prix-mouton-aid", label: `Prix du mouton de l'Aïd ${AID_YEAR} en France` },
        { href: "/blog/sacrifice-aid-en-ligne-comment-ca-marche", label: "Sacrifice en ligne : comment ça marche ?" },
      ]}
    >
      <section>
        <h2 id="calendrier" className={guideH2}>Le calendrier de l&apos;Aïd {AID_YEAR}</h2>
        <GuideTable
          head={["Date prévue", `Jour (année ${AID_HIJRI_YEAR})`]}
          rows={[
            [aidDateFr(-9, "weekday"), "1er Dhoul Hijja, début du mois"],
            [ARAFAT_WEEKDAY, "9 Dhoul Hijja, jour d'Arafat"],
            [AID_DATE_WEEKDAY, "10 Dhoul Hijja, Aïd al-Adha : prière puis sacrifice"],
            [aidDateFr(1, "weekday"), "11 Dhoul Hijja, 1er jour de tachriq"],
            [aidDateFr(2, "weekday"), "12 Dhoul Hijja, 2e jour de tachriq"],
            [aidDateFr(3, "weekday"), "13 Dhoul Hijja, 3e jour de tachriq"],
          ]}
        />
        <p className={guideP}>
          Le sacrifice est possible {SACRIFICE_RANGE_LABEL} selon l&apos;école chaféite. Les écoles hanafite, malikite et hanbalite s&apos;arrêtent un jour plus tôt, au 12 Dhoul Hijja. Voir <Link href="/blog/jours-sacrifice-aid" className="text-gold underline underline-offset-2">le détail selon les écoles</Link>.
        </p>
      </section>

      <section>
        <h2 id="confirmation" className={guideH2}>La date est-elle confirmée ?</h2>
        <p className={guideP}>
          Pas encore. Le {AID_DATE_LONG} vient du calendrier officiel saoudien, calculé à l&apos;avance (<SourceLink href={DATE_SOURCES.ummAlQura.url}>{DATE_SOURCES.ummAlQura.label}</SourceLink>). La date définitive dépend du début du mois de Dhoul Hijja, annoncé une dizaine de jours avant la fête. Si le mois commence un jour plus tard, l&apos;Aïd passe au {AID_ALT_WEEKDAY}.
        </p>
        <p className={guideP}>
          En France, le Conseil français du culte musulman s&apos;est jusqu&apos;ici aligné sur l&apos;annonce de l&apos;Arabie saoudite pour cette fête (<SourceLink href={DATE_SOURCES.cfcm.url}>{DATE_SOURCES.cfcm.label}</SourceLink>). En 2026, la Grande Mosquée de Paris a annoncé la date le 18 mai pour le 27 mai (<SourceLink href={DATE_SOURCES.gmp2026.url}>{DATE_SOURCES.gmp2026.label}</SourceLink>).
        </p>
      </section>

      <BookingCta source="blog_date" />

      <section>
        <h2 id="priere" className={guideH2}>À quelle heure est la prière de l&apos;Aïd ?</h2>
        <p className={guideP}>
          Elle a lieu le matin, après le lever du soleil et avant midi. L&apos;horaire dépend de chaque mosquée, et certaines organisent plusieurs prières. Demandez-le à la vôtre dans les jours qui précèdent. Le sacrifice se fait après la prière, jamais avant. Voir <Link href="/blog/priere-aid-al-adha" className="text-gold underline underline-offset-2">le déroulement de la prière</Link>.
        </p>
      </section>

      <section>
        <h2 id="prochaines" className={guideH2}>Les prochaines dates de l&apos;Aïd al-Adha</h2>
        <GuideTable
          head={["Année", "Date"]}
          rows={[
            ["2026", "mercredi 27 mai (célébré)"],
            ["2027", "dimanche 16 mai (prévu)"],
            ["2028", "vendredi 5 mai (prévu)"],
            ["2029", "mardi 24 avril (prévu)"],
            ["2030", "samedi 13 avril (prévu)"],
          ]}
        />
        <p className={guideP}>
          Dates prévues d&apos;après le <SourceLink href={DATE_SOURCES.ummAlQura.url}>calendrier Umm al-Qura</SourceLink>, à un jour près.
        </p>
      </section>
    </GuidePage>
  );
}
