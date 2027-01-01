import { Fragment, type ReactNode } from "react";
import type { EN } from "@/lib/messages/en";

// Traduction du parcours client (accueil, commande, suivi).
// La clé est le texte français lui-même : `t("Commander")`. Sans dictionnaire,
// le texte français s'affiche tel quel, donc les pages françaises ne chargent
// rien de plus. Une clé absente du dictionnaire est une erreur de compilation.
//
// Ajouter une langue : un fichier lib/messages/<langue>.ts avec les mêmes clés.

export type MessageKey = Extract<keyof typeof EN, string>;
export type Messages = Record<string, string>;
export type Vars = Record<string, string | number>;

function fill(text: string, vars?: Vars): string {
  return vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : text;
}

export interface Translate<K extends string = MessageKey> {
  (text: K, vars?: Vars): string;
  /** Texte avec balises : `t.rich("Un <b>mot</b>", { b: (c) => <strong>{c}</strong> })`. */
  rich: (text: K, tags: Record<string, (chunk: string) => ReactNode>, vars?: Vars) => ReactNode;
  /** Texte reçu d'ailleurs (validation) : traduit s'il est connu, sinon inchangé. */
  loose: (text: string | undefined) => string | undefined;
}

export function makeTranslate<K extends string = MessageKey>(messages?: Messages): Translate<K> {
  const t = ((text: K, vars?: Vars) => fill(messages?.[text] ?? text, vars)) as Translate<K>;
  t.rich = (text, tags, vars) =>
    t(text, vars)
      .split(/(<\w+>.*?<\/\w+>)/)
      .map((part, i) => {
        const m = part.match(/^<(\w+)>(.*)<\/\w+>$/);
        return m && tags[m[1]] ? <Fragment key={i}>{tags[m[1]](m[2])}</Fragment> : part;
      });
  t.loose = (text) => (text === undefined ? undefined : (messages?.[text] ?? text));
  return t;
}
