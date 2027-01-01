import { createHmac, timingSafeEqual } from "node:crypto";
import { localeUrl, type Locale } from "@/lib/i18n";

// Lien personnel vers la page « Ma vidéo », pour le bouton du message WhatsApp :
// le client voit ses vidéos sans ressaisir son email et sa référence.
// Code = commande.expiration.signature. Illisible et infalsifiable sans le
// secret du serveur ; valable 90 jours, comme les liens des emails.

const TTL_SECONDS = 90 * 24 * 60 * 60;

function sign(payload: string): string {
  const secret = process.env.UNSUBSCRIBE_SECRET ?? process.env.RESEND_API_KEY;
  if (!secret) throw new Error("UNSUBSCRIBE_SECRET manquant : impossible de signer un lien vidéo.");
  // Préfixe : une signature de désinscription ne peut pas servir ici.
  return createHmac("sha256", secret).update(`video:${payload}`).digest("base64url").slice(0, 32);
}

export function videoCode(orderId: string, now: number = Date.now()): string {
  const payload = `${orderId}.${Math.floor(now / 1000) + TTL_SECONDS}`;
  return `${payload}.${sign(payload)}`;
}

/** Identifiant de la commande si le code est valide et non expiré, sinon null. */
export function readVideoCode(code: string, now: number = Date.now()): string | null {
  const match = /^([0-9a-f-]{36})\.(\d{10})\.([\w-]{32})$/.exec(code);
  if (!match) return null;
  const [, orderId, expires, signature] = match;
  if (Number(expires) * 1000 < now) return null;
  const expected = sign(`${orderId}.${expires}`);
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature)) ? orderId : null;
}

export function videoPageUrl(orderId: string, locale: Locale): string {
  return `${localeUrl("/ma-video", locale)}?v=${videoCode(orderId)}`;
}
