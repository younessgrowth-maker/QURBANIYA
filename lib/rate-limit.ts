import type { NextRequest } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";

// ─── Limite de débit persistante (table Supabase `rate_limit_hits`) ───────
// Les anciennes limites vivaient dans une Map en mémoire : sur Vercel,
// chaque instance serverless a la sienne, donc la limite réelle était
// « N par instance » et se contournait sans effort. Ici le compteur est
// partagé par toutes les instances.
//
// Fail-open : si la table n'existe pas encore (migration 0026 non
// appliquée) ou si Supabase est injoignable, on laisse passer et on retombe
// sur un compteur en mémoire. Une panne du limiteur ne doit jamais bloquer
// une vente.

const memory = new Map<string, number[]>();

function memoryLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (memory.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  memory.set(key, recent);
  if (memory.size > 5000) {
    Array.from(memory.entries()).forEach(([k, ts]) => {
      if (ts.every((t) => now - t >= windowMs)) memory.delete(k);
    });
  }
  return recent.length > max;
}

/**
 * Limite en mémoire seulement (par instance). Pour les endpoints à fort
 * volume où une écriture en base par appel coûterait plus que l'abus
 * qu'elle empêche (ex. /api/track). Approximative par nature.
 */
export function isRateLimitedInMemory(key: string, max: number, windowMs: number): boolean {
  return memoryLimited(key.toLowerCase().slice(0, 200), max, windowMs);
}

export function getClientIp(req: NextRequest | Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Enregistre une tentative pour `key` et indique si la limite est dépassée.
 * `key` : préfixer par l'usage, ex. `video:ip:1.2.3.4` ou `video:email:a@b.c`.
 */
export async function isRateLimited(
  key: string,
  max: number,
  windowMs: number
): Promise<boolean> {
  const k = key.toLowerCase().slice(0, 200);
  try {
    const supabase = createServiceRoleClient();
    const { error: insertError } = await supabase
      .from("rate_limit_hits")
      .insert({ key: k });
    if (insertError) throw insertError;

    const since = new Date(Date.now() - windowMs).toISOString();
    const { count, error: countError } = await supabase
      .from("rate_limit_hits")
      .select("id", { count: "exact", head: true })
      .eq("key", k)
      .gte("created_at", since);
    if (countError) throw countError;

    // Purge opportuniste (~1 appel sur 50) des lignes de plus de 24 h.
    if (Math.random() < 0.02) {
      const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      await supabase.from("rate_limit_hits").delete().lt("created_at", cutoff);
    }

    return (count ?? 0) > max;
  } catch {
    return memoryLimited(k, max, windowMs);
  }
}
