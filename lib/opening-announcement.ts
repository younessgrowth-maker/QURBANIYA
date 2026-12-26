import { createServiceRoleClient } from "@/lib/supabase/server";
import { getBookingPhase } from "@/lib/booking";
import { CURRENT_YEAR } from "@/lib/constants";
import { getInventory } from "@/lib/supabase/queries";

// Annonce d'ouverture de l'édition en cours, envoyée depuis /admin/waitlist.
// Deux publics : les inscrits de la liste d'attente, puis les clients des
// éditions précédentes. Une même adresse ne reçoit l'annonce qu'une fois
// (table announcement_sends), et jamais si elle s'est désinscrite.

export type Audience = "waitlist" | "clients";

export type Recipient = { email: string; prenom: string };

export const OPENING_CAMPAIGN = `ouverture-${CURRENT_YEAR}`;

type Db = ReturnType<typeof createServiceRoleClient>;

const PAGE = 1000;

async function fetchAll<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE) return rows;
  }
}

const key = (email: string) => email.trim().toLowerCase();

export async function getAudienceStatus(
  supabase: Db,
  audience: Audience
): Promise<{ total: number; alreadySent: number; unsubscribed: number; remaining: Recipient[] }> {
  const [waitlist, sends, unsubs] = await Promise.all([
    fetchAll<{ email: string; prenom: string | null }>((from, to) =>
      supabase.from("waitlist").select("email, prenom").order("created_at").range(from, to)
    ),
    fetchAll<{ email: string }>((from, to) =>
      supabase
        .from("announcement_sends")
        .select("email")
        .eq("campaign", OPENING_CAMPAIGN)
        .range(from, to)
    ),
    fetchAll<{ email: string }>((from, to) =>
      supabase.from("email_unsubscribes").select("email").range(from, to)
    ),
  ]);

  const sent = new Set(sends.map((s) => key(s.email)));
  const unsubscribed = new Set(unsubs.map((u) => key(u.email)));
  const waitlistEmails = new Set(waitlist.map((w) => key(w.email)));

  const candidates = new Map<string, Recipient>();

  if (audience === "waitlist") {
    for (const w of waitlist) {
      const k = key(w.email);
      if (!candidates.has(k)) candidates.set(k, { email: k, prenom: w.prenom ?? "" });
    }
  } else {
    const orders = await fetchAll<{ email: string; prenom: string; season: number }>((from, to) =>
      supabase
        .from("orders")
        .select("email, prenom, season")
        .eq("payment_status", "paid")
        .order("created_at")
        .range(from, to)
    );
    // Déjà client de l'édition en cours : inutile de lui annoncer l'ouverture.
    const currentClients = new Set(
      orders.filter((o) => o.season === CURRENT_YEAR).map((o) => key(o.email))
    );
    for (const o of orders) {
      if (o.season >= CURRENT_YEAR) continue;
      const k = key(o.email);
      // Les inscrits de la liste d'attente sont servis par l'autre public.
      if (currentClients.has(k) || waitlistEmails.has(k)) continue;
      candidates.set(k, { email: k, prenom: o.prenom });
    }
  }

  const all = Array.from(candidates.values());
  const remaining = all.filter((r) => !sent.has(r.email) && !unsubscribed.has(r.email));
  return {
    total: all.length,
    alreadySent: all.filter((r) => sent.has(r.email)).length,
    unsubscribed: all.filter((r) => unsubscribed.has(r.email) && !sent.has(r.email)).length,
    remaining,
  };
}

/** Les réservations sont-elles réellement ouvertes ? (date + stock) */
export async function getOpeningState(): Promise<{ open: boolean; totalSlots: number }> {
  const inventory = await getInventory(CURRENT_YEAR);
  // Supabase injoignable : on n'annonce rien.
  const open = !!inventory && getBookingPhase(inventory) === "open";
  return { open, totalSlots: inventory?.total ?? 0 };
}

export type AudienceCounts = {
  total: number;
  alreadySent: number;
  unsubscribed: number;
  remaining: number;
};

export type OpeningAnnouncementStatus = {
  open: boolean;
  year: number;
  waitlist: AudienceCounts;
  clients: AudienceCounts;
};

/** Vue d'ensemble affichée dans l'admin. */
export async function getOpeningAnnouncementStatus(supabase: Db): Promise<OpeningAnnouncementStatus> {
  const [{ open }, waitlist, clients] = await Promise.all([
    getOpeningState(),
    getAudienceStatus(supabase, "waitlist"),
    getAudienceStatus(supabase, "clients"),
  ]);
  const counts = (s: Awaited<ReturnType<typeof getAudienceStatus>>): AudienceCounts => ({
    total: s.total,
    alreadySent: s.alreadySent,
    unsubscribed: s.unsubscribed,
    remaining: s.remaining.length,
  });
  return { open, year: CURRENT_YEAR, waitlist: counts(waitlist), clients: counts(clients) };
}
