import { createHmac, timingSafeEqual } from "node:crypto";
import type { Locale } from "@/lib/i18n";
import { videoCode } from "@/lib/video-link";

// WhatsApp par l'API officielle de Meta (Cloud API). Meta n'accepte, pour un
// premier message, qu'un modèle qu'il a validé. Modèle à créer dans WhatsApp
// Manager, catégorie « Utilitaire », dans les langues fr, en et ar :
//   nom     : WHATSAPP_VIDEO_TEMPLATE (par défaut « video_prete »)
//   corps   : 2 variables, {{1}} prénom et {{2}} référence de commande
//   bouton  : lien dynamique, adresse de la page « Ma vidéo » + ?v={{1}}
// Textes proposés : docs/whatsapp-meta.md.

const DEFAULT_API_VERSION = "v25.0";

export function isCloudApiConfigured(): boolean {
  return !!process.env.WHATSAPP_TOKEN && !!process.env.WHATSAPP_PHONE_NUMBER_ID;
}

/** Envoie le modèle « vidéo prête ». Renvoie l'identifiant du message, lève en cas d'échec. */
export async function sendVideoTemplate(params: {
  to: string; // numéro normalisé, sans + ni espaces
  prenom: string;
  reference: string;
  orderId: string;
  locale: Locale;
}): Promise<string> {
  const version = process.env.WHATSAPP_API_VERSION || DEFAULT_API_VERSION;
  const base = process.env.WHATSAPP_API_BASE || "https://graph.facebook.com";
  const text = (value: string) => ({ type: "text", text: value });
  const res = await fetch(`${base}/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: params.to,
      type: "template",
      template: {
        name: process.env.WHATSAPP_VIDEO_TEMPLATE || "video_prete",
        language: { code: params.locale },
        components: [
          { type: "body", parameters: [text(params.prenom), text(params.reference)] },
          { type: "button", sub_type: "url", index: "0", parameters: [text(videoCode(params.orderId))] },
        ],
      },
    }),
  });
  const data = (await res.json().catch(() => null)) as {
    messages?: { id: string }[];
    error?: { code?: number; message?: string };
  } | null;
  const id = data?.messages?.[0]?.id;
  if (!res.ok || !id) {
    throw new Error(`WhatsApp ${data?.error?.code ?? res.status} : ${(data?.error?.message ?? "réponse inattendue").slice(0, 200)}`);
  }
  return id;
}

/** Signature X-Hub-Signature-256, calculée par Meta sur le corps brut. */
export function isValidMetaSignature(rawBody: string, header: string | null): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !header) return false;
  const expected = Buffer.from(`sha256=${createHmac("sha256", secret).update(rawBody).digest("hex")}`);
  const received = Buffer.from(header);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
