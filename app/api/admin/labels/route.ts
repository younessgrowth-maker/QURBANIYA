import { NextResponse } from "next/server";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import React from "react";
import { createServerSupabaseClient, createServiceRoleClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";
import { CURRENT_YEAR, AID_HIJRI_YEAR } from "@/lib/constants";
import { getBaseUrl } from "@/lib/utils";
import LabelsPdf from "@/lib/labels/LabelsPdf";
import { hasArabic, openLabelFont, type LabelFont } from "@/lib/labels/arabic-text";
import { expandOrderToSacrifices } from "@/lib/sacrifices";
import type { Order } from "@/types";

// PDF generation peut prendre plusieurs secondes pour 171+ commandes,
// plus le chargement de la police arabe si un nom en contient.
export const maxDuration = 60;

// Année hijri correspondant à l'Aïd al-Adha de l'année grégorienne courante.
// Aïd al-Adha 2026 = 10 Dhul Hijjah 1447.

export const dynamic = "force-dynamic";

export async function GET() {
  // Auth : admin uniquement.
  const authClient = await createServerSupabaseClient();
  const { data: { user } } = await authClient.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Fetch toutes les commandes payées de l'année, triées par N°
  // d'étiquette (attribué une fois pour toutes au paiement, migration 0031).
  const supabase = createServiceRoleClient();

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .eq("payment_status", "paid")
    // Par saison et non par année civile : une commande de l'édition N
    // passée en décembre N-1 doit figurer sur les étiquettes de N.
    .eq("season", CURRENT_YEAR)
    .order("label_number", { ascending: true });

  if (error) {
    console.error("Labels: orders fetch failed:", error);
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }

  if (!orders || orders.length === 0) {
    return NextResponse.json(
      { error: "Aucune commande payée à imprimer." },
      { status: 404 }
    );
  }

  // Fan-out commande → N sacrifices. Une commande multi-mouton génère N
  // étiquettes consécutives (12a, 12b, ...) avec niyyahs/intentions
  // distinctes lues depuis sacrifices[]. Une commande single-mouton garde
  // sa numérotation classique (12).
  const labelItems = (orders as Order[]).flatMap((order) => {
    const items = expandOrderToSacrifices(order);
    return items.map((item) => ({
      combinedLabel: item.combinedLabel,
      fullName: item.fullName,
      niyyah: item.niyyah,
      intention: item.intention,
      totalForOrder: item.quantity,
      positionInOrder: item.sacrificeIndex + 1,
    }));
  });

  const logoUrl = `${getBaseUrl()}/logos/export/qurbaniya-symbol-1024.png`;
  const hijriYear = AID_HIJRI_YEAR;

  // ─── Pré-télécharger le logo en data-URL pour éviter 271 fetch HTTPS ──
  // Avec ~270 étiquettes, React-PDF re-fetch l'image à chaque page si la
  // src est une URL externe — coût TLS + latence × N → timeout 60s Vercel
  // quasi garanti à l'approche de l'Aïd. En base64 inline, le rendu est
  // ~5× plus rapide et déterministe.
  let logoSrc: string = logoUrl;
  try {
    const logoResp = await fetch(logoUrl, { cache: "force-cache" });
    if (logoResp.ok) {
      const logoBuf = Buffer.from(await logoResp.arrayBuffer());
      const contentType = logoResp.headers.get("content-type") ?? "image/png";
      logoSrc = `data:${contentType};base64,${logoBuf.toString("base64")}`;
    } else {
      console.warn("[labels] logo prefetch returned", logoResp.status, "— fallback URL");
    }
  } catch (logoErr) {
    console.warn("[labels] logo prefetch failed, falling back to URL:", logoErr);
  }

  // Sans la police, un nom arabe sortirait illisible : mieux vaut une erreur.
  let arabicFont: LabelFont | null = null;
  if (labelItems.some((item) => hasArabic(`${item.niyyah} ${item.fullName}`))) {
    try {
      const res = await fetch(`${getBaseUrl()}/fonts/NotoNaskhArabic.ttf`, { cache: "force-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      arabicFont = openLabelFont(Buffer.from(await res.arrayBuffer()));
    } catch (fontErr) {
      console.error("[labels] arabic font failed:", fontErr);
      return NextResponse.json(
        { error: "Police arabe indisponible : réessayez dans quelques instants." },
        { status: 500 }
      );
    }
  }

  // renderToBuffer (vs renderToStream) attend que tout le PDF soit généré
  // avant de retourner — permet un try/catch propre. Avec renderToStream,
  // si Font.register échoue async, le stream se ferme silencieusement et
  // le client reçoit un fichier vide (bug constaté en prod le 2026-05-23).
  let buffer: Buffer;
  try {
    buffer = await renderToBuffer(
      React.createElement(LabelsPdf, {
        items: labelItems,
        logoUrl: logoSrc,
        year: CURRENT_YEAR,
        hijriYear,
        arabicFont,
      }) as React.ReactElement<DocumentProps>
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown";
    console.error("[labels] renderToBuffer failed:", msg, e);
    return NextResponse.json(
      { error: `PDF generation failed: ${msg}` },
      { status: 500 }
    );
  }

  if (!buffer || buffer.length === 0) {
    console.error("[labels] renderToBuffer returned empty buffer");
    return NextResponse.json(
      { error: "PDF buffer is empty" },
      { status: 500 }
    );
  }

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(buffer.length),
      "Content-Disposition": `attachment; filename="etiquettes-qurbaniya-${CURRENT_YEAR}.pdf"`,
    },
  });
}
