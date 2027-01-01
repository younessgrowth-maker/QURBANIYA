import {
  aidDateFr,
  aidDay,
  AID_MONTH_YEAR,
  AID_YEAR,
  BOOKING_START_DATE,
  BOOKING_START_LABEL,
  ORDER_CUTOFF_LABEL,
  type AidDateStyle,
} from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

// Mois écrits à la main, comme dans lib/constants : un composant client doit
// produire exactement le même texte sur le serveur et dans le navigateur.
const MONTHS: Record<Exclude<Locale, "fr">, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
};

const WEEKDAYS: Record<Exclude<Locale, "fr">, string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  tr: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
};

/** `aidDateFr` dans la langue de la page : « Sunday 16 May 2027 » (long), « 16 May » (short)… */
export function aidLabel(locale: Locale, style: AidDateStyle = "full", offsetDays = 0): string {
  if (locale === "fr") return aidDateFr(offsetDays, style);
  const d = aidDay(offsetDays);
  const date = style === "long" || style === "full" ? dayLabel(locale, d) : dayLabel(locale, d, false);
  return style === "long" || style === "weekday" ? `${WEEKDAYS[locale][d.getUTCDay()]} ${date}` : date;
}

/** « Mai 2027 », « May 2027 »… */
export function aidMonthYear(locale: Locale): string {
  return locale === "fr" ? AID_MONTH_YEAR : `${MONTHS[locale][aidDay().getUTCMonth()]} ${AID_YEAR}`;
}

const FR_MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** « juin 2026 », « June 2026 »… */
export function monthYearLabel(locale: Locale, d: Date): string {
  const months = locale === "fr" ? FR_MONTHS : MONTHS[locale];
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Clôture des commandes. L'heure est un texte : voir ORDER_CUTOFF_HOUR_LABEL. */
export function orderCutoffLabel(locale: Locale): string {
  if (locale === "fr") return ORDER_CUTOFF_LABEL;
  if (locale === "ar") return `${aidLabel(locale)}، الساعة 3 صباحًا بتوقيت باريس`;
  return `${aidLabel(locale)}, 3 am (Paris time)`;
}

/** Date d'ouverture des réservations : « 15 mars 2027 », « 15 de marzo de 2027 »… */
export function bookingStartLabel(locale: Locale): string {
  if (locale === "fr") return BOOKING_START_LABEL;
  // Ouverture à minuit heure de Paris : +12 h donne le bon jour en UTC.
  const d = new Date(BOOKING_START_DATE.getTime() + 12 * 3_600_000);
  return dayLabel(locale, d);
}

/** La même date sans l'année : « 15 mars », « 15 March »… */
export function bookingStartShort(locale: Locale): string {
  const d = new Date(BOOKING_START_DATE.getTime() + 12 * 3_600_000);
  if (locale !== "fr") return dayLabel(locale, d, false);
  return `${d.getUTCDate() === 1 ? "1er" : d.getUTCDate()} ${FR_MONTHS[d.getUTCMonth()]}`;
}

/** Date `AAAA-MM-JJ` écrite dans la langue de la page. */
export function isoLabel(locale: Locale, iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (locale !== "fr") return dayLabel(locale, d);
  return `${d.getUTCDate() === 1 ? "1er" : d.getUTCDate()} ${monthYearLabel("fr", d)}`;
}

function dayLabel(locale: Exclude<Locale, "fr">, d: Date, withYear = true): string {
  const [day, month, year] = [d.getUTCDate(), MONTHS[locale][d.getUTCMonth()], d.getUTCFullYear()];
  if (!withYear) return locale === "es" ? `${day} de ${month}` : `${day} ${month}`;
  return locale === "es" ? `${day} de ${month} de ${year}` : `${day} ${month} ${year}`;
}
