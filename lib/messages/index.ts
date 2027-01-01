import type { Locale } from "@/lib/i18n";
import { makeTranslate, type Messages, type Translate } from "@/lib/translate";
import { AR } from "./ar";
import { EN } from "./en";

// Côté serveur seulement : un composant client passe par `useT()`, pour que le
// dictionnaire ne soit envoyé qu'aux pages de sa langue.
const MESSAGES: Partial<Record<Locale, Messages>> = { en: EN, ar: AR };

export function getMessages(locale: Locale): Messages | undefined {
  return MESSAGES[locale];
}

export function getT(locale: Locale): Translate {
  return makeTranslate(MESSAGES[locale]);
}
