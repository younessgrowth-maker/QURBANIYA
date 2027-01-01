import type { Locale } from "@/lib/i18n";

/** Montant exact : « 140,00 € » en français, « €140.00 » ailleurs. */
export function euroLabel(amount: number, locale: Locale): string {
  return locale === "fr"
    ? new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(amount)
    : `€${amount.toFixed(2)}`;
}
