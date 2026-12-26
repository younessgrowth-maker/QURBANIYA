"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInventory } from "@/components/providers/InventoryProvider";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

export default function BlogStickyCta() {
  const { isWaitlist, waitlistYear } = useInventory();
  return (
    <div
      className="fixed left-0 right-0 z-40 md:hidden"
      style={{ top: "60px" }}
      role="complementary"
      aria-label={
        isWaitlist
          ? `Liste d'attente pour l'Aïd ${waitlistYear}`
          : `Réserver mon mouton pour l'Aïd ${AID_YEAR}`
      }
    >
      <Link
        href="/commander"
        className="flex items-center justify-between gap-2 px-4 py-2.5 bg-primary text-white shadow-md active:bg-primary-dark transition-colors"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <span aria-hidden="true">🐑</span>
          <span>
            Aïd {isWaitlist ? waitlistYear : AID_YEAR} ·{" "}
            <strong className="font-bold">
              {isWaitlist ? "M'inscrire sur la liste d'attente" : `Réserver mon mouton — ${PRICE_AMOUNT}€`}
            </strong>
          </span>
        </span>
        <ArrowRight size={18} className="flex-shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}
