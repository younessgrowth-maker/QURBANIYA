"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale, usePath, useUi } from "@/components/providers/LocaleProvider";
import { useInventory } from "@/components/providers/InventoryProvider";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { hasFullJourney } from "@/lib/i18n";

export default function BlogStickyCta() {
  const { phase, isWaitlist, waitlistYear } = useInventory();
  const { sticky, notifyButton } = useUi();
  const locale = useLocale();
  const path = usePath();
  return (
    <div
      className="fixed left-0 right-0 z-40 md:hidden"
      style={{ top: "60px" }}
      role="complementary"
      aria-label={`${sticky.eid} ${isWaitlist ? waitlistYear : AID_YEAR}`}
    >
      <Link
        href={isWaitlist && !hasFullJourney(locale) ? `/${locale}#reserver` : path("/commander")}
        className="flex items-center justify-between gap-2 px-4 py-2.5 bg-primary text-white shadow-md active:bg-primary-dark transition-colors"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <span>
            {sticky.eid} {isWaitlist ? waitlistYear : AID_YEAR} ·{" "}
            <strong className="font-bold">
              {phase === "soldout" ? sticky.waitlist : isWaitlist ? notifyButton : sticky.order(PRICE_AMOUNT)}
            </strong>
          </span>
        </span>
        <ArrowRight size={18} className="flex-shrink-0 rtl:rotate-180" aria-hidden="true" />
      </Link>
    </div>
  );
}
