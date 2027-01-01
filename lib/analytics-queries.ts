import { createServiceRoleClient } from "@/lib/supabase/server";
import { CURRENT_YEAR } from "@/lib/constants";

export type AnalyticsSummary = {
  pageviewsToday: number;
  pageviews7d: number;
  pageviews30d: number;
  uniqueSessions7d: number;
  topPages: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
  eventCounts7d: Record<string, number>;
  dailyPageviews14d: { date: string; count: number }[];
  /** Visites distinctes arrivées à chaque étape de la commande, sur 30 jours. */
  orderFunnel30d: { step: string; sessions: number }[];
  /** Commandes payées de l'édition en cours, par provenance. */
  paidBySource: { source: string; orders: number }[];
};

// Une visite compte pour une étape dès qu'elle l'a atteinte une fois.
const FUNNEL_STEPS: { step: string; event: string }[] = [
  { step: "Page de commande vue", event: "page_view" },
  { step: "Formulaire commencé", event: "order_started" },
  { step: "Coordonnées remplies", event: "order_contact_done" },
  { step: "Formulaire envoyé", event: "order_submitted" },
  { step: "Arrivée sur le paiement", event: "payment_started" },
];

// L'API Supabase renvoie au plus 1 000 lignes par requête, quel que soit
// `limit` : sans pagination, les chiffres seraient tronqués en pleine saison.
const PAGE_SIZE = 1000;
const MAX_ROWS = 100_000;

export const EMPTY_ANALYTICS: AnalyticsSummary = {
  pageviewsToday: 0,
  pageviews7d: 0,
  pageviews30d: 0,
  uniqueSessions7d: 0,
  topPages: [],
  topReferrers: [],
  eventCounts7d: {},
  dailyPageviews14d: [],
  orderFunnel30d: [],
  paidBySource: [],
};

function startOfToday(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export async function fetchAnalyticsSummary(): Promise<AnalyticsSummary> {
  const supabase = createServiceRoleClient();

  // On fetch les 30 derniers jours, on agrège côté JS
  const sinceMs30d = daysAgo(30);
  const [data, paidBySource] = await Promise.all([
    fetchEvents(supabase, sinceMs30d),
    fetchPaidBySource(supabase),
  ]);
  if (!data) return EMPTY_ANALYTICS;

  const today = new Date(startOfToday()).getTime();
  const since7d = new Date(daysAgo(7)).getTime();

  let pageviewsToday = 0;
  let pageviews7d = 0;
  let pageviews30d = 0;
  const pageCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();
  const eventCounts7d = new Map<string, number>();
  const sessions7d = new Set<string>();
  const dailyBucket = new Map<string, number>();
  const funnelSessions = FUNNEL_STEPS.map(() => new Set<string>());

  for (const row of data) {
    const ts = new Date(row.created_at as string).getTime();

    if (row.session_id && ["/commander", "/en/order", "/ar/order"].includes(row.path?.split("?")[0] ?? "")) {
      const index = FUNNEL_STEPS.findIndex((s) => s.event === row.event_name);
      if (index >= 0) funnelSessions[index].add(row.session_id);
    }

    if (row.event_name === "page_view") {
      pageviews30d++;
      // Bucket journalier : doit couvrir les 14 jours de la série (pas
      // seulement les 7 derniers), sinon la sparkline affiche 0 sur la
      // première moitié. On remplit pour tout page_view de la fenêtre
      // chargée ; la série ne lit que les 14 dernières clés (cf. plus bas).
      const day = (row.created_at as string).slice(0, 10);
      dailyBucket.set(day, (dailyBucket.get(day) || 0) + 1);
      if (ts >= since7d) {
        pageviews7d++;
        if (row.path) {
          pageCounts.set(row.path, (pageCounts.get(row.path) || 0) + 1);
        }
        if (row.referrer) {
          const host = safeHost(row.referrer);
          if (host) referrerCounts.set(host, (referrerCounts.get(host) || 0) + 1);
        }
      }
      if (ts >= today) pageviewsToday++;
    }

    if (ts >= since7d) {
      eventCounts7d.set(row.event_name, (eventCounts7d.get(row.event_name) || 0) + 1);
      if (row.session_id) sessions7d.add(row.session_id as string);
    }
  }

  // Build daily series for last 14 days
  const daily: { date: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    // UTC, comme created_at dont vient la clé des compteurs.
    d.setUTCDate(d.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    daily.push({ date: key, count: dailyBucket.get(key) || 0 });
  }

  const topPages = Array.from(pageCounts.entries())
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const topReferrers = Array.from(referrerCounts.entries())
    .map(([referrer, count]) => ({ referrer, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    pageviewsToday,
    pageviews7d,
    pageviews30d,
    uniqueSessions7d: sessions7d.size,
    topPages,
    topReferrers,
    eventCounts7d: Object.fromEntries(eventCounts7d),
    dailyPageviews14d: daily,
    orderFunnel30d: FUNNEL_STEPS.map(({ step }, i) => ({
      step,
      sessions: funnelSessions[i].size,
    })),
    paidBySource,
  };
}

type EventRow = {
  event_name: string;
  path: string | null;
  referrer: string | null;
  session_id: string | null;
  created_at: string;
};

async function fetchEvents(
  supabase: ReturnType<typeof createServiceRoleClient>,
  since: string
): Promise<EventRow[] | null> {
  const page = (from: number) =>
    supabase
      .from("analytics_events")
      .select("event_name, path, referrer, session_id, created_at", { count: "exact" })
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .order("id")
      .range(from, from + PAGE_SIZE - 1);

  const first = await page(0);
  if (first.error) return null;

  const total = Math.min(first.count ?? 0, MAX_ROWS);
  const offsets: number[] = [];
  for (let from = PAGE_SIZE; from < total; from += PAGE_SIZE) offsets.push(from);

  const rest = await Promise.all(offsets.map(page));
  if (rest.some((r) => r.error)) return null;
  return [first, ...rest].flatMap((r) => (r.data ?? []) as EventRow[]);
}

async function fetchPaidBySource(
  supabase: ReturnType<typeof createServiceRoleClient>
): Promise<{ source: string; orders: number }[]> {
  const counts = new Map<string, number>();
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("orders")
      .select("id, traffic_source")
      .eq("season", CURRENT_YEAR)
      .eq("payment_status", "paid")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) return [];
    for (const row of data) {
      const source = (row.traffic_source as string | null) ?? "inconnue";
      counts.set(source, (counts.get(source) ?? 0) + 1);
    }
    if (data.length < PAGE_SIZE) break;
  }
  return Array.from(counts, ([source, orders]) => ({ source, orders })).sort(
    (a, b) => b.orders - a.orders
  );
}

function safeHost(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}
