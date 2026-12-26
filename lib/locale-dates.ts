import { BOOKING_START_DATE, BOOKING_START_LABEL } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

// Mois écrits à la main, comme dans lib/constants : un composant client doit
// produire exactement le même texte sur le serveur et dans le navigateur.
const MONTHS: Record<Exclude<Locale, "fr">, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
};

/** Date d'ouverture des réservations : « 15 mars 2027 », « 15 de marzo de 2027 »… */
export function bookingStartLabel(locale: Locale): string {
  if (locale === "fr") return BOOKING_START_LABEL;
  // Ouverture à minuit heure de Paris : +12 h donne le bon jour en UTC.
  const d = new Date(BOOKING_START_DATE.getTime() + 12 * 3_600_000);
  return dayLabel(locale, d);
}

/** Date `AAAA-MM-JJ` écrite dans la langue de la page. */
export function isoLabel(locale: Exclude<Locale, "fr">, iso: string): string {
  return dayLabel(locale, new Date(`${iso}T12:00:00Z`));
}

function dayLabel(locale: Exclude<Locale, "fr">, d: Date): string {
  const [day, month, year] = [d.getUTCDate(), MONTHS[locale][d.getUTCMonth()], d.getUTCFullYear()];
  return locale === "es" ? `${day} de ${month} de ${year}` : `${day} ${month} ${year}`;
}
