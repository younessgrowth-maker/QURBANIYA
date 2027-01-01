import type { GuideImage } from "@/components/blog/GuidePage";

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
  /** Articles liés en bas de page (clés de BLOG_ARTICLES_I18N) ; par défaut, tous les autres */
  related?: string[];
  image?: GuideImage;
  publishedIso: string;
  updatedIso: string;
}

/** Accueil traduit d'une langue. */
/** Ce que toute langue fournit : métadonnées de l'accueil et index du blog. */
export interface LandingMeta {
  title: string;
  description: string;
  blogTitle: string;
  blogDescription: string;
}

/** Accueil court, pour les langues dont le parcours n'est pas traduit en entier. */
export interface Landing extends LandingMeta {
  h1: [string, string];
  intro: Inline;
  points: { title: string; text: Inline }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
}
