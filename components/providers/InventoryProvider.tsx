"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getBookingPhase, waitlistYearLabel, type BookingPhase } from "@/lib/booking";

// ─── Contexte d'inventaire global pour les CTAs publics ──────────────────
// Pourquoi un contexte plutôt qu'un fetch dans chaque CTA :
//   - L'inventaire est déjà fetché côté serveur dans marketing/layout.tsx
//     (1 seul appel Supabase par requête). Plutôt que de re-fetch dans
//     chaque composant client (N×/api/inventory), on hydrate les CTAs
//     via ce contexte.
//   - Quand on ne peut pas commander, on veut basculer le label de TOUS les CTAs publics
//     ("RÉSERVER 140€" → "LISTE D'ATTENTE") en cohérence. Sans
//     contexte, certains CTAs garderaient l'ancien label car ils sont
//     statiques (Hero, Offer, CTAFinal, ComparisonTable…) → frustration
//     visiteur qui clique avant de découvrir le sold-out.
//
// Hors contexte (blog, FAQ, pages villes, landings…) : état déduit du seul
// calendrier. /commander affiche toujours l'état réel.

export interface InventoryState {
  remaining: number;
  total: number;
  phase: BookingPhase;
  /** On ne peut pas commander : les boutons mènent à la liste d'attente. */
  isWaitlist: boolean;
  /** Édition visée par la liste d'attente. */
  waitlistYear: string;
}

function buildState(phase: BookingPhase, remaining: number, total: number): InventoryState {
  return {
    remaining,
    total,
    phase,
    isWaitlist: phase !== "open",
    waitlistYear: waitlistYearLabel(phase),
  };
}

const InventoryContext = createContext<InventoryState | null>(null);

export function InventoryProvider({
  phase,
  remaining,
  total,
  children,
}: {
  phase: BookingPhase;
  remaining: number;
  total: number;
  children: ReactNode;
}) {
  return (
    <InventoryContext.Provider value={buildState(phase, remaining, total)}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory(): InventoryState {
  return useContext(InventoryContext) ?? buildState(getBookingPhase(null), 0, 0);
}
