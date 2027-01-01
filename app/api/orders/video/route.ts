import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { parseOrderReference, escapeLike, orderRef } from "@/lib/utils";
import { expandOrderToSacrifices } from "@/lib/sacrifices";
import { buildOrderSteps } from "@/lib/order-status";
import { parseLocale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { readVideoCode } from "@/lib/video-link";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import type { Translate } from "@/lib/translate";
import type { Order } from "@/types";

// ─── Recherche publique de la vidéo nominative ────────────────────────────
// Le client saisit son email + son numéro de commande (QRB-<saison>-XXXXXXXX) et
// récupère, sans authentification, les URL signées de ses vidéos de sacrifice.
//
// Sécurité (page publique exposant une donnée perso forte = vidéo nominative) :
//   1. Double facteur : email ET préfixe uuid (8 hex ≈ 4,3 milliards de combos)
//      doivent matcher la MÊME commande → non énumérable.
//   2. Réponse générique en cas d'échec : on ne révèle jamais si l'email
//      existe ou si seul le numéro est faux.
//   3. Limite de débit par IP et par email (compteur partagé en base).
//   4. URL signées à TTL court (2h) — bien plus court que les liens email/WA
//      (90j) : si l'URL fuite depuis cette page publique, l'exposition est
//      limitée.

const SIGNED_URL_TTL_SECONDS = 2 * 60 * 60; // 2h

/* ── Limites de débit (persistantes, cf. lib/rate-limit.ts) ──
   Par IP : freine un script naïf. Par email : c'est la vraie protection,
   car un attaquant qui change d'IP à chaque essai reste plafonné sur
   l'email qu'il vise. */
const WINDOW_IP_MS = 10 * 60 * 1000;
const MAX_PER_IP = 15;
const WINDOW_EMAIL_MS = 60 * 60 * 1000;
const MAX_PER_EMAIL = 10;

// Les confirmations envoyées jusqu'à l'édition 2026 portaient une référence
// à 4 caractères (16 bits). On continue de l'accepter pour ces commandes-là,
// mais plus pour les suivantes, qui ont toujours eu 8 caractères.
const LEGACY_SHORT_REF_LAST_SEASON = 2026;

// Réponse générique « introuvable » — volontairement identique que l'email
// soit inconnu ou le numéro faux (anti-énumération).
const NOT_FOUND = (t: Translate) =>
  NextResponse.json(
    {
      status: "not_found",
      message: t(
        "Aucune commande ne correspond à cet email et ce numéro. Vérifiez votre saisie ou contactez-nous sur WhatsApp."
      ),
    },
    { status: 404 }
  );

const RATE_LIMITED = (t: Translate) =>
  NextResponse.json(
    {
      status: "rate_limited",
      message: t("Trop de tentatives. Réessayez dans quelques minutes."),
    },
    { status: 429 }
  );

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const locale = parseLocale(body?.locale);
  const t = getT(locale);
  try {
    if (await isRateLimited(`video:ip:${getClientIp(req)}`, MAX_PER_IP, WINDOW_IP_MS)) {
      return RATE_LIMITED(t);
    }

    // Lien personnel du message WhatsApp : code signé, sans saisie.
    const codeOrderId = typeof body?.code === "string" ? readVideoCode(body.code) : null;

    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const refHex = parseOrderReference(
      typeof body?.reference === "string" ? body.reference : ""
    );

    // Email plausible + référence exploitable. Sinon réponse générique.
    if (!codeOrderId && (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !refHex)) {
      return NOT_FOUND(t);
    }

    if (!codeOrderId && (await isRateLimited(`video:email:${email}`, MAX_PER_EMAIL, WINDOW_EMAIL_MS))) {
      return RATE_LIMITED(t);
    }

    const supabase = createServiceRoleClient();

    // Toutes les commandes de cet email (en pratique 1-3). On matche le préfixe
    // uuid en JS plutôt qu'en SQL (PostgREST ne filtre pas un préfixe de uuid
    // proprement) — le volume par email est négligeable.
    const query = supabase.from("orders").select("*");
    const { data: rows, error } = await (codeOrderId
      ? query.eq("id", codeOrderId)
      : query.ilike("email", escapeLike(email)));

    if (error) {
      console.error("Video lookup query failed:", error.code, error.message);
      return NextResponse.json(
        { status: "error", message: t("Erreur technique. Réessayez plus tard.") },
        { status: 500 }
      );
    }

    const order = (rows as Order[] | null)?.find((o) => {
      if (codeOrderId) return true;
      if (!refHex) return false;
      if (refHex.length < 8 && (o.season ?? 2026) > LEGACY_SHORT_REF_LAST_SEASON) {
        return false;
      }
      return o.id.replace(/-/g, "").toLowerCase().startsWith(refHex);
    });

    if (!order) return NOT_FOUND(t);

    // Vidéo prête = commande payée ET toutes les vidéos uploadées.
    const items = expandOrderToSacrifices(order);
    const allReady =
      order.payment_status === "paid" &&
      items.length > 0 &&
      items.every((it) => it.videoPath);

    // Pas encore prête (non réglée OU vidéos pas toutes uploadées) → on
    // renvoie le suivi de commande (même timeline que /ma-commande) plutôt
    // qu'un simple message, pour que le client voie où en est sa commande.
    if (!allReady) {
      return NextResponse.json({
        status: "tracking",
        prenom: order.prenom,
        reference: orderRef(order.id, order.season),
        orderId: order.id,
        steps: buildOrderSteps(order, new Date(), locale),
      });
    }

    // Génère une URL signée courte par sacrifice.
    // - `url`         : lecture inline (<video>) — pas de Content-Disposition.
    // - `downloadUrl` : même URL + `&download=<nom>`. Le param `download` ne
    //   fait PAS partie du token signé : Supabase Storage répond alors avec
    //   `Content-Disposition: attachment`, ce qui force le téléchargement
    //   même en cross-origin (l'attribut HTML `download` est ignoré entre
    //   qurbaniya.fr et supabase.co).
    const videos: Array<{ niyyah: string; url: string; downloadUrl: string }> = [];
    let idx = 0;
    for (const it of items) {
      idx += 1;
      if (!it.videoPath) continue;
      const { data: signed, error: signError } = await supabase.storage
        .from("sacrifice-videos")
        .createSignedUrl(it.videoPath, SIGNED_URL_TTL_SECONDS);
      if (signError || !signed) {
        console.error("Signed URL failed:", it.videoPath, signError);
        return NextResponse.json(
          { status: "error", message: t("Erreur lors de la préparation de la vidéo.") },
          { status: 500 }
        );
      }
      const ext = (it.videoPath.split(".").pop() || "mp4").toLowerCase();
      const slug =
        (it.niyyah || order.prenom)
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "") // retire les accents
          .replace(/[^a-zA-Z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .toLowerCase() || "sacrifice";
      const filename = `qurbaniya-${slug}${items.length > 1 ? `-${idx}` : ""}.${ext}`;
      const downloadUrl = `${signed.signedUrl}&download=${encodeURIComponent(filename)}`;
      videos.push({ niyyah: it.niyyah, url: signed.signedUrl, downloadUrl });
    }

    return NextResponse.json({
      status: "ready",
      prenom: order.prenom,
      reference: orderRef(order.id, order.season),
      videos,
    });
  } catch (e) {
    console.error("Video lookup error:", e instanceof Error ? e.message : "unknown");
    return NextResponse.json(
      { status: "error", message: t("Erreur technique. Réessayez plus tard.") },
      { status: 500 }
    );
  }
}
