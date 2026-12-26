// ─── État des réservations ────────────────────────────────────────────────
// Source unique : tous les libellés publics (boutons, bandeaux, /commander,
// liste d'attente) et l'API de commande en dépendent.
//
//   upcoming → l'édition en cours n'est pas encore ouverte (date d'ouverture
//              non atteinte, ou stock pas encore configuré dans `inventory`)
//   open     → on peut commander
//   soldout  → complet, ou ventes coupées en cours de saison
//   closed   → la clôture est passée
import {
  BOOKING_START_DATE,
  CURRENT_YEAR,
  NEXT_AID_YEAR,
  AID_YEAR,
  ORDER_CUTOFF_DATE,
} from "@/lib/constants";
import type { InventoryView } from "@/lib/supabase/queries";

export type BookingPhase = "upcoming" | "open" | "soldout" | "closed";

/** `inventory` null = Supabase injoignable : on se fie au seul calendrier. */
export function getBookingPhase(
  inventory: InventoryView | null,
  now: Date = new Date()
): BookingPhase {
  if (now.getTime() >= ORDER_CUTOFF_DATE.getTime()) return "closed";
  if (now.getTime() < BOOKING_START_DATE.getTime()) return "upcoming";
  if (!inventory) return "open";
  // Aucun stock configuré, ou ligne préparée mais jamais ouverte à la vente.
  if (inventory.total <= 0 || (!inventory.isOpen && inventory.reserved <= 0)) {
    return "upcoming";
  }
  if (!inventory.isOpen || inventory.remaining <= 0) return "soldout";
  return "open";
}

/** Édition visée par la liste d'attente : la courante tant qu'elle n'a pas ouvert. */
export function waitlistYear(phase: BookingPhase): number {
  return phase === "upcoming" ? CURRENT_YEAR : Number(NEXT_AID_YEAR);
}

export function waitlistYearLabel(phase: BookingPhase): string {
  return phase === "upcoming" ? AID_YEAR : NEXT_AID_YEAR;
}
