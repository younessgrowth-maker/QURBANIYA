import { after, NextResponse } from "next/server";
import { z } from "zod";
import { latinDigits } from "@/lib/utils";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { CURRENT_YEAR } from "@/lib/constants";
import { getBookingPhase, waitlistYear } from "@/lib/booking";
import { getInventory } from "@/lib/supabase/queries";
import { escapeLike } from "@/lib/utils";
import { cleanSourceValue } from "@/lib/traffic-source";
import { sourceLocale } from "@/lib/i18n";
import { sendWaitlistConfirmation } from "@/lib/resend";
import { alertAdmins } from "@/lib/alerts";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

// ─── Inscription liste d'attente "stock complet" ─────────────────────────
// Appelé depuis SoldOutPanel (rendu sur /commander quand l'inventaire est
// fermé/épuisé). On capture juste de quoi recontacter le visiteur si le
// fournisseur libère des places (debloque 100 moutons, p.ex.).
//
// Dédup : si (year, email) existe déjà → 200 silencieux, on ne plante pas
// l'UX et on évite les doublons.
//
// Une nouvelle inscription reçoit un email de confirmation, après la réponse :
// un échec d'envoi ne fait jamais échouer l'inscription.

const schema = z.object({
  prenom: z.string().trim().min(1).max(80),
  email: z.string().trim().toLowerCase().email().max(160),
  telephone: z
    .string()
    .trim()
    .max(40)
    .overwrite(latinDigits)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  source: z.string().trim().max(40).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    if (await isRateLimited(`waitlist:ip:${getClientIp(req)}`, 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        { ok: false, error: "Trop de tentatives. Réessayez dans quelques minutes." },
        { status: 429 }
      );
    }

    const supabase = createServiceRoleClient();

    // Édition en cours tant qu'elle n'a pas ouvert, édition suivante une fois
    // complète ou close : même règle que les libellés du site (lib/booking).
    const phase = getBookingPhase(await getInventory(CURRENT_YEAR));
    const targetYear = waitlistYear(phase);

    // Dédup soft : on regarde si on a déjà cet email pour l'année en cours
    const { data: existing } = await supabase
      .from("waitlist")
      .select("id")
      .in("year", [CURRENT_YEAR, targetYear])
      .ilike("email", escapeLike(data.email))
      .limit(1)
      .maybeSingle();

    // Réponse identique que l'email soit déjà inscrit ou non : sinon
    // l'endpoint permettrait de tester si une adresse est sur la liste.
    if (existing) {
      return NextResponse.json({ ok: true });
    }

    const { error } = await supabase.from("waitlist").insert({
      year: targetYear,
      prenom: data.prenom,
      email: data.email,
      telephone: data.telephone ?? null,
      source: data.source ?? "commander",
      traffic_source: cleanSourceValue(body?.traffic?.source),
      traffic_campaign: cleanSourceValue(body?.traffic?.campaign),
    });

    if (error) {
      console.error("waitlist insert failed", error);
      return NextResponse.json(
        { ok: false, error: "Erreur d'enregistrement. Réessayez dans quelques instants." },
        { status: 500 }
      );
    }

    after(async () => {
      try {
        await sendWaitlistConfirmation({
          email: data.email,
          prenom: data.prenom,
          year: targetYear,
          upcoming: phase === "upcoming",
          locale: sourceLocale(data.source),
        });
      } catch (e) {
        const reason = e instanceof Error ? e.message.slice(0, 200) : "erreur inconnue";
        console.error("Waitlist confirmation email failed:", reason);
        await alertAdmins({
          key: `waitlist-confirmation:${new Date().toISOString().slice(0, 10)}`,
          title: "Confirmations d'inscription non envoyées",
          detail: `Au moins une personne inscrite à la liste d'attente aujourd'hui n'a pas reçu son email de confirmation. L'inscription est bien enregistrée. Erreur : ${reason}`,
          action: "Vérifiez le quota et l'état des envois dans Resend.",
        });
      }
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: "Vérifiez votre prénom et votre email." },
        { status: 400 }
      );
    }
    console.error("waitlist route exception", e);
    return NextResponse.json({ ok: false, error: "Erreur serveur." }, { status: 500 });
  }
}
