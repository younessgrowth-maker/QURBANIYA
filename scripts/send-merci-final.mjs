// ─── Mail de remerciement final — clôture Aïd 2026 ───────────────────────
//
// 30 mai — tous les sacrifices accomplis, toutes les vidéos livrées
// (294/294). On envoie un mail de clôture universel aux 283 clients
// (dédup par email) qui :
//   - remercie
//   - assume les excuses sur les délais (sans blâmer l'équipe terrain)
//   - montre l'impact réel (lien vers /impact : photos + vidéos distribution)
//   - rassure : tous les sacrifices valides dans les 3 jours
//   - demande un avis Google (moment idéal)
//   - donne le code parrainage personnalisé à conserver
//   - annonce la priorité Aïd 2027
//
// Signature : "L'équipe Qurbaniya" (JAMAIS un prénom).
//
// Filtre : tous les paid non remboursés, dédup par email, code parrainage joint.
//
// Usage :
//   node scripts/send-merci-final.mjs            # dry-run
//   node scripts/send-merci-final.mjs --send     # envoi réel
//   node scripts/send-merci-final.mjs --only x@y # test
//
// Env requis : RESEND_API_KEY + NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGS_DIR = path.join(__dirname, ".logs");
const LOG_FILE = path.join(LOGS_DIR, "merci-final-email.json");

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith("--")) {
      const key = cur.replace(/^--/, "");
      const next = arr[i + 1];
      if (!next || next.startsWith("--")) acc.push([key, true]);
      else acc.push([key, next]);
    }
    return acc;
  }, [])
);
const SEND = !!args.send;
const LIMIT = args.limit ? parseInt(args.limit, 10) : null;
const ONLY = args.only ? String(args.only).toLowerCase() : null;
const SLEEP_MS = 250;

const FROM_EMAIL = "Qurbaniya <noreply@qurbaniya.fr>";
const REPLY_TO = "support@qurbaniya.fr";
const IMPACT_URL = "https://qurbaniya.fr/impact";
const REVIEW_URL = "https://g.page/r/CQT3MFQZ9CcfEBM/review";

function emailTemplate(prenom, code) {
  const codeBlock = code
    ? `
    <div style="margin:24px 0;padding:16px 20px;background:#FBF7EF;border:1px dashed #D4A843;border-radius:12px;">
      <p style="margin:0 0 4px;font-size:13px;color:#5C5347;">🎁 Votre code parrainage (à conserver pour les prochaines éditions) :</p>
      <p style="margin:0;font-size:20px;font-weight:bold;letter-spacing:2px;color:#1B4332;font-family:monospace;">${code}</p>
      <p style="margin:6px 0 0;font-size:12px;color:#5C5347;">Vos proches bénéficient de −15&nbsp;€, et vous d'un avantage sur votre prochaine commande.</p>
    </div>`
    : "";
  return {
    subject: `🤍 ${prenom}, merci — et voici à qui votre sacrifice a profité`,
    html: `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#F7F3ED;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#1F2937;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3ED;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FEFCF8;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,26,24,0.06);">
  <tr><td style="background:#1B4332;padding:28px 24px;text-align:center;">
    <span style="font-family:Georgia,serif;font-size:26px;font-weight:bold;letter-spacing:0.5px;">
      <span style="color:#FEFCF8;">QURBANI</span><span style="color:#D4A843;">YA</span>
    </span>
    <p style="margin:6px 0 0;color:#D4A843;font-size:12px;letter-spacing:2px;text-transform:uppercase;">Sacrifice de l'Aïd al-Adha</p>
  </td></tr>
  <tr><td style="padding:40px 32px;color:#1A1A18;font-size:16px;line-height:1.7;font-family:Helvetica,Arial,sans-serif;">
    <h1 style="margin:0 0 16px 0;font-size:22px;color:#1A1A18;line-height:1.3;font-family:Georgia,serif;font-weight:bold;">Salam ${prenom},</h1>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      Maintenant que tous les sacrifices de cette édition ont été accomplis et que vous avez reçu votre vidéo, nous voulions vous écrire.
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      <strong style="color:#1A1A18;">D'abord, merci.</strong> Vous nous avez confié un acte d'adoration aimé d'Allah, et nous mesurons pleinement cette confiance. <strong style="color:#1A1A18;">Taqabbal Allahu minna wa minkum</strong> 🤲
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      <strong style="color:#1A1A18;">Ensuite, nos excuses sincères.</strong> Pour celles et ceux d'entre vous qui ont attendu leur vidéo plus longtemps que prévu, et à qui nous avons parfois annoncé un envoi "le lendemain" qui n'est pas arrivé à temps : nous en sommes désolés. Ces estimations venaient de nos équipes sur le terrain et se sont révélées trop optimistes. Nous aurions dû être plus prudents — c'est notre responsabilité et nous l'assumons pleinement.
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      <strong style="color:#1A1A18;">Pourquoi ce délai ?</strong> Cette année, nous avons fait le choix d'emmener nos équipes dans de nouveaux villages, plus reculés, là où le besoin est le plus grand et où la viande arrive rarement. Ces zones ont une couverture réseau très limitée, ce qui a ralenti la remontée des vidéos. Le bénéfice humain de ce choix est réel — et nous avons retenu la leçon sur la logistique pour faire bien mieux l'an prochain in shaa Allah.
    </p>

    <div style="margin:28px 0;text-align:center;">
      <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#1A1A18;font-weight:bold;">📸 Voici à qui votre sacrifice a profité :</p>
      <a href="${IMPACT_URL}" style="display:inline-block;background:#1B4332;color:#FEFCF8;text-decoration:none;font-weight:bold;font-size:15px;padding:14px 28px;border-radius:12px;">
        Découvrir l'impact en images &rarr;
      </a>
      <p style="margin:10px 0 0;font-size:12px;color:#9C9488;">${IMPACT_URL}</p>
    </div>

    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      <strong style="color:#1A1A18;">Le plus important :</strong> tous les sacrifices ont été effectués durant les 3 jours autorisés de l'Aïd, dans le strict respect de la Sunnah. Votre qurbani est pleinement valide, al-hamdulillah.
    </p>

    <div style="margin:24px 0;text-align:center;">
      <p style="margin:0 0 12px;font-size:14px;color:#5C5347;">⭐ Si vous avez été satisfait(e) malgré ces aléas, votre avis nous aiderait énormément à grandir et à faire mieux :</p>
      <a href="${REVIEW_URL}" style="display:inline-block;background:#D4A843;color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 24px;border-radius:12px;">
        Laisser un avis Google
      </a>
    </div>
    ${codeBlock}
    <p style="margin:16px 0 0;font-size:15px;line-height:1.7;color:#5C5347;">
      🐑 <strong style="color:#1A1A18;">Aïd 2027</strong> : vous serez parmi nos clients prioritaires, prévenu(e) avant l'ouverture publique.
    </p>
    <p style="margin:16px 0 0;font-size:15px;line-height:1.7;color:#5C5347;">
      Encore merci pour votre confiance et votre patience. Qu'Allah accepte de nous et de vous, et qu'Il vous comble.
    </p>
    <p style="margin:24px 0 0;color:#5C5347;font-size:14px;line-height:1.6;">
      — L'équipe Qurbaniya
    </p>
  </td></tr>
  <tr><td style="background:#EFE9DF;padding:20px 24px;text-align:center;font-size:13px;color:#5C5347;border-top:1px solid #E5DCC9;">
    <p style="margin:0;"><a href="mailto:${REPLY_TO}" style="color:#1B4332;text-decoration:none;font-weight:bold;">${REPLY_TO}</a></p>
  </td></tr>
</table></td></tr></table></body></html>`,
    text: `Salam ${prenom},

Maintenant que tous les sacrifices de cette édition ont été accomplis et que vous avez reçu votre vidéo, nous voulions vous écrire.

D'abord, merci. Vous nous avez confié un acte d'adoration aimé d'Allah, et nous mesurons pleinement cette confiance. Taqabbal Allahu minna wa minkum.

Ensuite, nos excuses sincères. Pour celles et ceux d'entre vous qui ont attendu leur vidéo plus longtemps que prévu, et à qui nous avons parfois annoncé un envoi "le lendemain" qui n'est pas arrivé à temps : nous en sommes désolés. Ces estimations venaient de nos équipes sur le terrain et se sont révélées trop optimistes. Nous aurions dû être plus prudents — c'est notre responsabilité et nous l'assumons pleinement.

Pourquoi ce délai ? Cette année, nous avons fait le choix d'emmener nos équipes dans de nouveaux villages, plus reculés, là où le besoin est le plus grand et où la viande arrive rarement. Ces zones ont une couverture réseau très limitée, ce qui a ralenti la remontée des vidéos. Le bénéfice humain de ce choix est réel — et nous avons retenu la leçon sur la logistique pour faire bien mieux l'an prochain in shaa Allah.

📸 Voici à qui votre sacrifice a profité : ${IMPACT_URL}

Le plus important : tous les sacrifices ont été effectués durant les 3 jours autorisés de l'Aïd, dans le strict respect de la Sunnah. Votre qurbani est pleinement valide, al-hamdulillah.

⭐ Si vous avez été satisfait(e) malgré ces aléas, votre avis nous aiderait énormément : ${REVIEW_URL}
${code ? `\n🎁 Votre code parrainage (à conserver) : ${code} — vos proches bénéficient de −15 € et vous d'un avantage sur votre prochaine commande.\n` : ""}
🐑 Aïd 2027 : vous serez parmi nos clients prioritaires, prévenu(e) avant l'ouverture publique.

Encore merci pour votre confiance et votre patience. Qu'Allah accepte de nous et de vous, et qu'Il vous comble.

— L'équipe Qurbaniya
${REPLY_TO}`,
  };
}

async function getRecipients() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("❌ NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis");
    process.exit(1);
  }
  const supabase = createClient(url, key);
  const { data, error } = await supabase
    .from("orders")
    .select("id,prenom,email,refunded_at,referral_code,created_at")
    .eq("payment_status", "paid")
    .is("refunded_at", null)
    .order("created_at", { ascending: true });
  if (error) {
    console.error("❌ Fetch failed:", error.message);
    process.exit(1);
  }
  const seen = new Set();
  const recipients = [];
  for (const o of data ?? []) {
    const e = (o.email || "").trim().toLowerCase();
    if (!e || seen.has(e)) continue;
    seen.add(e);
    recipients.push({
      identifier: e,
      email: o.email,
      prenom: o.prenom?.trim() || "Salam",
      code: o.referral_code || null,
    });
  }
  return recipients;
}

function loadSent() {
  if (!fs.existsSync(LOG_FILE)) return new Set();
  try {
    return new Set(JSON.parse(fs.readFileSync(LOG_FILE, "utf-8")).map((x) => x.identifier));
  } catch {
    return new Set();
  }
}
function appendSent(entry) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
  let arr = [];
  if (fs.existsSync(LOG_FILE)) {
    try { arr = JSON.parse(fs.readFileSync(LOG_FILE, "utf-8")); } catch { arr = []; }
  }
  arr.push({ ...entry, sent_at: new Date().toISOString() });
  fs.writeFileSync(LOG_FILE, JSON.stringify(arr, null, 2));
}

async function sendEmail(recipient) {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY missing");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const tpl = emailTemplate(recipient.prenom, recipient.code);
  const res = await resend.emails.send({
    from: FROM_EMAIL, to: [recipient.email], replyTo: REPLY_TO,
    subject: tpl.subject, html: tpl.html, text: tpl.text,
  });
  if (res.error) throw new Error(`Resend: ${res.error.message ?? "unknown"}`);
  return { id: res.data?.id };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  console.log(`\n🤍 Mail de remerciement final — clôture Aïd 2026`);
  console.log(`   send=${SEND}${LIMIT ? ` limit=${LIMIT}` : ""}${ONLY ? ` only=${ONLY}` : ""}\n`);
  let recipients = await getRecipients();
  console.log(`📋 ${recipients.length} clients (dédupliqués par email)`);
  if (ONLY) { recipients = recipients.filter((r) => r.identifier === ONLY); console.log(`   → only ${ONLY} : ${recipients.length}`); }
  const sent = loadSent();
  const before = recipients.length;
  recipients = recipients.filter((r) => !sent.has(r.identifier));
  console.log(`   → ${before - recipients.length} déjà envoyés ce round, ${recipients.length} à traiter`);
  if (LIMIT) { recipients = recipients.slice(0, LIMIT); console.log(`   → limit ${LIMIT}`); }
  if (!SEND) {
    console.log(`\n🧪 DRY-RUN. Premiers 10 :`);
    recipients.slice(0, 10).forEach((r, i) => console.log(`   ${i + 1}. ${r.identifier} (${r.prenom}) code=${r.code || '∅'}`));
    console.log(`\n   Pour envoyer : --send`);
    return;
  }
  console.log(`\n🚀 ENVOI RÉEL — ${recipients.length} messages\n`);
  let ok = 0, fail = 0;
  for (let i = 0; i < recipients.length; i++) {
    const r = recipients[i];
    const tag = `[${i + 1}/${recipients.length}]`;
    try {
      const result = await sendEmail(r);
      appendSent({ identifier: r.identifier, prenom: r.prenom, provider_id: result.id ?? null });
      ok++; console.log(`${tag} ✅ ${r.identifier}`);
    } catch (e) {
      fail++; console.log(`${tag} ❌ ${r.identifier} — ${e instanceof Error ? e.message : "unknown"}`);
    }
    if (i < recipients.length - 1) await sleep(SLEEP_MS);
  }
  console.log(`\n📊 Bilan : ${ok} envoyés · ${fail} échecs · log → ${LOG_FILE}`);
})().catch((e) => { console.error("\n💥 Crash:", e); process.exit(1); });
