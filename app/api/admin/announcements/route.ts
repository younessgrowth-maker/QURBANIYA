import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient, createServiceRoleClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";
import { announcementEmail, sendAnnouncement } from "@/lib/resend";
import {
  ANNOUNCEMENT_KINDS,
  campaignKey,
  getAnnouncementsStatus,
  getAudienceStatus,
  getOpeningState,
  isInSendWindow,
} from "@/lib/announcements";

// Annonce d'ouverture et rappels de l'édition en cours (admin uniquement).
//   GET  → pour chaque message, état des deux publics et ventes obtenues
//   GET ?kind=…&preview=waitlist|clients → le message tel qu'il sera reçu (HTML)
//   POST → { kind, audience, mode: "test" }  envoie un seul email à l'admin connecté
//          { kind, audience, mode: "send" }  envoie un lot, à rappeler tant qu'il reste
// L'envoi réel est refusé si les réservations ne sont pas ouvertes, ou si le
// rappel est hors de sa période (cf. lib/announcements).

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BATCH_SIZE = 25;
// Resend accepte 2 requêtes par seconde.
const DELAY_MS = 550;

const kindSchema = z.enum(ANNOUNCEMENT_KINDS);

const schema = z.object({
  kind: kindSchema,
  audience: z.enum(["waitlist", "clients"]),
  mode: z.enum(["test", "send"]),
});

async function requireAdminUser() {
  const authClient = await createServerSupabaseClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();
  return user && isAdminEmail(user.email) ? user : null;
}

export async function GET(req: NextRequest) {
  const user = await requireAdminUser();
  if (!user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const preview = req.nextUrl.searchParams.get("preview");
  if (preview === "waitlist" || preview === "clients") {
    const kind = kindSchema.safeParse(req.nextUrl.searchParams.get("kind"));
    if (!kind.success) {
      return NextResponse.json({ error: "Invalid kind" }, { status: 400 });
    }
    const { totalSlots } = await getOpeningState();
    const { html } = announcementEmail({
      kind: kind.data,
      email: user.email,
      prenom: "Prénom",
      audience: preview,
      totalSlots,
    });
    return new NextResponse(html, {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  }

  const supabase = createServiceRoleClient();
  try {
    return NextResponse.json(await getAnnouncementsStatus(supabase));
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = await requireAdminUser();
  if (!user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  const { kind, audience } = parsed.data;
  const campaign = campaignKey(kind);
  const { open, totalSlots } = await getOpeningState();

  if (parsed.data.mode === "test") {
    try {
      const result = await sendAnnouncement({
        kind,
        email: user.email,
        prenom: "",
        audience,
        totalSlots,
      });
      if (!result) {
        return NextResponse.json(
          { error: "Votre adresse est désinscrite des emails : envoi d'essai impossible." },
          { status: 400 }
        );
      }
      return NextResponse.json({ ok: true, sent_to: user.email });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return NextResponse.json({ error: msg }, { status: 500 });
    }
  }

  if (!open) {
    return NextResponse.json(
      { error: "Les réservations ne sont pas ouvertes : le message ne peut pas partir." },
      { status: 409 }
    );
  }
  if (!isInSendWindow(kind)) {
    return NextResponse.json(
      { error: "Ce rappel est hors de sa période d'envoi." },
      { status: 409 }
    );
  }

  const supabase = createServiceRoleClient();
  let status;
  try {
    status = await getAudienceStatus(supabase, kind, audience);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }

  const batch = status.remaining.slice(0, BATCH_SIZE);
  let sent = 0;
  let skipped = 0;
  const failures: string[] = [];

  for (const [i, recipient] of batch.entries()) {
    if (i > 0) await new Promise((r) => setTimeout(r, DELAY_MS));

    // Réservation AVANT l'envoi : la clé primaire empêche un double envoi si
    // deux lots tournent en même temps.
    const { error: reserveError } = await supabase.from("announcement_sends").insert({
      campaign,
      email: recipient.email,
      audience,
    });
    if (reserveError) {
      // 23505 = déjà réservé par un autre lot.
      if (reserveError.code !== "23505") failures.push(reserveError.message);
      skipped += 1;
      continue;
    }

    try {
      const result = await sendAnnouncement({ ...recipient, kind, audience, totalSlots });
      if (!result) {
        // Désinscrit entre-temps : on libère la réservation.
        await supabase
          .from("announcement_sends")
          .delete()
          .eq("campaign", campaign)
          .eq("email", recipient.email);
        skipped += 1;
        continue;
      }
      sent += 1;
      if (audience === "waitlist") {
        await supabase
          .from("waitlist")
          .update({ notified_at: new Date().toISOString() })
          .ilike("email", recipient.email.replace(/[\\%_]/g, "\\$&"))
          .is("notified_at", null);
      }
    } catch (e) {
      // Échec d'envoi : on libère pour qu'un prochain lot réessaie.
      await supabase
        .from("announcement_sends")
        .delete()
        .eq("campaign", campaign)
        .eq("email", recipient.email);
      failures.push(e instanceof Error ? e.message : String(e));
    }
  }

  return NextResponse.json({
    ok: true,
    sent,
    skipped,
    failed: failures.length,
    first_error: failures[0] ?? null,
    remaining: Math.max(0, status.remaining.length - sent - skipped),
  });
}
