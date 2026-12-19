import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { sanitizeReferralCode } from "@/lib/referral";
import { computeSelfPromo, hasRedeemedSelfPromo } from "@/lib/self-promo";
import { CURRENT_YEAR } from "@/lib/constants";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

// Endpoint public : vérifie, pour affichage immédiat sur /commander, si le
// code saisi donne droit à l'avoir des parrains 2026. Seul le propriétaire
// du code y a droit, une fois, s'il a parrainé au moins un client payant en
// 2026. Ne révèle jamais d'email ni de téléphone.

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("code");
  const code = sanitizeReferralCode(raw);
  const email = req.nextUrl.searchParams.get("email")?.trim().toLowerCase() || null;

  if (!code) {
    return NextResponse.json(
      { valid: false, reason: "format" },
      { status: 200 }
    );
  }

  // Freine l'énumération des codes (6 caractères) et le test d'emails.
  if (await isRateLimited(`refval:ip:${getClientIp(req)}`, 60, 10 * 60 * 1000)) {
    return NextResponse.json({ valid: false, reason: "rate_limited" }, { status: 429 });
  }

  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("orders")
    .select("payment_status, email")
    .eq("referral_code", code)
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json(
      { valid: false, reason: "not_found" },
      { status: 200 }
    );
  }

  if (data.payment_status !== "paid") {
    return NextResponse.json({ valid: false, reason: "not_found" }, { status: 200 });
  }

  // L'avoir n'est accordé qu'au propriétaire du code : sans email, ou avec
  // l'email de quelqu'un d'autre, le code ne donne droit à rien.
  if (!email || data.email?.toLowerCase() !== email) {
    return NextResponse.json({ valid: false, reason: "not_owner" }, { status: 200 });
  }

  const promo = await computeSelfPromo(supabase, email, CURRENT_YEAR);
  if (promo.amountEur <= 0) {
    return NextResponse.json({ valid: false, reason: "not_eligible" }, { status: 200 });
  }
  if (await hasRedeemedSelfPromo(supabase, email, CURRENT_YEAR)) {
    return NextResponse.json({ valid: false, reason: "already_used" }, { status: 200 });
  }
  return NextResponse.json({ valid: true, discountEur: promo.amountEur });
}
