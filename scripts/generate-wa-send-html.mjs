// ─── Génère un HTML d'envoi WhatsApp manuel ─────────────────────────────
//
// Pour chaque client qui a une vidéo uploadée (`video_url IS NOT NULL`),
// on génère une card avec un bouton "Envoyer WhatsApp" pré-rempli (texte +
// lien signé). Le tracking d'envoi est en localStorage côté navigateur.
//
// N° = position chronologique du client dans la liste des paid (1-294).
// C'est le même numéro que sur l'étiquette physique du mouton.
//
// Critère d'inclusion : video_url non null ET refunded_at null.
// On NE filtre PAS sur video_sent — il est possible que l'email ait été
// envoyé via /admin/videos mais que l'envoi WA reste manuel (Whapi
// shadow-banned). Le HTML est conçu pour l'envoi WhatsApp humain.
//
// Le signed URL est généré côté Supabase storage avec une expiry de 90
// jours (cohérent avec le mail de livraison existant).
//
// Usage :
//   node scripts/generate-wa-send-html.mjs > /tmp/envoi-videos.html
//   node scripts/generate-wa-send-html.mjs --since 2026-05-28T08:00:00Z
//     → ne garde que les videos uploadées après cette date (ex : nouvelle vague)
//   node scripts/generate-wa-send-html.mjs --output ~/Downloads/envoi-vague-6.html

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
const SINCE = args.since ? String(args.since) : null;
const UNSENT_ONLY = !!args["unsent-only"];
const FROM_NUM = args.from ? parseInt(args.from, 10) : null;
const TO_NUM = args.to ? parseInt(args.to, 10) : null;
const OUTPUT = args.output
  ? String(args.output).replace(/^~/, process.env.HOME ?? "")
  : path.join(process.env.HOME ?? "", "Downloads", "envoi-videos-aid-2026.html");

const SIGNED_URL_EXPIRY_SECONDS = 60 * 60 * 24 * 90; // 90 jours
const VIDEO_BUCKET = "sacrifice-videos";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis");
  process.exit(1);
}
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizePhone(raw) {
  if (!raw) return null;
  const cleaned = String(raw).replace(/[\s()\-.]/g, "");
  if (cleaned.startsWith("+")) return cleaned.slice(1); // wa.me veut sans +
  if (cleaned.startsWith("00")) return cleaned.slice(2);
  if (cleaned.startsWith("0")) return "33" + cleaned.slice(1); // FR par défaut
  return cleaned;
}

function buildWhatsappMessage(prenom, niyyah, signedUrl) {
  return `Salam ${prenom},

Aïd Moubarak. Voici votre vidéo nominative :

Niyyah : ${niyyah}
${signedUrl}

(Cliquez sur le lien pour visionner. Vous pouvez la télécharger en restant appuyé dessus.)

Qu'Allah accepte votre sacrifice.
— Qurbaniya`;
}

(async () => {
  // 1) Fetch ALL paid orders pour assigner les N° chronologiques (1-294)
  const { data: allPaid, error } = await sb
    .from("orders")
    .select(
      "id,prenom,nom,email,telephone,niyyah,quantity,video_paths,video_url,video_sent,video_sent_at,updated_at,created_at"
    )
    .eq("payment_status", "paid")
    .is("refunded_at", null)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("❌ Fetch orders failed:", error.message);
    process.exit(1);
  }

  // 2) Assigner N° par position chronologique
  const numbered = (allPaid ?? []).map((o, idx) => ({
    ...o,
    orderNumber: idx + 1,
  }));

  // 3) Filtrer ceux qui ont une vidéo uploadée
  let pending = numbered.filter((o) => {
    if (o.video_url && o.video_url.trim() !== "") return true;
    if (Array.isArray(o.video_paths) && o.video_paths.some((p) => p && p.trim() !== "")) return true;
    return false;
  });

  // 4) Filtre optionnel --since (uploadé après cette date)
  if (SINCE) {
    const sinceMs = new Date(SINCE).getTime();
    pending = pending.filter((o) => new Date(o.updated_at).getTime() >= sinceMs);
    console.error(`📅 Filtre --since ${SINCE} → ${pending.length} clients`);
  }

  // 4b) Filtre optionnel --unsent-only (email pas encore envoyé)
  // Pratique pour ne lister que les nouvelles vidéos uploadées qui n'ont
  // pas encore eu leur email partir via /admin/videos/send.
  if (UNSENT_ONLY) {
    pending = pending.filter((o) => !o.video_sent);
    console.error(`📬 Filtre --unsent-only → ${pending.length} clients`);
  }

  // 4c) Filtre optionnel --from N --to N (range de N° de commande)
  // Le N° = position chronologique du client (1-indexé). Pratique pour
  // ne traiter qu'une plage spécifique de clients.
  if (FROM_NUM !== null || TO_NUM !== null) {
    const from = FROM_NUM ?? 1;
    const to = TO_NUM ?? Infinity;
    pending = pending.filter((o) => o.orderNumber >= from && o.orderNumber <= to);
    console.error(`🔢 Filtre N° ${from}-${to} → ${pending.length} clients`);
  }

  console.error(`📋 ${pending.length} clients à WhatsApp-er`);

  // 5) Générer les signed URLs en parallèle (batch de 10)
  async function getSignedUrl(videoPath) {
    if (!videoPath) return null;
    // Si video_url contient déjà un URL HTTPS, on l'utilise tel quel
    if (videoPath.startsWith("http")) return videoPath;
    // Sinon on signe depuis le bucket
    const { data, error } = await sb.storage
      .from(VIDEO_BUCKET)
      .createSignedUrl(videoPath, SIGNED_URL_EXPIRY_SECONDS);
    if (error || !data?.signedUrl) {
      console.error(`  ⚠️  signedUrl failed for ${videoPath}: ${error?.message}`);
      return null;
    }
    return data.signedUrl;
  }

  const cardsData = [];
  for (let i = 0; i < pending.length; i++) {
    const o = pending[i];
    const paths = Array.isArray(o.video_paths)
      ? o.video_paths.filter((p) => p && p.trim() !== "")
      : [];
    // Multi-mouton : on peut avoir N vidéos. On génère une card par vidéo.
    const videoPaths = paths.length > 0 ? paths : o.video_url ? [o.video_url] : [];
    for (let vidx = 0; vidx < videoPaths.length; vidx++) {
      const url = await getSignedUrl(videoPaths[vidx]);
      if (!url) continue;
      const subLabel =
        videoPaths.length > 1 ? String.fromCharCode(97 + vidx) /* a, b, c... */ : "";
      const label = `${o.orderNumber}${subLabel}`;
      cardsData.push({
        label,
        prenom: o.prenom?.trim() || "client",
        nom: o.nom?.trim() || "",
        niyyah: o.niyyah?.trim() || o.prenom?.trim() || "",
        telephone: o.telephone || "",
        email: o.email || "",
        signedUrl: url,
        videoSent: !!o.video_sent,
        videoSentAt: o.video_sent_at,
      });
    }
    if ((i + 1) % 10 === 0) console.error(`  · ${i + 1}/${pending.length} URLs signées`);
  }
  console.error(`✅ ${cardsData.length} cards générées (signed URLs OK)\n`);

  // 6) Build HTML
  const cardsHtml = cardsData
    .map((c) => {
      const phone = normalizePhone(c.telephone);
      const waMsg = encodeURIComponent(buildWhatsappMessage(c.prenom, c.niyyah, c.signedUrl));
      const waUrl = phone ? `https://wa.me/${phone}?text=${waMsg}` : "#";
      const phoneDisplay = c.telephone ? escapeHtml(c.telephone) : "—";
      const emailDisplay = escapeHtml(c.email);
      const sentBadge = c.videoSent
        ? `<span class="email-sent" title="Email déjà envoyé via /admin/videos${c.videoSentAt ? " le " + new Date(c.videoSentAt).toLocaleString("fr-FR") : ""}">📧 Email ok</span>`
        : "";
      return `<div class="card" data-label="N°${escapeHtml(c.label)}" data-search="${escapeHtml((c.prenom + " " + c.nom + " " + c.niyyah + " " + (c.telephone || "")).toLowerCase())}">
  <div class="left">
    <div class="num">N°${escapeHtml(c.label)}</div>
    <div class="info">
      <div class="name">${escapeHtml(c.prenom)} ${escapeHtml(c.nom).toUpperCase()}</div>
      <div class="niyyah">${escapeHtml(c.niyyah)}</div>
      <div class="meta">${phoneDisplay} · ${emailDisplay} ${sentBadge}</div>
    </div>
  </div>
  <div class="actions">
    <a class="wa-btn" href="${waUrl}" target="_blank" rel="noopener" onclick="markSent('N°${escapeHtml(c.label)}')">Envoyer WhatsApp</a>
    <label class="check"><input type="checkbox" data-label="N°${escapeHtml(c.label)}" onchange="toggleSent('N°${escapeHtml(c.label)}', this.checked)"> Envoyé</label>
  </div>
</div>`;
    })
    .join("\n");

  const date = new Date().toLocaleDateString("fr-FR");
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Envoi vidéos Aïd 2026 — ${cardsData.length} cards</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #F7F3ED; color: #1F2937; padding: 24px 16px; max-width: 1000px; margin: 0 auto; }
h1 { color: #2D6A4F; font-size: 24px; margin-bottom: 8px; }
.sub { color: #6B7280; font-size: 14px; margin-bottom: 20px; }
.stats { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
.stat { background: white; border-radius: 8px; padding: 12px 16px; flex: 1; min-width: 140px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
.stat-num { font-size: 24px; font-weight: bold; color: #2D6A4F; }
.stat-label { font-size: 11px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em; }
.progress-bar { height: 8px; background: #E5DFD3; border-radius: 4px; overflow: hidden; margin-bottom: 16px; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #2D6A4F, #52B788); transition: width 0.3s; }
.search { width: 100%; padding: 12px 16px; border: 1px solid #E5DFD3; border-radius: 8px; font-size: 15px; margin-bottom: 12px; background: white; }
.controls { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
.btn { background: white; border: 1px solid #E5DFD3; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 13px; color: #1F2937; }
.btn:hover { background: #F7F3ED; }
.btn.danger { color: #B91C1C; }
.card { display: flex; align-items: center; gap: 14px; background: white; border-radius: 10px; padding: 14px; margin-bottom: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); transition: opacity 0.3s; justify-content: space-between; }
.card.sent { opacity: 0.4; background: #F0FDF4; }
.left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.num { background: #B8860B; color: white; font-weight: bold; font-size: 13px; padding: 5px 10px; border-radius: 6px; white-space: nowrap; flex-shrink: 0; }
.info { flex: 1; min-width: 0; }
.name { font-weight: 600; font-size: 15px; }
.niyyah { font-size: 12px; color: #B8860B; font-style: italic; margin-top: 2px; }
.meta { font-size: 11px; color: #9CA3AF; margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.email-sent { background: #DBEAFE; color: #1D4ED8; padding: 1px 6px; border-radius: 4px; margin-left: 4px; font-size: 10px; }
.actions { display: flex; flex-direction: column; gap: 6px; align-items: flex-end; flex-shrink: 0; }
.wa-btn { background: #25D366; color: white; text-decoration: none; padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; white-space: nowrap; }
.wa-btn:hover { background: #1FB855; }
.check { font-size: 12px; color: #6B7280; cursor: pointer; user-select: none; }
.check input { margin-right: 4px; cursor: pointer; }
.hidden { display: none !important; }
@media (max-width: 600px) { .card { flex-wrap: wrap; } .actions { width: 100%; flex-direction: row; justify-content: space-between; margin-top: 8px; } }
</style></head><body>
<h1>Envoi vidéos Aïd al-Adha 2026</h1>
<div class="sub">${cardsData.length} cards prêtes à recevoir leur vidéo via WhatsApp · généré le ${date}</div>
<div class="stats">
  <div class="stat"><div class="stat-num" id="stat-total">${cardsData.length}</div><div class="stat-label">Total</div></div>
  <div class="stat"><div class="stat-num" id="stat-sent">0</div><div class="stat-label">Envoyés</div></div>
  <div class="stat"><div class="stat-num" id="stat-remaining">${cardsData.length}</div><div class="stat-label">Restants</div></div>
  <div class="stat"><div class="stat-num" id="stat-pct">0%</div><div class="stat-label">Progression</div></div>
</div>
<div class="progress-bar"><div class="progress-fill" id="progress" style="width:0%"></div></div>
<input type="text" class="search" id="search" placeholder="Rechercher (N°, prénom, nom, niyyah, tel)…">
<div class="controls">
  <button class="btn" onclick="filterAll('all')">Tous</button>
  <button class="btn" onclick="filterAll('unsent')">Non envoyés</button>
  <button class="btn" onclick="filterAll('sent')">Envoyés</button>
  <button class="btn danger" onclick="resetAll()">Reset progression</button>
</div>
<div id="cards">
${cardsHtml}
</div>

<script>
const STORAGE_KEY = 'wa-send-aid-2026-vague-' + new Date().toISOString().slice(0,10);
function loadSent() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { return new Set(); }
}
function saveSent(set) { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); }
const sent = loadSent();

function applyState() {
  document.querySelectorAll('.card').forEach(card => {
    const lbl = card.dataset.label;
    const isSent = sent.has(lbl);
    card.classList.toggle('sent', isSent);
    const cb = card.querySelector('input[type=checkbox]');
    if (cb) cb.checked = isSent;
  });
  const total = document.querySelectorAll('.card').length;
  const sentCount = sent.size;
  document.getElementById('stat-sent').textContent = sentCount;
  document.getElementById('stat-remaining').textContent = total - sentCount;
  const pct = total ? Math.round((sentCount / total) * 100) : 0;
  document.getElementById('stat-pct').textContent = pct + '%';
  document.getElementById('progress').style.width = pct + '%';
}
function markSent(label) { sent.add(label); saveSent(sent); applyState(); }
function toggleSent(label, on) { if (on) sent.add(label); else sent.delete(label); saveSent(sent); applyState(); }
function resetAll() {
  if (!confirm('Vraiment effacer la progression locale ?')) return;
  sent.clear(); saveSent(sent); applyState();
}
function filterAll(mode) {
  document.querySelectorAll('.card').forEach(card => {
    const isSent = card.classList.contains('sent');
    if (mode === 'all') card.classList.remove('hidden');
    else if (mode === 'unsent') card.classList.toggle('hidden', isSent);
    else if (mode === 'sent') card.classList.toggle('hidden', !isSent);
  });
}
document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  document.querySelectorAll('.card').forEach(card => {
    const data = card.dataset.search + ' ' + card.dataset.label.toLowerCase();
    card.classList.toggle('hidden', q.length > 0 && !data.includes(q));
  });
});
applyState();
</script>
</body></html>`;

  fs.writeFileSync(OUTPUT, html);
  console.error(`✅ HTML écrit → ${OUTPUT}`);
  console.error(`   Ouvre-le dans Safari : open "${OUTPUT}"`);
})().catch((e) => {
  console.error("\n💥 Crash:", e);
  process.exit(1);
});
