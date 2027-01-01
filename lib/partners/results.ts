import type { SupabaseClient } from "@supabase/supabase-js";
import { CURRENT_YEAR } from "@/lib/constants";
import { PARTNER_KINDS, type PartnerKind } from "./link";

export type PartnerResult = { kind: PartnerKind; slug: string; signups: number; orders: number; sheep: number };

const PAGE = 1000;

/** Inscriptions et commandes payées de l'édition, par partenaire. */
export async function getPartnerResults(supabase: SupabaseClient): Promise<PartnerResult[]> {
  const kinds = Object.keys(PARTNER_KINDS);
  const results = new Map<string, PartnerResult>();
  const entry = (kind: PartnerKind, slug: string | null) => {
    const key = `${kind} ${slug ?? ""}`;
    const found = results.get(key) ?? { kind, slug: slug ?? "sans nom", signups: 0, orders: 0, sheep: 0 };
    results.set(key, found);
    return found;
  };

  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("orders")
      .select("traffic_source, traffic_campaign, quantity")
      .eq("season", CURRENT_YEAR)
      .eq("payment_status", "paid")
      .in("traffic_source", kinds)
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    for (const row of data) {
      const r = entry(row.traffic_source, row.traffic_campaign);
      r.orders += 1;
      r.sheep += row.quantity ?? 1;
    }
    if (data.length < PAGE) break;
  }
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("waitlist")
      .select("traffic_source, traffic_campaign")
      .eq("year", CURRENT_YEAR)
      .in("traffic_source", kinds)
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    for (const row of data) entry(row.traffic_source, row.traffic_campaign).signups += 1;
    if (data.length < PAGE) break;
  }
  return [...results.values()].sort((a, b) => b.sheep - a.sheep || b.signups - a.signups);
}
