import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getClientIp, isRateLimitedInMemory } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_METADATA_BYTES = 2000;
const ALLOWED_EVENTS = new Set([
  "page_view",
  "cta_click",
  "whatsapp_click",
  "phone_click",
  "order_started",
  "order_contact_done",
  "order_error",
  "payment_cancelled",
  "order_submitted",
  "payment_started",
  "exit_popup_shown",
  "exit_popup_conversion",
  "lead_captured",
  "video_play",
  "faq_open",
]);

function hashUserAgent(ua: string): string {
  // Petit hash léger, non-crypto — juste pour grouper les sessions sans stocker l'UA complet
  let h = 0;
  for (let i = 0; i < ua.length; i++) {
    h = (Math.imul(31, h) + ua.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

function sanitizePath(raw: string): string {
  const [pathname, query = ""] = raw.split("#")[0].split("?", 2);
  const kept = new URLSearchParams();
  new URLSearchParams(query).forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_")) kept.set(key, value);
  });
  const qs = kept.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export async function POST(request: Request) {
  try {
    // Plafond par IP : empêche de gonfler la table analytics_events (et de
    // fausser le dashboard) en boucle. Réponse 200 silencieuse : le suivi
    // ne doit jamais produire d'erreur visible côté visiteur.
    if (isRateLimitedInMemory(`track:ip:${getClientIp(request)}`, 120, 60 * 1000)) {
      return NextResponse.json({ ok: true, dropped: true });
    }

    const body = await request.json();
    const event_name = String(body.event_name || "").slice(0, 64);
    if (!event_name || !ALLOWED_EVENTS.has(event_name)) {
      return NextResponse.json({ ok: false, error: "invalid_event" }, { status: 400 });
    }

    // Défense côté serveur (anciens navigateurs en cache, appels directs) :
    // on ne garde que le chemin + utm_*, et le referrer sans ses paramètres.
    const path = body.path ? sanitizePath(String(body.path)).slice(0, 256) : null;
    const referrer = body.referrer
      ? String(body.referrer).split(/[?#]/)[0].slice(0, 512)
      : null;
    const session_id = body.session_id ? String(body.session_id).slice(0, 64) : null;
    const ua = request.headers.get("user-agent") || "";
    const user_agent_hash = ua ? hashUserAgent(ua) : null;

    let metadata = body.metadata && typeof body.metadata === "object" ? body.metadata : {};
    const metaStr = JSON.stringify(metadata);
    if (metaStr.length > MAX_METADATA_BYTES) {
      metadata = { truncated: true };
    }

    const supabase = createServiceRoleClient();
    const { error } = await supabase.from("analytics_events").insert({
      event_name,
      path,
      referrer,
      session_id,
      user_agent_hash,
      metadata,
    });

    if (error) {
      console.error("[track] insert error", error.message);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[track] error", err);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
