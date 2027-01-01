import { AID_DATE_LONG } from "@/lib/constants";
import { aidLabel } from "@/lib/locale-dates";
// ─── Helpers WhatsApp via Whapi.cloud ────────────────────────────────
// Whapi expose une API REST simple : POST /messages/text avec un token
// Bearer. Le compte WhatsApp utilisé est celui connecté côté Whapi via
// scan QR. Les messages partent du numéro réel de l'utilisateur Whapi
// (en l'occurrence le numéro pro Qurbaniya).
//
// Free trial : suffisant pour le broadcast one-shot des 39 clients. Si
// besoin de monter, il faudra passer en plan payant Whapi (~30€/mois).

const WHAPI_BASE = "https://gate.whapi.cloud";

/**
 * Normalise un numéro de téléphone au format international sans préfixe.
 * Exemples :
 *  - "+33612345678"     → "33612345678"
 *  - "0612345678"       → "33612345678"  (assume FR si 10 chiffres avec 0)
 *  - "0033612345678"    → "33612345678"
 *  - "+32484825861"     → "32484825861"  (Belgique)
 *  - "33612345678"      → "33612345678"  (déjà au bon format)
 * Retourne null si invalide.
 */
export function normalizePhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let p = raw.trim();
  // + initial → 00 (puis on retire 00)
  if (p.startsWith("+")) p = p.slice(1);
  // Retire tout sauf digits
  p = p.replace(/[^0-9]/g, "");
  // Préfixe international 00xx → xx
  if (p.startsWith("00")) p = p.slice(2);
  // Numéro français 10 chiffres avec 0 initial → 33 + 9 chiffres
  if (p.length === 10 && p.startsWith("0")) p = "33" + p.slice(1);
  if (p.length < 8 || p.length > 15) return null;
  return p;
}

interface SendOptions {
  to: string; // numéro normalisé, sans + ni espaces
  body: string;
}

/** Envoie un message texte via Whapi. Throw si erreur réseau ou API. */
export async function sendWhatsAppText({ to, body }: SendOptions): Promise<{ id: string }> {
  const token = process.env.WHAPI_TOKEN;
  if (!token) {
    throw new Error("WHAPI_TOKEN env var missing");
  }

  const res = await fetch(`${WHAPI_BASE}/messages/text`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ to, body }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Whapi ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = (await res.json()) as { sent?: boolean; message?: { id: string } };
  if (!data.sent || !data.message?.id) {
    throw new Error(`Whapi unexpected response: ${JSON.stringify(data).slice(0, 200)}`);
  }
  return { id: data.message.id };
}

/** Template du message de relance panier abandonné (WhatsApp court). */
export function abandonedCartMessage(
  prenom: string,
  resumeUrl: string,
  locale?: string,
): string {
  if (locale === "ar") {
    return `السلام عليكم ${prenom} 🌙

بدأت حجز أضحية عيد الأضحى على Qurbaniya، لكن الدفع لم يكتمل.

العيد يوم ${aidLabel("ar", "long")} إن شاء الله. ما زالت هناك خراف متوفرة، لكن عددها محدود.

👉 أكمل الدفع من هنا:
${resumeUrl}

لأي سؤال، أجب عن هذه الرسالة.

— فريق Qurbaniya`;
  }
  if (locale === "en") {
    return `Assalamu alaikum ${prenom} 🌙

You started an order for an Eid al-Adha qurbani on Qurbaniya, but the payment was not completed.

Eid is on ${aidLabel("en", "long")}, in sha Allah. There are still sheep available, but their number is limited.

👉 Go back to your payment:
${resumeUrl}

If you have any questions, reply to this message.

— The Qurbaniya team`;
  }
  return `Salam ${prenom} 🌙

Vous avez commencé une commande pour le sacrifice de l'Aïd al-Adha sur Qurbaniya mais le paiement n'a pas été finalisé.

L'Aïd c'est le ${AID_DATE_LONG}, in sha Allah. Il reste encore des places, mais leur nombre est limité.

👉 Reprenez votre paiement directement :
${resumeUrl}

Pour toute question, répondez à ce message.

— L'équipe Qurbaniya`;
}

/** Template du message de livraison vidéo de sacrifice. */
export function videoDeliveryMessage(
  prenom: string,
  niyyah: string,
  videoUrl: string,
  locale?: string,
): string {
  if (locale === "ar") {
    return `السلام عليكم ${prenom} 🌙

عيد مبارك! فيديو أضحيتك باسم *${niyyah}* جاهز.

👉 شاهده أو نزّله من هنا (الرابط صالح لمدة 90 يومًا):
${videoUrl}

تقبّل الله منك ومن عائلتك.

— فريق Qurbaniya`;
  }
  if (locale === "en") {
    return `Assalamu alaikum ${prenom} 🌙

Eid Mubarak! The video of your sacrifice in the name of *${niyyah}* is ready.

👉 Watch or download it here (link valid for 90 days):
${videoUrl}

May Allah accept from you and your family.
Taqabbal Allahu minna wa minkum.

— The Qurbaniya team`;
  }
  return `Salam ${prenom} 🌙

Aïd Moubarak ! La vidéo nominative de votre sacrifice au nom de *${niyyah}* est prête.

👉 Regardez ou téléchargez ici (lien valide 90 jours) :
${videoUrl}

Qu'Allah accepte de vous et de votre famille.
Taqabbal Allahou minna wa minkoum.

— L'équipe Qurbaniya`;
}

/** Template multi-vidéos (commande multi-mouton). Liste les N sacrifices
 *  avec leur niyyah respective et leur lien signé. */
export function videoDeliveryMessageMulti(
  prenom: string,
  videos: Array<{ niyyah: string; url: string }>,
  locale?: string,
): string {
  if (locale === "ar") {
    const list = videos
      .map((v, i) => `🐑 الأضحية ${i + 1} — باسم *${v.niyyah}*\n👉 ${v.url}`)
      .join("\n\n");
    return `السلام عليكم ${prenom} 🌙

عيد مبارك! فيديو أضاحيك جاهز (العدد: ${videos.length}).

${list}

الروابط صالحة لمدة 90 يومًا. نزّل مقاطع الفيديو للاحتفاظ بها.

تقبّل الله منك ومن عائلتك.

— فريق Qurbaniya`;
  }
  if (locale === "en") {
    const list = videos
      .map((v, i) => `🐑 Sacrifice ${i + 1} — in the name of *${v.niyyah}*\n👉 ${v.url}`)
      .join("\n\n");
    return `Assalamu alaikum ${prenom} 🌙

Eid Mubarak! The ${videos.length} videos of your sacrifices are ready.

${list}

These links are valid for 90 days. Download the videos to keep them.

May Allah accept from you and your family.
Taqabbal Allahu minna wa minkum.

— The Qurbaniya team`;
  }
  const lines = videos
    .map(
      (v, i) =>
        `🐑 Sacrifice ${i + 1} — au nom de *${v.niyyah}*
👉 ${v.url}`
    )
    .join("\n\n");
  return `Salam ${prenom} 🌙

Aïd Moubarak ! Les ${videos.length} vidéos nominatives de vos sacrifices sont prêtes.

${lines}

Liens valides 90 jours — pensez à télécharger les vidéos pour les conserver.

Qu'Allah accepte de vous et de votre famille.
Taqabbal Allahou minna wa minkoum.

— L'équipe Qurbaniya`;
}
