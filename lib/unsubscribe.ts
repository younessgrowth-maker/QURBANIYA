// ─── Helpers désinscription email ───────────────────────────────────
// HMAC token = signature de l'email + secret côté serveur. Sans ce
// secret, un attaquant ne peut pas générer de token valide pour
// désinscrire arbitrairement quelqu'un d'autre.
//
// Le secret vit dans UNSUBSCRIBE_SECRET (env var Vercel). Fallback toléré
// sur RESEND_API_KEY (toujours présent en prod pour envoyer les emails) afin
// de ne pas invalider les tokens existants. PAS de fallback en dur : un
// littéral committé serait public → n'importe qui pourrait forger un token
// et désinscrire arbitrairement un email. Si aucun secret n'est défini, on
// échoue fermé (lève) plutôt que d'utiliser un secret connu de tous.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { Locale } from "@/lib/i18n";

function getSecret(): string {
  const secret = process.env.UNSUBSCRIBE_SECRET ?? process.env.RESEND_API_KEY;
  if (!secret) {
    throw new Error(
      "UNSUBSCRIBE_SECRET (ou RESEND_API_KEY) manquant — impossible de signer/vérifier les tokens de désinscription."
    );
  }
  return secret;
}

/** Signe un email avec HMAC SHA-256 tronqué à 16 hex chars. */
export function signEmail(email: string): string {
  const h = createHmac("sha256", getSecret());
  h.update(email.toLowerCase().trim());
  return h.digest("hex").slice(0, 16);
}

function signWith(secret: string, email: string): string {
  const h = createHmac("sha256", secret);
  h.update(email.toLowerCase().trim());
  return h.digest("hex").slice(0, 16);
}

/**
 * Vérifie qu'un token HMAC correspond à l'email. Accepte le secret dédié
 * ET l'ancien secret de repli (RESEND_API_KEY) : on peut ainsi définir
 * UNSUBSCRIBE_SECRET sans casser les liens des emails déjà envoyés.
 */
export function verifyEmailToken(email: string, token: string): boolean {
  if (!email || !token) return false;
  const secrets = [process.env.UNSUBSCRIBE_SECRET, process.env.RESEND_API_KEY].filter(
    (s): s is string => !!s
  );
  if (secrets.length === 0) return false;
  return secrets.some((secret) => {
    const expected = signWith(secret, email);
    if (expected.length !== token.length) return false;
    try {
      return timingSafeEqual(Buffer.from(expected), Buffer.from(token));
    } catch {
      return false;
    }
  });
}

/** URL d'unsubscribe (one-click POST + visite navigateur). */
export function unsubscribeUrl(email: string, locale: Locale = "fr"): string {
  const token = signEmail(email);
  const lang = locale === "fr" ? "" : `&l=${locale}`;
  return `https://qurbaniya.fr/api/unsubscribe?email=${encodeURIComponent(email)}&t=${token}${lang}`;
}

/** Headers RFC 2369 + RFC 8058 (one-click). À mettre dans chaque email. */
export function unsubscribeHeaders(email: string): Record<string, string> {
  const url = unsubscribeUrl(email);
  return {
    "List-Unsubscribe": `<mailto:unsubscribe@qurbaniya.fr?subject=unsubscribe>, <${url}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}
