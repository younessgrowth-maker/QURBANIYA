"use client";

import { motion } from "framer-motion";
import { Shield, Video, GraduationCap, Star, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "@/components/providers/LocaleProvider";
import { AID_DATE, STATS, SERVICE_SINCE_YEAR } from "@/lib/constants";
import { getAverageRating, getTotalReviews } from "@/lib/google-reviews";
import type { Translate } from "@/lib/translate";

// Trust strip horizontal compact remplaçant l'ancienne carte 3-garanties
// trop verticale et vide. Inspiré du pattern "trust bar" des leaders du
// secteur (Stripe, Vercel, Apple Pay) :
//   - Mini-header urgence (countdown live)
//   - 4 colonnes égales : 3 garanties + 1 trust micro-stats
//   - Dividers fins (gap-px sur fond gris), look pro et premium
//   - Responsive : 4 cols desktop → 2x2 mobile

type Col = {
  icon: typeof Shield;
  title: string;
  subtitle: string;
  accent?: "gold" | "emerald";
};

const columns = (t: Translate): Col[] => [
  {
    icon: Shield,
    title: t("Paiement 100% sécurisé"),
    subtitle: t("Stripe · Données protégées"),
    accent: "emerald",
  },
  {
    icon: Video,
    title: t("Vidéo nominative"),
    subtitle: t("Reçue par email, à votre nom"),
    accent: "emerald",
  },
  {
    icon: GraduationCap,
    title: t("Cheikh diplômé"),
    subtitle: t("Cheikh Chamsouddin · Sunnah"),
    accent: "emerald",
  },
  {
    icon: Star,
    title: t("+{count} sacrifices · depuis {year}", {
      count: STATS.sacrificesCompleted,
      year: SERVICE_SINCE_YEAR,
    }),
    // Dérivé de la vraie source (lib/google-reviews) pour ne jamais diverger.
    subtitle: t("{rating}/5 sur Google ({count} avis)", {
      rating: getAverageRating().toFixed(1),
      count: getTotalReviews(),
    }),
    accent: "gold",
  },
];

function formatCountdown(target: Date, t: Translate): string {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return t("Aïd aujourd'hui");
  const totalHours = Math.floor(diff / 3_600_000);
  if (totalHours < 24) return t("Aïd dans {hours}h", { hours: totalHours });
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return t("Aïd dans {days}j {hours}h", { days, hours });
}

export default function HeroGuarantees() {
  const t = useT();
  const [countdown, setCountdown] = useState(() => formatCountdown(AID_DATE, t));

  useEffect(() => {
    const timer = setInterval(() => setCountdown(formatCountdown(AID_DATE, t)), 60_000);
    return () => clearInterval(timer);
  }, [t]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Mini header urgence */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center gap-2 mb-5"
      >
        <Clock size={13} className="text-text-muted flex-shrink-0" />
        <span className="text-[11px] md:text-xs uppercase tracking-[0.12em] font-bold text-text-muted leading-none">
          {countdown}
        </span>
        <span className="text-text-muted-light text-xs leading-none hidden sm:inline">
          · {t("Sécurisez votre sacrifice")}
        </span>
      </motion.div>

      {/* Trust strip — 4 colonnes avec dividers fins */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-gray-200 overflow-hidden shadow-soft"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px">
          {columns(t).map((col) => {
            const Icon = col.icon;
            const iconColor =
              col.accent === "gold" ? "text-gold" : "text-emerald";
            const iconBg =
              col.accent === "gold" ? "bg-gold/10" : "bg-emerald/10";
            return (
              <div
                key={col.title}
                className="bg-white p-5 md:p-6 flex flex-col items-start gap-3 transition-colors hover:bg-bg-tertiary/40"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}
                >
                  <Icon size={17} className={iconColor} />
                </div>
                <div>
                  <div className="text-sm font-bold text-text-primary leading-tight">
                    {col.title}
                  </div>
                  <div className="text-[11px] md:text-xs text-text-muted-light mt-1 leading-snug">
                    {col.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
