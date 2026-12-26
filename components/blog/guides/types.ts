/** Texte court : `**gras**` et `[lien](url)` sont acceptés. */
export type Inline = string;

export type Block =
  | Inline
  | { ul: Inline[] }
  | { table: { head: string[]; rows: Inline[][] } }
  | { quote: Inline; source: string };

/** Contenu d'une page permanente, écrit dans components/blog/guides/<langue>.ts */
export interface Guide {
  /** Clé de l'article dans BLOG_ARTICLES_I18N */
  slug: string;
  title: string;
  description: string;
  breadcrumb: string;
  category: string;
  /** Titre affiché : début, puis partie dorée */
  h1: [string, string];
  brief: Inline[];
  /** "booking" place l'encart de réservation à cet endroit */
  sections: ({ id: string; h2: string; blocks: Block[] } | "booking")[];
  /** Texte simple : repris à l'identique dans les données structurées */
  faq: { q: string; a: string }[];
  publishedIso: string;
  updatedIso: string;
}

/** Accueil traduit d'une langue. */
export interface Landing {
  title: string;
  description: string;
  h1: [string, string];
  intro: Inline;
  points: { title: string; text: Inline }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  blogTitle: string;
  blogDescription: string;
}
