import type { Locale } from "@/lib/i18n";

/** Montant exact : « 140,00 € » en français, « €140.00 » en anglais, « 140.00 € » en arabe. */
export function euroLabel(amount: number, locale: Locale): string {
  if (locale === "fr") {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(amount);
  }
  return locale === "en" ? `€${amount.toFixed(2)}` : `${amount.toFixed(2)} €`;
}

/** Signe moins d'un avoir. En arabe, un caractère invisible le garde devant le montant. */
export function minusSign(locale: Locale): string {
  return locale === "ar" ? "\u200e−" : "−";
}
