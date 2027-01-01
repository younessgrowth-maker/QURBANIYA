"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { whatsappUrl } from "@/lib/constants";
import { localeHref, type Locale } from "@/lib/i18n";
import { makeTranslate, type Messages, type Translate } from "@/lib/translate";
import { UI, type UiStrings } from "@/lib/ui-strings";
import { getUrgencyMessage, type UrgencyMessage } from "@/lib/urgency";

// Langue de la page, fixée une fois par RootShell : l'en-tête, le pied de page
// et les encarts communs s'affichent dans la langue de l'article.
const LocaleContext = createContext<Locale>("fr");
const TranslateContext = createContext<Translate>(makeTranslate());

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  /** Dictionnaire du parcours client (lib/messages). Absent : textes français. */
  messages?: Messages;
  children: ReactNode;
}) {
  const t = useMemo(() => makeTranslate(messages), [messages]);
  return (
    <LocaleContext.Provider value={locale}>
      <TranslateContext.Provider value={t}>
        {/* Respecte « réduire les animations » de l'appareil. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </TranslateContext.Provider>
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useUi(): UiStrings {
  return UI[useContext(LocaleContext)];
}

/** Traduit les textes du parcours client (cf. lib/translate). */
export function useT(): Translate {
  return useContext(TranslateContext);
}

/** Adresse d'une page du parcours dans la langue affichée : `/commander` → `/en/order`. */
export function usePath(): (path: string) => string {
  const locale = useLocale();
  return (path) => localeHref(path, locale);
}

/** Message qui suit la vraie date de l'Aïd (cf. lib/urgency). */
export function useUrgency(notOpenYet = false): UrgencyMessage {
  return getUrgencyMessage(undefined, notOpenYet, useLocale(), useT());
}

/** Lien WhatsApp avec le message d'accueil dans la langue de la page. */
export function useWhatsappUrl(): string {
  return whatsappUrl(useUi().whatsapp.message);
}
