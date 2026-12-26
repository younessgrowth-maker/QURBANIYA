"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WaitlistForm from "@/components/forms/WaitlistForm";
import { useInventory } from "@/components/providers/InventoryProvider";
import { AID_YEAR, BOOKING_START_LABEL, PRICE_AMOUNT } from "@/lib/constants";

export const BOOKING_CTA_ID = "reserver";

/**
 * Encart d'appel à l'action (blog, pages villes) : bouton de réservation, ou
 * inscription sur place à la liste d'attente si l'on ne peut pas commander.
 * `source` indique dans l'admin de quelle page vient l'inscription.
 */
export default function BookingCta({ source }: { source: string }) {
  const { isWaitlist, waitlistYear, phase } = useInventory();
  return (
    <section
      id={BOOKING_CTA_ID}
      className="scroll-mt-32 bg-gradient-to-r from-primary to-primary-light rounded-xl p-6 md:p-8 text-center my-10"
    >
      <h2 className="text-white font-bold text-lg md:text-xl mb-2 font-playfair">
        {isWaitlist
          ? `Aïd ${waitlistYear} : soyez prévenu de l'ouverture`
          : `Votre sacrifice pour l'Aïd ${AID_YEAR} : ${PRICE_AMOUNT} € tout inclus`}
      </h2>
      <p className="text-white/80 text-sm mb-5 font-inter">
        {phase === "upcoming"
          ? `Les réservations ouvrent le ${BOOKING_START_LABEL}, à ${PRICE_AMOUNT} € tout inclus. Laissez votre email : nous vous prévenons dès l'ouverture.`
          : "Mouton, sacrifice, vidéo nominative et distribution de la viande."}
      </p>
      {isWaitlist ? (
        <WaitlistForm source={source} year={waitlistYear} />
      ) : (
        <Link
          href="/commander"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter"
        >
          Réserver mon mouton <ArrowRight size={14} />
        </Link>
      )}
    </section>
  );
}

/** Bouton de haut de page : commande, ou descente vers l'encart ci-dessus. */
export function BookingLink({ className }: { className?: string }) {
  const { isWaitlist, waitlistYear } = useInventory();
  return (
    <a href={isWaitlist ? `#${BOOKING_CTA_ID}` : "/commander"} className={className}>
      {isWaitlist ? `Être prévenu pour l'Aïd ${waitlistYear}` : "Commander mon sacrifice"}{" "}
      <ArrowRight size={14} />
    </a>
  );
}
