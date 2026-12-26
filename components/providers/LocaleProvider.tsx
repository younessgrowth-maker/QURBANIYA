"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { UI, type UiStrings } from "@/lib/ui-strings";

// Langue de la page, fixée une fois par RootShell : l'en-tête, le pied de page
// et les encarts communs s'affichent dans la langue de l'article.
const LocaleContext = createContext<Locale>("fr");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useUi(): UiStrings {
  return UI[useContext(LocaleContext)];
}
