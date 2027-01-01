import { PRICE_AMOUNT } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

// Équivalent indicatif du prix dans la monnaie du visiteur. Le prix de référence
// reste en euros (PRICE_AMOUNT) : Stripe fait la conversion au paiement, et le
// client peut toujours choisir de payer en euros.

/**
 * Pays où Stripe propose de payer dans la monnaie locale (vérifié en mode test).
 * Ailleurs (Argentine, Nicaragua, Venezuela…), le paiement se fait en euros.
 */
const COUNTRY_CURRENCY: Record<string, string> = {
  US: "USD", PR: "USD", EC: "USD", SV: "USD", PA: "PAB",
  MX: "MXN", BR: "BRL", CL: "CLP", CO: "COP", PE: "PEN", UY: "UYU", DO: "DOP",
  CR: "CRC", GT: "GTQ", BO: "BOB", PY: "PYG", HN: "HNL",
  GB: "GBP", CA: "CAD", CH: "CHF", LI: "CHF", AU: "AUD", NZ: "NZD",
  SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON",
  TR: "TRY", ZA: "ZAR", IN: "INR", ID: "IDR", MY: "MYR", SG: "SGD",
  MA: "MAD", DZ: "DZD", SA: "SAR", AE: "AED", QA: "QAR",
  SN: "XOF", CI: "XOF", ML: "XOF", BF: "XOF", NE: "XOF", TG: "XOF", BJ: "XOF", GW: "XOF",
};

// Parités fixes officielles.
const PER_DOLLAR: Record<string, number> = { PAB: 1, SAR: 3.75, AED: 3.6725, QAR: 3.64 };
const PER_EURO: Record<string, number> = { XOF: 655.957 };

/** Frais de conversion inclus par Stripe dans son taux (2 à 4 %) : on prend le maximum. */
const CONVERSION_FEE = 0.04;

const ECB_RATES_URL = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";
// Monnaies que la BCE ne publie pas : jeu de données libre (CC0), sans clé.
const OTHER_RATES_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.min.json";

export interface LocalRate {
  currency: string;
  /** Montant en monnaie locale pour 1 €, frais de conversion compris. */
  rate: number;
}

export function currencyForCountry(country: string | null): string | null {
  return (country && COUNTRY_CURRENCY[country.toUpperCase()]) || null;
}

/** Taux du jour de la monnaie, ou null s'il est indisponible. */
export async function getLocalRate(currency: string): Promise<LocalRate | null> {
  const fixed = PER_EURO[currency];
  const perDollar = PER_DOLLAR[currency];
  const base = fixed ?? (await dailyRate(perDollar ? "USD" : currency));
  if (!base) return null;
  return { currency, rate: base * (perDollar ?? 1) * (1 + CONVERSION_FEE) };
}

async function dailyRate(currency: string): Promise<number | null> {
  const ecb = await download(ECB_RATES_URL);
  const official = Number(ecb?.match(new RegExp(`currency='${currency}' rate='([\\d.]+)'`))?.[1]);
  if (official > 0) return official;
  const other = await download(OTHER_RATES_URL);
  const rate = Number(other?.match(new RegExp(`"${currency.toLowerCase()}":([\\d.]+)`))?.[1]);
  return rate > 0 ? rate : null;
}

async function download(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 12 * 60 * 60 },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** « 121 £GB », « £121 » : arrondi, puisque le montant est indicatif. */
export function localAmountLabel(euros: number, { currency, rate }: LocalRate, locale: Locale): string {
  const amount = euros * rate;
  const step = amount >= 1000 ? 10 : 1;
  return new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount / step) * step);
}

/** Prix d'un mouton dans une monnaie (pages pays en français), ou null sans taux du jour. */
export async function priceInCurrency(currency: string): Promise<string | null> {
  const rate = await getLocalRate(currency);
  return rate && localAmountLabel(PRICE_AMOUNT, rate, "fr");
}
