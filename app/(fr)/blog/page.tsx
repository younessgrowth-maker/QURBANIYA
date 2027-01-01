import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import BookingCta from "@/components/blog/BookingCta";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ARAFAT_WEEKDAY } from "@/lib/aid-dates";
import { AID_DATE_WEEKDAY, AID_YEAR } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog — Guides et conseils sur le sacrifice de l'Aïd",
  description:
    "Guides complets sur le sacrifice de l'Aïd al-Adha : dates, prix, règles islamiques, conseils pratiques. Tout savoir avant de commander.",
  alternates: {
    canonical: "https://qurbaniya.fr/blog",
    languages: {
      "fr-FR": "https://qurbaniya.fr/blog",
      en: "https://qurbaniya.fr/en/blog",
      ar: "https://qurbaniya.fr/ar/blog",
      tr: "https://qurbaniya.fr/tr/blog",
      es: "https://qurbaniya.fr/es/blog",
      "x-default": "https://qurbaniya.fr/blog",
    },
  },
  openGraph: {
    title: "Blog Qurbaniya — Guides sur le sacrifice de l'Aïd",
    description: "Guides complets sur le sacrifice de l'Aïd al-Adha : dates, prix, règles, conseils.",
    url: "https://qurbaniya.fr/blog",
  },
};

const articles = [
  {
    slug: "prix-mouton-aid",
    title: "Prix du mouton en France : vivant, entier, au kilo",
    excerpt:
      "Les prix réellement relevés pour l'Aïd 2026, le cours au kilo, le coût selon le poids et ce qu'il faut vérifier avant de comparer deux offres.",
    date: "Mis à jour le 26 décembre 2026",
    readTime: "5 min",
    category: "Prix",
  },
  {
    slug: "reserver-mouton-aid",
    title: `Réserver son mouton pour l'Aïd ${AID_YEAR} : où, quand et comment`,
    excerpt:
      "Ferme, abattoir, boucherie ou sacrifice délégué : ce qu'il faut demander avant de payer, et quand s'y prendre.",
    date: "Mis à jour le 1er janvier 2027",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "date-aid-al-adha",
    title: `Date de l'Aïd al-Adha ${AID_YEAR} : prévue le ${AID_DATE_WEEKDAY}`,
    excerpt:
      `Le calendrier complet, les jours du sacrifice, le compte à rebours et ce qui peut encore décaler la date d'un jour.`,
    date: "Mis à jour le 26 décembre 2026",
    readTime: "3 min",
    category: "Dates",
  },
  {
    slug: "tabaski",
    title: `Tabaski ${AID_YEAR} : la date en France et en Afrique de l'Ouest`,
    excerpt:
      `Pourquoi la fête ne tombe pas toujours le même jour en France et au Sénégal, et comment faire son sacrifice depuis la France.`,
    date: "Mis à jour le 26 décembre 2026",
    readTime: "3 min",
    category: "Dates",
  },
  {
    slug: "jour-arafat",
    title: `Jour d'Arafat ${AID_YEAR} : prévu le ${ARAFAT_WEEKDAY}`,
    excerpt:
      `La date du jeûne, les heures de coucher du soleil, les invocations et ce qu'il faut faire si l'Aïd est décalé.`,
    date: "Mis à jour le 26 décembre 2026",
    readTime: "4 min",
    category: "Guide religieux",
  },
  {
    slug: "sacrifice-aid-en-ligne-comment-ca-marche",
    title: "Sacrifice de l'Aïd en ligne : comment ça marche ?",
    excerpt:
      "Les quatre étapes, la vidéo nominative, l'annulation et ce qu'en disent les savants, y compris sur le sacrifice à l'étranger.",
    date: "Mis à jour le 26 décembre 2026",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "sacrifice-aid-etranger",
    title: "Faire son sacrifice de l'Aïd à l'étranger : est-ce permis ?",
    excerpt:
      "Ce que disent les quatre écoles, les avis contraires, la date à suivre et la viande donnée en totalité.",
    date: "1er janvier 2027",
    readTime: "4 min",
    category: "Guide religieux",
  },
  {
    slug: "un-mouton-par-famille",
    title: "Un mouton suffit-il pour toute la famille ?",
    excerpt:
      "Couple, parents, enfants adultes, frères : combien de moutons prévoir selon l'avis que vous suivez.",
    date: "1er janvier 2027",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "age-mouton-aid",
    title: "Âge du mouton de l'Aïd : 6 mois ou 1 an ?",
    excerpt:
      "L'âge minimum selon les écoles, les défauts qui excluent l'animal et les questions à poser avant de payer.",
    date: "1er janvier 2027",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "cheveux-ongles-aid",
    title: "Cheveux et ongles avant l'Aïd : que faut-il faire ?",
    excerpt:
      "Qui est concerné, à partir de quelle date, en cas d'oubli et si vous déléguez votre sacrifice.",
    date: "1er janvier 2027",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "sacrifice-aid-defunt",
    title: "Sacrifier à l'Aïd pour un défunt ou un proche",
    excerpt:
      "Les trois cas à distinguer, l'avis des écoles et le nom à indiquer lors de la commande.",
    date: "1er janvier 2027",
    readTime: "3 min",
    category: "Guide religieux",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <BreadcrumbJsonLd items={[
        { name: "Accueil", url: "https://qurbaniya.fr" },
        { name: "Blog", url: "https://qurbaniya.fr/blog" },
      ]} />
      {/* Page header */}
      <div className="text-center mb-12">
        <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block font-inter">
          Blog
        </span>
        <h1 className="text-3xl md:text-4xl font-black uppercase mb-4">
          GUIDES & <span className="text-gold">CONSEILS</span>
        </h1>
        <p className="text-text-muted max-w-xl mx-auto">
          Tout ce que vous devez savoir sur le sacrifice de l&apos;Aïd al-Adha, les règles islamiques, et comment bien préparer votre commande.
        </p>
      </div>

      {/* Articles grid */}
      <div className="space-y-6">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group block bg-white rounded-xl border border-gray-100 p-6 md:p-8 hover:border-gold/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full font-inter">
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-text-muted-light font-inter">
                <Calendar size={12} />
                {article.date}
              </span>
              <span className="flex items-center gap-1 text-xs text-text-muted-light font-inter">
                <Clock size={12} />
                {article.readTime}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-gold transition-colors mb-3">
              {article.title}
            </h2>

            <p className="text-text-muted leading-relaxed mb-4">
              {article.excerpt}
            </p>

            <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-sm font-inter group-hover:gap-2.5 transition-all">
              Lire l&apos;article
              <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>

      <BookingCta source="blog" />
    </div>
  );
}
