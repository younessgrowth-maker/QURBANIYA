// ─── Tous les sacrifices accomplis — il ne reste que les vidéos ──────────
//
// 29 mai 19h — TOUS les sacrifices ont été effectués al-hamdulillah. Il
// reste 67 vidéos à transmettre (réseau villages reculés). On envoie un
// email RASSURANT et DÉFINITIF aux 65 clients non encore livrés.
//
// Différence clé avec les emails précédents : on peut maintenant AFFIRMER
// avec certitude "votre sacrifice a été accompli" (avant on disait "ça
// arrive"). C'est le message le plus fort possible — il coupe toute
// inquiétude religieuse (le sacrifice est fait, dans les jours autorisés).
//
// Filtre : video_sent = false
// Dédup par email
//
// Usage :
//   node scripts/send-sacrifices-done.mjs            # dry-run
//   node scripts/send-sacrifices-done.mjs --send     # envoi réel
//   node scripts/send-sacrifices-done.mjs --only x@y # test
//
// Env requis : RESEND_API_KEY + NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGS_DIR = path.join(__dirname, ".logs");
const LOG_FILE = path.join(LOGS_DIR, "sacrifices-done-email.json");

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

function emailTemplate(prenom) {
  return {
    subject: `🐑 ${prenom}, votre sacrifice a été accompli — vidéo en cours`,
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
      <strong style="color:#1A1A18;">Aïd Moubarak</strong> à vous et à vos proches 🌙
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#1A1A18;font-weight:bold;">
      Bonne nouvelle : votre sacrifice a bien été accompli en votre nom, dans le respect de la Sunnah et dans les jours autorisés de l'Aïd. ✅
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      L'ensemble des sacrifices de cette édition ont été réalisés al-hamdulillah. Soyez donc pleinement rassuré(e) sur le plan religieux : votre intention a été honorée et votre qurbani est valide in shaa Allah.
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      Il ne reste désormais qu'une étape : la transmission de votre vidéo nominative. Comme notre cheikh a effectué une partie des sacrifices dans des villages reculés à Madagascar (zones à faible couverture réseau, pour pouvoir distribuer la viande à un maximum de familles dans le besoin), les dernières vidéos nous parviennent progressivement.
    </p>
    <p style="margin:0 0 24px 0;font-size:15px;line-height:1.7;color:#5C5347;">
      Votre vidéo vous sera envoyée <strong style="color:#1A1A18;">dès réception et vérification</strong>, sur votre email et votre WhatsApp. Pas besoin de relancer — chaque vidéo est traitée et vérifiée individuellement.
    </p>
    <p style="margin:32px 0 0;color:#B8860B;font-size:15px;font-style:italic;text-align:center;font-family:Georgia,serif;">
      Qu'Allah accepte votre sacrifice et celui de tous les musulmans.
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

Aïd Moubarak à vous et à vos proches.

BONNE NOUVELLE : votre sacrifice a bien été accompli en votre nom, dans le respect de la Sunnah et dans les jours autorisés de l'Aïd.

L'ensemble des sacrifices de cette édition ont été réalisés al-hamdulillah. Soyez donc pleinement rassuré(e) sur le plan religieux : votre intention a été honorée et votre qurbani est valide in shaa Allah.

Il ne reste désormais qu'une étape : la transmission de votre vidéo nominative. Comme notre cheikh a effectué une partie des sacrifices dans des villages reculés à Madagascar (zones à faible couverture réseau, pour pouvoir distribuer la viande à un maximum de familles dans le besoin), les dernières vidéos nous parviennent progressivement.

Votre vidéo vous sera envoyée dès réception et vérification, sur votre email et votre WhatsApp. Pas besoin de relancer — chaque vidéo est traitée et vérifiée individuellement.

Qu'Allah accepte votre sacrifice et celui de tous les musulmans.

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
    .select("id,prenom,email,refunded_at,video_sent,created_at")
    .eq("payment_status", "paid")
    .is("refunded_at", null)
    .eq("video_sent", false)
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
    recipients.push({ identifier: e, email: o.email, prenom: o.prenom?.trim() || "Salam" });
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
  const tpl = emailTemplate(recipient.prenom);
  const res = await resend.emails.send({
    from: FROM_EMAIL, to: [recipient.email], replyTo: REPLY_TO,
    subject: tpl.subject, html: tpl.html, text: tpl.text,
  });
  if (res.error) throw new Error(`Resend: ${res.error.message ?? "unknown"}`);
  return { id: res.data?.id };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  console.log(`\n✅ Tous les sacrifices accomplis — email rassurance définitive`);
  console.log(`   send=${SEND}${LIMIT ? ` limit=${LIMIT}` : ""}${ONLY ? ` only=${ONLY}` : ""}\n`);
  let recipients = await getRecipients();
  console.log(`📋 ${recipients.length} clients video_sent=false (dédupliqués)`);
  if (ONLY) { recipients = recipients.filter((r) => r.identifier === ONLY); console.log(`   → only ${ONLY} : ${recipients.length}`); }
  const sent = loadSent();
  const before = recipients.length;
  recipients = recipients.filter((r) => !sent.has(r.identifier));
  console.log(`   → ${before - recipients.length} déjà envoyés ce round, ${recipients.length} à traiter`);
  if (LIMIT) { recipients = recipients.slice(0, LIMIT); console.log(`   → limit ${LIMIT}`); }
  if (!SEND) {
    console.log(`\n🧪 DRY-RUN. Premiers 10 :`);
    recipients.slice(0, 10).forEach((r, i) => console.log(`   ${i + 1}. ${r.identifier} (${r.prenom})`));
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
