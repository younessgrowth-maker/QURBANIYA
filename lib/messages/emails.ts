import type { Locale } from "@/lib/i18n";
import { makeTranslate, type Messages, type Translate } from "@/lib/translate";
import { EMAILS_AR } from "./emails-ar";
import { EMAILS_EN } from "./emails-en";

// Textes des emails, côté serveur. Une langue absente d'ici est écrite en français.
const EMAILS: Partial<Record<Locale, Messages>> = { en: EMAILS_EN, ar: EMAILS_AR };

export type EmailKey = Extract<keyof typeof EMAILS_EN, string>;

export function getEmailT(locale: Locale): Translate<EmailKey> {
  return makeTranslate<EmailKey>(EMAILS[locale]);
}
