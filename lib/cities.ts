export type CitySlug =
  | "paris"
  | "lyon"
  | "toulouse"
  | "marseille"
  | "lille"
  | "strasbourg"
  | "bordeaux"
  | "nice"
  | "montpellier"
  | "rennes"
  | "nantes"
  | "grenoble"
  | "nimes"
  | "saint-etienne"
  | "mulhouse"
  | "dijon"
  | "rouen"
  | "ile-de-france";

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
  paris: {
    slug: "paris",
    name: "Paris",
    at: "à Paris",
    region: "Île-de-France (75)",
    department: "de Paris",
  },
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
  toulouse: {
    slug: "toulouse",
    name: "Toulouse",
    at: "à Toulouse",
    region: "Occitanie (31)",
    department: "de la Haute-Garonne",
  },
  marseille: {
    slug: "marseille",
    name: "Marseille",
    at: "à Marseille",
    region: "Provence-Alpes-Côte d'Azur (13)",
    department: "des Bouches-du-Rhône",
  },
  lille: {
    slug: "lille",
    name: "Lille",
    at: "à Lille",
    region: "Hauts-de-France (59)",
    department: "du Nord",
  },
  strasbourg: {
    slug: "strasbourg",
    name: "Strasbourg",
    at: "à Strasbourg",
    region: "Grand Est (67)",
    department: "du Bas-Rhin",
  },
  bordeaux: {
    slug: "bordeaux",
    name: "Bordeaux",
    at: "à Bordeaux",
    region: "Nouvelle-Aquitaine (33)",
    department: "de la Gironde",
  },
  nice: {
    slug: "nice",
    name: "Nice",
    at: "à Nice",
    region: "Provence-Alpes-Côte d'Azur (06)",
    department: "des Alpes-Maritimes",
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
  rennes: {
    slug: "rennes",
    name: "Rennes",
    at: "à Rennes",
    region: "Bretagne (35)",
    department: "d'Ille-et-Vilaine",
  },
  nantes: {
    slug: "nantes",
    name: "Nantes",
    at: "à Nantes",
    region: "Pays de la Loire (44)",
    department: "de la Loire-Atlantique",
  },
  grenoble: {
    slug: "grenoble",
    name: "Grenoble",
    at: "à Grenoble",
    region: "Auvergne-Rhône-Alpes (38)",
    department: "de l'Isère",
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
  mulhouse: {
    slug: "mulhouse",
    name: "Mulhouse",
    at: "à Mulhouse",
    region: "Grand Est (68)",
    department: "du Haut-Rhin",
  },
  dijon: {
    slug: "dijon",
    name: "Dijon",
    at: "à Dijon",
    region: "Bourgogne-Franche-Comté (21)",
    department: "de la Côte-d'Or",
  },
  rouen: {
    slug: "rouen",
    name: "Rouen",
    at: "à Rouen",
    region: "Normandie (76)",
    department: "de la Seine-Maritime",
  },
  "ile-de-france": {
    slug: "ile-de-france",
    name: "Île-de-France",
    at: "en Île-de-France",
    region: "75, 77, 78, 91, 92, 93, 94, 95",
    department: "de votre département",
  },
};

export const CITY_SLUGS = Object.keys(CITIES) as CitySlug[];
