import { ARAFAT_WEEKDAY } from "@/lib/aid-dates";
import { AID_DATE_WEEKDAY, AID_YEAR } from "@/lib/constants";

/** Articles français, dans l'ordre du blog. `updatedIso` alimente aussi le sitemap : le changer avec la page. */
export const FR_ARTICLES = [
  {
    slug: "prix-mouton-aid",
    title: "Prix du mouton en France : vivant, entier, au kilo",
    excerpt:
      "Les prix réellement relevés pour l'Aïd 2026, le cours au kilo, le coût selon le poids et ce qu'il faut vérifier avant de comparer deux offres.",
    updatedIso: "2026-12-26",
    readTime: "5 min",
    category: "Prix",
  },
  {
    slug: "reserver-mouton-aid",
    title: `Réserver son mouton pour l'Aïd ${AID_YEAR} : où, quand et comment`,
    excerpt:
      "Ferme, abattoir, boucherie ou sacrifice délégué : ce qu'il faut demander avant de payer, et quand s'y prendre.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "date-aid-al-adha",
    title: `Date de l'Aïd al-Adha ${AID_YEAR} : prévue le ${AID_DATE_WEEKDAY}`,
    excerpt:
      `Le calendrier complet, les jours du sacrifice, le compte à rebours et ce qui peut encore décaler la date d'un jour.`,
    updatedIso: "2026-12-26",
    readTime: "3 min",
    category: "Dates",
  },
  {
    slug: "date-ramadan",
    title: `Ramadan ${AID_YEAR} : dates de début et de l'Aïd el-Fitr`,
    excerpt:
      "Le calendrier annoncé par le CFCM, la nuit du 27, l'heure du coucher du soleil et les prochaines années.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Dates",
  },
  {
    slug: "tabaski",
    title: `Tabaski ${AID_YEAR} : la date en France et en Afrique de l'Ouest`,
    excerpt:
      `Pourquoi la fête ne tombe pas toujours le même jour en France et au Sénégal, et comment faire son sacrifice depuis la France.`,
    updatedIso: "2026-12-26",
    readTime: "3 min",
    category: "Dates",
  },
  {
    slug: "jour-arafat",
    title: `Jour d'Arafat ${AID_YEAR} : prévu le ${ARAFAT_WEEKDAY}`,
    excerpt:
      `La date du jeûne, les heures de coucher du soleil, les invocations et ce qu'il faut faire si l'Aïd est décalé.`,
    updatedIso: "2026-12-26",
    readTime: "4 min",
    category: "Guide religieux",
  },
  {
    slug: "premiers-jours-dhoul-hijja",
    title: `Les dix premiers jours de Dhoul Hijja ${AID_YEAR}`,
    excerpt:
      "Les dates, le jeûne des neuf premiers jours, le takbir et un hadith répandu mais jugé faible.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "jours-sacrifice-aid",
    title: `Jusqu'à quel jour sacrifier pour l'Aïd ${AID_YEAR} ?`,
    excerpt:
      "Le dernier jour selon les quatre écoles, pourquoi attendre la prière et ce que sont les jours de tachriq.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "priere-aid-al-adha",
    title: `Prière de l'Aïd al-Adha ${AID_YEAR} : heure et déroulement`,
    excerpt:
      "L'heure selon votre ville, le nombre de takbirs, le sermon et ce qu'il faut faire avant de partir.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "sacrifice-aid-en-ligne-comment-ca-marche",
    title: "Sacrifice de l'Aïd en ligne : comment ça marche ?",
    excerpt:
      "Ce qui est compris dans le prix, les étapes jusqu'à la vidéo, et sept questions à poser avant de payer, à nous comme aux autres.",
    updatedIso: "2027-01-01",
    readTime: "5 min",
    category: "Guide pratique",
  },
  {
    slug: "don-association-sacrifice-aid",
    title: "Aïd : don à une association ou sacrifice délégué ?",
    excerpt:
      "Ce qui distingue un don d'un sacrifice, quand un reçu fiscal est possible et les questions à poser avant de payer.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "sacrifice-aid-etranger",
    title: "Faire son sacrifice de l'Aïd à l'étranger : est-ce permis ?",
    excerpt:
      "Ce que disent les quatre écoles, les avis contraires, la date à suivre et la viande donnée en totalité.",
    updatedIso: "2027-01-01",
    readTime: "4 min",
    category: "Guide religieux",
  },
  {
    slug: "un-mouton-par-famille",
    title: "Un mouton suffit-il pour toute la famille ?",
    excerpt:
      "Couple, parents, enfants adultes, frères : combien de moutons prévoir selon l'avis que vous suivez.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "age-mouton-aid",
    title: "Âge du mouton de l'Aïd : 6 mois ou 1 an ?",
    excerpt:
      "L'âge minimum selon les écoles, les défauts qui excluent l'animal et les questions à poser avant de payer.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide pratique",
  },
  {
    slug: "cheveux-ongles-aid",
    title: "Cheveux et ongles avant l'Aïd : que faut-il faire ?",
    excerpt:
      "Qui est concerné, à partir de quelle date, en cas d'oubli et si vous déléguez votre sacrifice.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
  {
    slug: "sacrifice-aid-defunt",
    title: "Sacrifier à l'Aïd pour un défunt ou un proche",
    excerpt:
      "Les trois cas à distinguer, l'avis des écoles et le nom à indiquer lors de la commande.",
    updatedIso: "2027-01-01",
    readTime: "3 min",
    category: "Guide religieux",
  },
];
