"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { track } from "@/lib/track";
import { useInventory } from "@/components/providers/InventoryProvider";
import { usePath, useT, useUrgency } from "@/components/providers/LocaleProvider";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { getStockStatus } from "@/lib/stock";

// Sticky bottom CTA mobile-only. Apparaît après 500px de scroll.
// Masqué sur /commander (déjà sur la page d'achat) et /confirmation.
// Donne un CTA toujours visible pendant le scroll — c'est le principal
// levier de conversion sur smartphone (où la barre du haut est moins
// présente à l'esprit).

export default function MobileStickyCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const { phase, isWaitlist, waitlistYear, remaining, total } = useInventory();
  const stock = getStockStatus(remaining, total);
  const scarce = phase === "open" && stock.level === "critical";
  const opening = useUrgency(phase === "upcoming").short;
  const t = useT();
  const path = usePath();

  useEffect(() => {
    const onScroll = () => {
      // Inutile quand le formulaire ou le bouton de fin de page est à l'écran.
      const final = document.getElementById("cta-final")?.getBoundingClientRect();
      const finalShown = !!final && final.top < window.innerHeight * 0.8 && final.bottom > 0;
      setVisible(window.scrollY > 600 && !finalShown);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pas afficher sur /commander, /confirmation, /admin, /login, /mes-commandes
  const HIDDEN_PREFIXES = ["/commander", "/confirmation", "/admin", "/login", "/mes-commandes", "/auth"].flatMap((p) => [
    p,
    path(p),
  ]);
  if (pathname && HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-3 safe-area-bottom"
        >
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                {scarce && <AlertTriangle size={12} className="text-urgency flex-shrink-0" />}
                <span className={`text-[11px] font-bold uppercase tracking-wide leading-none ${scarce ? "text-urgency" : "text-text-muted"}`}>
                  {phase === "soldout"
                    ? t("Complet pour {year}", { year: AID_YEAR })
                    : phase === "closed"
                    ? t("Aïd {year} : clos", { year: AID_YEAR })
                    : phase === "upcoming"
                    ? t("Bientôt ouvert")
                    : stock.level === "critical"
                      ? t("Dernières places")
                      : t("Aïd al-Adha {year}", { year: AID_YEAR })}
                </span>
              </div>
              <div className="text-[13px] text-text-primary font-semibold leading-tight mt-1">
                {isWaitlist ? (
                  <>
                    {phase === "upcoming" ? opening : t("Aïd {year}", { year: waitlistYear })}
                  </>
                ) : (
                  <>
                    {t("Sacrifice à")} <span className="text-gold">{t("{price}€", { price: PRICE_AMOUNT })}</span> ·{" "}
                    <span className="text-text-muted font-normal">{t("Vidéo à votre nom")}</span>
                  </>
                )}
              </div>
            </div>
            <Link
              href={path("/commander")}
              aria-label={phase !== "soldout" && isWaitlist ? t("Me prévenir de l'ouverture") : undefined}
              onClick={() =>
                track("cta_click", { source: "mobile_sticky_bottom" })
              }
              className="flex-shrink-0 bg-primary text-white font-bold text-sm min-h-11 inline-flex items-center px-5 rounded-full hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              {phase === "soldout" ? t("M'inscrire") : isWaitlist ? t("Me prévenir") : t("Réserver")}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
