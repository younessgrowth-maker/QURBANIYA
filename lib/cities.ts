// Une ville n'a sa page que si nous avons sa liste d'abattoirs, sourcée. Sans
// elle, la page ne dirait rien de propre à la ville : Google y voit un abus
// (« doorway pages »). Les autres redirigent vers /blog/reserver-mouton-aid.
export type CitySlug = "lyon" | "montpellier" | "nimes" | "saint-etienne";

export type City = {
  slug: CitySlug;
  name: string;
  /** « à Lyon », « en Île-de-France » */
  at: string;
  region: string;
  /** Complément de « la direction de la protection des populations … » */
  department: string;
  /**
   * Abattoirs ouverts pour l'Aïd, uniquement s'ils viennent d'une source datée
   * et vérifiée. À remplacer chaque année ; sans source, ne rien mettre.
   */
  local?: {
    heading: string;
    intro: string;
    sites: string[];
    note?: string;
    source: { label: string; url: string };
  };
};

export const CITIES: Record<CitySlug, City> = {
  lyon: {
    slug: "lyon",
    name: "Lyon",
    at: "à Lyon",
    region: "Auvergne-Rhône-Alpes (69)",
    department: "du Rhône",
    local: {
      heading: "Dans le Rhône, pour l'Aïd 2026",
      intro: "La préfecture annonçait deux abattoirs ouverts pour les moutons :",
      sites: [
        "Saint-Romain-de-Popey : Rhône Ouest - SECAT, sur réservation auprès des éleveurs fournisseurs",
        "Givors : abattoir Delorme, déjà complet à la veille de la fête",
      ],
      source: {
        label: "Préfecture du Rhône, 26 mai 2026",
        url: "https://www.rhone.gouv.fr/Actualites/Dispositions-reglementaires-relatives-a-la-celebration-de-la-fete-de-l-AID-AL-ADHA-2026",
      },
    },
  },
  montpellier: {
    slug: "montpellier",
    name: "Montpellier",
    at: "à Montpellier",
    region: "Occitanie (34)",
    department: "de l'Hérault",
    local: {
      heading: "Dans l'Hérault, pour l'Aïd 2026",
      intro: "Trois abattoirs étaient autorisés :",
      sites: [
        "Montpellier : abattoir temporaire de Grammont",
        "Béziers : abattoir temporaire",
        "Pézenas : abattoir municipal",
      ],
      note: "Du 29 avril au 29 mai 2026, le transport de moutons était interdit, sauf vers un abattoir agréé ou entre élevages déclarés.",
      source: {
        label: "InfOccitanie, d'après la préfecture, 29 avril 2026",
        url: "https://infoccitanie.fr/herault-celebration-de-laid-el-adha-la-prefecture-informe/",
      },
    },
  },
  nimes: {
    slug: "nimes",
    name: "Nîmes",
    at: "à Nîmes",
    region: "Occitanie (30)",
    department: "du Gard",
    local: {
      heading: "Dans le Gard, pour l'Aïd 2026",
      intro: "Deux abattoirs étaient mobilisés :",
      sites: ["Vestric-et-Candiac : abattoir temporaire", "Alès : abattoir de la ville, ouvert pour la fête"],
      source: {
        label: "Objectif Gard, 19 mai 2026",
        url: "https://www.objectifgard.com/actualites/gard-organisation-de-laid-el-kebir-deux-abattoirs-mobilises-164107.php",
      },
    },
  },
  "saint-etienne": {
    slug: "saint-etienne",
    name: "Saint-Étienne",
    at: "à Saint-Étienne",
    region: "Auvergne-Rhône-Alpes (42)",
    department: "de la Loire",
    local: {
      heading: "Dans la Loire, pour l'Aïd 2026",
      intro: "La préfecture citait trois abattoirs pour les moutons :",
      sites: [
        "Saint-Étienne : Association cultuelle des musulmans de Montreynaud (ACMMSE)",
        "Andrézieux-Bouthéon : Abattoir de proximité (APAB)",
        "Charlieu : Abattoir du Pays de Charlieu",
      ],
      note: "Du 4 mai au 8 juin 2026, un particulier n'avait pas le droit de transporter lui-même un mouton vivant dans le département.",
      source: {
        label: "Préfecture de la Loire, mai 2026",
        url: "https://www.loire.gouv.fr/actualites/communiques-2026/fete-musulmane-du-sacrifice-2026-aid-el-kebir-ou-aid-al-adha",
      },
    },
  },
};

export const CITY_SLUGS = Object.keys(CITIES) as CitySlug[];
