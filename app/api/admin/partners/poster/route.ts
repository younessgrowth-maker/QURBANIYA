import React from "react";
import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import { isAdminEmail } from "@/lib/admin";
import PosterPdf, { type PosterVariant } from "@/lib/partners/PosterPdf";
import { isPartnerKind, partnerSlug, partnerUrl } from "@/lib/partners/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

async function asset(path: string, type: string): Promise<string> {
  const res = await fetch(`${getBaseUrl()}${path}`, { cache: "force-cache" });
  if (!res.ok) throw new Error(`${path} : HTTP ${res.status}`);
  return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
}

// Affiche A4 d'un partenaire, avec le QR code de son propre lien.
export async function GET(req: NextRequest) {
  const authClient = await createServerSupabaseClient();
  const { data: { user } } = await authClient.auth.getUser();
  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const kind = req.nextUrl.searchParams.get("kind");
  const slug = partnerSlug(req.nextUrl.searchParams.get("name") ?? "");
  if (!isPartnerKind(kind) || !slug) {
    return NextResponse.json({ error: "Indiquez le type et le nom du partenaire." }, { status: 400 });
  }

  try {
    const [playfair, inter, interBold, photo] = await Promise.all([
      asset("/fonts/PlayfairDisplay-Bold.ttf", "font/ttf"),
      asset("/fonts/Inter-Regular.ttf", "font/ttf"),
      asset("/fonts/Inter-Bold.ttf", "font/ttf"),
      asset("/images/troupeau-madagascar.jpg", "image/jpeg"),
    ]);
    const buffer = await renderToBuffer(
      React.createElement(PosterPdf, {
        url: partnerUrl(kind, slug),
        assets: { playfair, inter, interBold, photo },
        variant: Number(req.nextUrl.searchParams.get("v") ?? 1) as PosterVariant,
      }) as React.ReactElement<DocumentProps>
    );
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="affiche-qurbaniya-${slug}.pdf"`,
      },
    });
  } catch (e) {
    console.error("[poster] failed:", e);
    return NextResponse.json({ error: "L'affiche n'a pas pu être créée. Réessayez dans un instant." }, { status: 500 });
  }
}
