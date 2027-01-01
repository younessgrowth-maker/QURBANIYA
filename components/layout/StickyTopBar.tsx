"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle } from "lucide-react";
import { AID_DATE } from "@/lib/constants";
import { useInventory } from "@/components/providers/InventoryProvider";
import { usePath, useT, useUrgency } from "@/components/providers/LocaleProvider";
import { getStockStatus } from "@/lib/stock";

// Bannière d'urgence haute conversion. Combine 3 leviers réels :
//   1) Countdown live jusqu'à l'Aïd (mise à jour 60s)
//   2) Stock restant chiffré + barre de progression visuelle
//   3) Single CTA fort
//
// Tous les chiffres viennent de sources vérifiables (table inventory
// Supabase + AID_DATE constant) — pas de fake urgency.

function computeTimeLeft(target: Date): {
  days: number;
  hours: number;
  minutes: number;
  totalHours: number;
  isClosed: boolean;
} {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, totalHours: 0, isClosed: true };
  }
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(diff / 3_600_000);
  return { days, hours, minutes, totalHours, isClosed: false };
}

export default function StickyTopBar() {
  const { phase, isWaitlist, waitlistYear, remaining, total } = useInventory();
  const t = useT();
  const path = usePath();
  const upcomingMessage = useUrgency(true).short;
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(AID_DATE));
  const barRef = useRef<HTMLDivElement>(null);
  const shown = visible && !dismissed && !timeLeft.isClosed;

  // Le menu se place sous le bandeau (cf. Header) au lieu d'être recouvert.
  useEffect(() => {
    const root = document.documentElement;
    const bar = barRef.current;
    if (!shown || !bar) return;
    const place = () => root.style.setProperty("--topbar-h", `${bar.offsetHeight}px`);
    place();
    const observer = new ResizeObserver(place);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--topbar-h");
    };
  }, [shown]);

  useEffect(() => {
    // Affichage : dès que la page existe (pas besoin de scroll dans
    // les derniers jours), MAIS dismissed reste persistant pendant la
    // session (via state local — pas de localStorage pour rester ré-engagé
    // si refresh).
    const reveal = setTimeout(() => setVisible(true), 600);
    const tick = setInterval(() => {
      setTimeLeft(computeTimeLeft(AID_DATE));
    }, 60_000);
    return () => {
      clearTimeout(reveal);
      clearInterval(tick);
    };
  }, []);

  if (dismissed || timeLeft.isClosed) return null;

  // Message et jauge reflètent le stock réel (cf. lib/stock) : la barre
  // montre la part réellement réservée, et on ne parle de rareté que
  // lorsqu'elle est vraie. On n'affiche pas le nombre exact de places.
  const stock = getStockStatus(remaining, total);
  const isUpcoming = phase === "upcoming";
  const stockCritical = stock.level === "critical";
  // Le rouge est réservé au stock réellement presque épuisé.
  const scarce = phase === "open" && stockCritical;
  const stockLow = stock.level === "low";
  const displayedFillPct = stock.reservedPct;

  // Format countdown
  const countdownDisplay =
    timeLeft.totalHours < 24
      ? `${timeLeft.totalHours}h${String(timeLeft.minutes).padStart(2, "0")}`
      : t("{days}j {hours}h", { days: timeLeft.days, hours: timeLeft.hours });

  const countdownLabel = timeLeft.days === 0 ? t("AUJOURD'HUI") : t("Avant l'Aïd");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={barRef}
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed top-0 left-0 right-0 z-[60] text-white shadow-lg ${
            scarce ? "bg-gradient-to-r from-urgency via-[#b91c1c] to-urgency" : "bg-primary"
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 md:px-4 py-2.5 md:py-2 flex items-center gap-3 md:gap-5 font-inter">
            {/* ── Countdown ────────────────────────────────────────── */}
            {/* Masqué avant l'ouverture : on le prendrait pour le délai d'ouverture. */}
            {!isUpcoming && (
              <>
            <div className="flex items-center gap-2 flex-shrink-0">
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex w-2 h-2 rounded-full bg-white"
                aria-hidden
              />
              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-base md:text-lg leading-none tabular-nums tracking-tight">
                  {countdownDisplay}
                </span>
                <span className="text-[10px] md:text-xs uppercase tracking-wider opacity-90 hidden md:inline">
                  {countdownLabel}
                </span>
              </div>
            </div>

            {/* Séparateur */}
            <span className="hidden md:block w-px h-6 bg-white/25" aria-hidden />
              </>
            )}

            {/* ── Message stock + barre visuelle ───────────────────── */}
            <div className="flex-1 min-w-0 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  {/* Pas d'alerte quand il n'y a aucune rareté à signaler. */}
                  {!isUpcoming && stock.label && (
                    <AlertTriangle
                      size={13}
                      className="text-amber-200 flex-shrink-0"
                    />
                  )}
                  <span className="text-xs md:text-sm font-bold leading-tight truncate">
                    {isUpcoming ? (
                      <>{upcomingMessage}</>
                    ) : isWaitlist ? (
                      <>
                        {t("Stock épuisé")}
                        <span className="opacity-80 font-normal hidden md:inline">
                          {" "}
                          · {t("Liste d'attente {year}", { year: waitlistYear })}
                        </span>
                      </>
                    ) : (
                      <>{t(stock.label ?? "Réservations ouvertes")}</>
                    )}
                  </span>
                </div>
                {/* Jauge : part du stock réellement réservée */}
                {!isUpcoming && <div
                  className="h-1.5 bg-white/20 rounded-full overflow-hidden"
                  aria-hidden
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${displayedFillPct}%` }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${
                      stockCritical
                        ? "bg-amber-300"
                        : stockLow
                        ? "bg-white"
                        : "bg-white/80"
                    }`}
                  />
                </div>}
              </div>
            </div>

            {/* ── CTA ──────────────────────────────────────────────── */}
            {/* Quand sold-out, le CTA bascule vers la liste d'attente
                pour rester cohérent avec le Hero et le SoldOutPanel. */}
            <Link
              href={path("/commander")}
              className={`flex-shrink-0 bg-white ${scarce ? "text-urgency" : "text-primary"} font-bold text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full hover:bg-amber-50 hover:shadow-md transition-all whitespace-nowrap`}
            >
              {isWaitlist ? t("Liste d'attente") : t("Réserver")}
              <span className="inline-block ms-1 rtl:rotate-180" aria-hidden>
                →
              </span>
            </Link>

            <button
              onClick={() => setDismissed(true)}
              className="flex-shrink-0 p-1 -m-1 text-white/60 hover:text-white transition-colors"
              aria-label={t("Fermer")}
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
