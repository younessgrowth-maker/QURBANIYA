import { AID_DATE_CONFIRMED, CURRENT_YEAR, daysUntilAidParis, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import type { createServiceRoleClient } from "@/lib/supabase/server";
import type { Order } from "@/types";

// Messages de suivi aux clients de l'édition en cours, envoyés à la main depuis
// /admin/messages. Ils informent, sans rien vendre. Chaque commande payée
// reçoit chaque message une seule fois (table order_message_sends).
// Le rappel J-7 reste automatique (cron aid-reminder).

export const ORDER_MESSAGE_KINDS = [
  "verification-nom",
  "date-confirmee",
  "debut-sacrifices",
  "video-en-attente",
] as const;
export type OrderMessageKind = (typeof ORDER_MESSAGE_KINDS)[number];

// Jours avant l'Aïd (heure de Paris, négatif = après) où chaque message est vrai
// et utile. Hors de cette période, l'envoi est refusé.
export const MESSAGE_WINDOWS: Record<OrderMessageKind, { from: number; to: number }> = {
  "verification-nom": { from: 25, to: 10 },
  "date-confirmee": { from: 14, to: 1 },
  "debut-sacrifices": { from: 0, to: -3 },
  // Après les 3 jours de l'Aïd, et avant la date de remboursement promise.
  "video-en-attente": { from: -3, to: 1 - VIDEO_GUARANTEE_DAYS },
};

/** Raison pour laquelle le message ne peut pas partir aujourd'hui, ou null. */
export function messageBlockedReason(kind: OrderMessageKind, now: Date = new Date()): string | null {
  const { from, to } = MESSAGE_WINDOWS[kind];
  const days = daysUntilAidParis(now);
  const when = (d: number) => (d > 0 ? `J-${d}` : d === 0 ? "le jour de l'Aïd" : `J+${-d}`);
  if (days > from || days < to) return `Ce message part entre ${when(from)} et ${when(to)}.`;
  if (kind === "date-confirmee" && !AID_DATE_CONFIRMED) {
    return "La date de l'Aïd n'est pas encore marquée comme confirmée sur le site.";
  }
  return null;
}

type Db = ReturnType<typeof createServiceRoleClient>;
const PAGE = 1000;

/** Commandes payées de l'édition, et messages déjà partis. */
async function load(supabase: Db) {
  const orders: Order[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("payment_status", "paid")
      .eq("season", CURRENT_YEAR)
      .order("created_at")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    orders.push(...((data ?? []) as Order[]));
    if (!data || data.length < PAGE) break;
  }
  const sent = new Set<string>();
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("order_message_sends")
      .select("order_id, kind")
      .order("order_id")
      .order("kind")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    for (const s of data ?? []) sent.add(`${s.kind}:${s.order_id}`);
    if (!data || data.length < PAGE) break;
  }
  return { orders, sent };
}

/** Clients concernés : tous, sauf pour les messages qui annoncent une vidéo à venir. */
function concerned(orders: Order[], kind: OrderMessageKind): Order[] {
  return kind === "debut-sacrifices" || kind === "video-en-attente"
    ? orders.filter((o) => !o.video_sent)
    : orders;
}

export async function remainingOrders(supabase: Db, kind: OrderMessageKind): Promise<Order[]> {
  const { orders, sent } = await load(supabase);
  return concerned(orders, kind).filter((o) => !sent.has(`${kind}:${o.id}`));
}

export type OrderMessageStatus = {
  kind: OrderMessageKind;
  blocked: string | null;
  remaining: number;
  alreadySent: number;
};

export async function getOrderMessagesStatus(supabase: Db): Promise<OrderMessageStatus[]> {
  const { orders, sent } = await load(supabase);
  return ORDER_MESSAGE_KINDS.map((kind) => ({
    kind,
    blocked: messageBlockedReason(kind),
    remaining: concerned(orders, kind).filter((o) => !sent.has(`${kind}:${o.id}`)).length,
    alreadySent: orders.filter((o) => sent.has(`${kind}:${o.id}`)).length,
  }));
}
