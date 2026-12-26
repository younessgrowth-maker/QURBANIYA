"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInventory } from "@/components/providers/InventoryProvider";
import { AID_YEAR, BOOKING_START_LABEL, PRICE_AMOUNT } from "@/lib/constants";

/** Encart d'appel à l'action du blog : réservation, ou liste d'attente si l'on ne peut pas commander. */
export default function BookingCta() {
  const { isWaitlist, waitlistYear, phase } = useInventory();
  return (
    <div className="bg-gradient-to-r from-primary to-primary-light rounded-xl p-6 md:p-8 text-center my-10">
      <p className="text-white font-bold text-lg md:text-xl mb-2 font-playfair">
        {isWaitlist
          ? `Aïd ${waitlistYear} : soyez prévenu de l'ouverture`
          : `Votre sacrifice pour l'Aïd ${AID_YEAR} : ${PRICE_AMOUNT} € tout inclus`}
      </p>
      <p className="text-white/80 text-sm mb-4 font-inter">
        {phase === "upcoming"
          ? `Les réservations ouvrent le ${BOOKING_START_LABEL}, à ${PRICE_AMOUNT} € tout inclus.`
          : "Mouton, sacrifice, vidéo nominative et distribution de la viande."}
      </p>
      <Link
        href="/commander"
        className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter"
      >
        {isWaitlist ? "M'inscrire sur la liste d'attente" : "Réserver mon mouton"} <ArrowRight size={14} />
      </Link>
    </div>
  );
}
