import { createServiceRoleClient } from "@/lib/supabase/server";
import { getBookingPhase } from "@/lib/booking";
import { CURRENT_YEAR, daysUntilAidParis } from "@/lib/constants";
import { hasFullJourney, parseLocale, sourceLocale, type Locale } from "@/lib/i18n";
import { getInventory } from "@/lib/supabase/queries";

// Annonces de l'édition en cours, envoyées à la main depuis /admin/waitlist :
// l'ouverture des réservations, puis trois rappels avant l'Aïd.
// Deux publics : les inscrits de la liste d'attente, puis les clients des
// éditions précédentes. Une même adresse ne reçoit chaque message qu'une fois
// (table announcement_sends), jamais si elle s'est désinscrite, et jamais si
// elle a déjà commandé pour l'édition en cours.

export type Audience = "waitlist" | "clients";

export const ANNOUNCEMENT_KINDS = ["ouverture", "rappel-j30", "rappel-j10", "rappel-j3"] as const;
export type AnnouncementKind = (typeof ANNOUNCEMENT_KINDS)[number];

export type Recipient = { email: string; prenom: string; locale: Locale };

/** Clé d'anti-doublon, reprise comme utm_campaign dans les liens de l'email. */
export const campaignKey = (kind: AnnouncementKind) => `${kind}-${CURRENT_YEAR}`;

// Jours avant l'Aïd (heure de Paris) pendant lesquels chaque rappel peut partir.
// Les fenêtres ne se chevauchent pas : impossible d'envoyer deux rappels le
// même jour, ni un rappel dont le texte ne serait plus vrai.
const REMINDER_WINDOWS: Record<Exclude<AnnouncementKind, "ouverture">, { from: number; to: number }> = {
  "rappel-j30": { from: 30, to: 15 },
  "rappel-j10": { from: 10, to: 4 },
  "rappel-j3": { from: 3, to: 1 },
};

/** null = pas de fenêtre : l'ouverture dépend seulement de l'état du site. */
export function getSendWindow(kind: AnnouncementKind): { from: number; to: number } | null {
  return kind === "ouverture" ? null : REMINDER_WINDOWS[kind];
}

export function isInSendWindow(kind: AnnouncementKind, now: Date = new Date()): boolean {
  const window = getSendWindow(kind);
  if (!window) return true;
  const days = daysUntilAidParis(now);
  return days <= window.from && days >= window.to;
}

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

type AudienceData = {
  waitlist: { email: string; prenom: string | null; source: string | null }[];
  sends: { campaign: string; email: string }[];
  unsubscribed: Set<string>;
  orders: { email: string; prenom: string; season: number; payment_status: string; locale: string }[];
};

async function loadAudienceData(supabase: Db): Promise<AudienceData> {
  const [waitlist, sends, unsubs, orders] = await Promise.all([
    fetchAll<AudienceData["waitlist"][number]>((from, to) =>
      supabase.from("waitlist").select("email, prenom, source").order("created_at").order("id").range(from, to)
    ),
    fetchAll<AudienceData["sends"][number]>((from, to) =>
      supabase
        .from("announcement_sends")
        .select("campaign, email")
        .in("campaign", ANNOUNCEMENT_KINDS.map(campaignKey))
        .order("campaign")
        .order("email")
        .range(from, to)
    ),
    fetchAll<{ email: string }>((from, to) =>
      supabase.from("email_unsubscribes").select("email").order("email").range(from, to)
    ),
    fetchAll<AudienceData["orders"][number]>((from, to) =>
      supabase
        .from("orders")
        .select("email, prenom, season, payment_status, locale")
        .in("payment_status", ["paid", "refunded"])
        .order("created_at")
        .order("id")
        .range(from, to)
    ),
  ]);
  return { waitlist, sends, orders, unsubscribed: new Set(unsubs.map((u) => key(u.email))) };
}

type AudienceStatus = {
  total: number;
  alreadySent: number;
  unsubscribed: number;
  remaining: Recipient[];
};

function computeAudience(data: AudienceData, kind: AnnouncementKind, audience: Audience): AudienceStatus {
  const campaign = campaignKey(kind);
  const sent = new Set(data.sends.filter((s) => s.campaign === campaign).map((s) => key(s.email)));
  const waitlistEmails = new Set(data.waitlist.map((w) => key(w.email)));
  // A déjà commandé pour l'édition en cours (ou vient d'être remboursé) :
  // on ne lui demande pas de réserver.
  const currentClients = new Set(
    data.orders.filter((o) => o.season === CURRENT_YEAR).map((o) => key(o.email))
  );

  const candidates = new Map<string, Recipient>();
  if (audience === "waitlist") {
    for (const w of data.waitlist) {
      const k = key(w.email);
      if (currentClients.has(k) || candidates.has(k)) continue;
      candidates.set(k, { email: k, prenom: w.prenom ?? "", locale: sourceLocale(w.source) });
    }
  } else {
    for (const o of data.orders) {
      if (o.season >= CURRENT_YEAR || o.payment_status !== "paid") continue;
      const k = key(o.email);
      // Les inscrits de la liste d'attente sont servis par l'autre public.
      if (currentClients.has(k) || waitlistEmails.has(k)) continue;
      const locale = parseLocale(o.locale);
      candidates.set(k, { email: k, prenom: o.prenom, locale: hasFullJourney(locale) ? locale : "fr" });
    }
  }

  const all = Array.from(candidates.values());
  return {
    total: all.length,
    alreadySent: all.filter((r) => sent.has(r.email)).length,
    unsubscribed: all.filter((r) => data.unsubscribed.has(r.email) && !sent.has(r.email)).length,
    remaining: all.filter((r) => !sent.has(r.email) && !data.unsubscribed.has(r.email)),
  };
}

export async function getAudienceStatus(
  supabase: Db,
  kind: AnnouncementKind,
  audience: Audience
): Promise<AudienceStatus> {
  return computeAudience(await loadAudienceData(supabase), kind, audience);
}

/** Les réservations sont-elles réellement ouvertes ? (date + stock) */
export async function getOpeningState(): Promise<{ open: boolean; totalSlots: number }> {
  const inventory = await getInventory(CURRENT_YEAR);
  // Supabase injoignable : on n'annonce rien.
  const open = !!inventory && getBookingPhase(inventory) === "open";
  return { open, totalSlots: inventory?.total ?? 0 };
}

/** Commandes payées arrivées par le lien de chaque email. */
async function fetchSales(supabase: Db): Promise<Map<string, { orders: number; sheep: number }>> {
  const rows = await fetchAll<{ traffic_campaign: string | null; quantity: number | null }>((from, to) =>
    supabase
      .from("orders")
      .select("traffic_campaign, quantity")
      .eq("season", CURRENT_YEAR)
      .eq("payment_status", "paid")
      .eq("traffic_source", "email")
      .in("traffic_campaign", ANNOUNCEMENT_KINDS.map(campaignKey))
      .order("id")
      .range(from, to)
  );
  const sales = new Map<string, { orders: number; sheep: number }>();
  for (const row of rows) {
    if (!row.traffic_campaign) continue;
    const s = sales.get(row.traffic_campaign) ?? { orders: 0, sheep: 0 };
    sales.set(row.traffic_campaign, { orders: s.orders + 1, sheep: s.sheep + (row.quantity ?? 1) });
  }
  return sales;
}

export type AudienceCounts = {
  total: number;
  alreadySent: number;
  unsubscribed: number;
  remaining: number;
};

export type AnnouncementStatus = {
  kind: AnnouncementKind;
  window: { from: number; to: number } | null;
  inWindow: boolean;
  sales: { orders: number; sheep: number };
  waitlist: AudienceCounts;
  clients: AudienceCounts;
};

export type AnnouncementsStatus = {
  open: boolean;
  year: number;
  announcements: AnnouncementStatus[];
};

/** Vue d'ensemble affichée dans l'admin. */
export async function getAnnouncementsStatus(supabase: Db): Promise<AnnouncementsStatus> {
  const [{ open }, data, sales] = await Promise.all([
    getOpeningState(),
    loadAudienceData(supabase),
    fetchSales(supabase),
  ]);
  const counts = (kind: AnnouncementKind, audience: Audience): AudienceCounts => {
    const s = computeAudience(data, kind, audience);
    return { ...s, remaining: s.remaining.length };
  };
  return {
    open,
    year: CURRENT_YEAR,
    announcements: ANNOUNCEMENT_KINDS.map((kind) => ({
      kind,
      window: getSendWindow(kind),
      inWindow: isInSendWindow(kind),
      sales: sales.get(campaignKey(kind)) ?? { orders: 0, sheep: 0 },
      waitlist: counts(kind, "waitlist"),
      clients: counts(kind, "clients"),
    })),
  };
}
