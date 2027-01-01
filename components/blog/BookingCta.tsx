"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LocalPrice from "@/components/ui/LocalPrice";
import WaitlistForm from "@/components/forms/WaitlistForm";
import { useInventory } from "@/components/providers/InventoryProvider";
import { useLocale, usePath, useUi } from "@/components/providers/LocaleProvider";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { bookingStartLabel } from "@/lib/locale-dates";

export const BOOKING_CTA_ID = "reserver";

/**
 * Encart d'appel à l'action (blog, pages villes, accueils traduits) : bouton de
 * réservation, ou inscription sur place à la liste d'attente si l'on ne peut pas
 * commander. `source` indique dans l'admin de quelle page vient l'inscription.
 */
export default function BookingCta({ source }: { source: string }) {
  const { isWaitlist, waitlistYear, phase } = useInventory();
  const locale = useLocale();
  const { cta } = useUi();
  const path = usePath();
  return (
    <section
      id={BOOKING_CTA_ID}
      className="scroll-mt-32 bg-gradient-to-r from-primary to-primary-light rounded-xl p-6 md:p-8 text-center my-10"
    >
      <h2 className="text-white font-bold text-lg md:text-xl mb-2 font-playfair">
        {isWaitlist ? cta.waitlistTitle(waitlistYear) : cta.orderTitle(AID_YEAR, PRICE_AMOUNT)}
      </h2>
      <p className="text-white/80 text-sm mb-5 font-inter">
        {phase === "upcoming" ? cta.opening(bookingStartLabel(locale), PRICE_AMOUNT) : cta.included}
      </p>
      {(phase === "upcoming" || phase === "open") && (
        <LocalPrice className="text-white/80 text-sm -mt-3 mb-5 font-inter" />
      )}
      {isWaitlist ? (
        <WaitlistForm source={source} year={waitlistYear} />
      ) : (
        <Link
          href={path("/commander")}
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter"
        >
          {cta.order} <ArrowRight size={14} className="rtl:rotate-180" />
        </Link>
      )}
    </section>
  );
}

/** Bouton de haut de page : commande, ou descente vers l'encart ci-dessus. */
export function BookingLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { isWaitlist, waitlistYear } = useInventory();
  const { cta, footer } = useUi();
  const path = usePath();
  return (
    <a href={isWaitlist ? `#${BOOKING_CTA_ID}` : path("/commander")} onClick={onClick} className={className}>
      {isWaitlist ? cta.notify(waitlistYear) : footer.order}{" "}
      <ArrowRight size={14} className="rtl:rotate-180" />
    </a>
  );
}
