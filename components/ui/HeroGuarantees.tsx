"use client";

import { motion } from "framer-motion";
import { Shield, Video, GraduationCap, Star } from "lucide-react";
import { useLocale, useT } from "@/components/providers/LocaleProvider";
import { STATS, SERVICE_SINCE_YEAR } from "@/lib/constants";
import { getTotalReviews, ratingLabel } from "@/lib/google-reviews";
import type { Locale } from "@/lib/i18n";
import type { Translate } from "@/lib/translate";

// Trust strip horizontal compact remplaçant l'ancienne carte 3-garanties
// trop verticale et vide. Inspiré du pattern "trust bar" des leaders du
// secteur (Stripe, Vercel, Apple Pay) :
//   - 4 colonnes égales : 3 garanties + 1 trust micro-stats
//   - Dividers fins (gap-px sur fond gris), look pro et premium
//   - Responsive : 4 cols desktop → 2x2 mobile

type Col = {
  icon: typeof Shield;
  title: string;
  subtitle: string;
  accent?: "gold" | "emerald";
};

const columns = (t: Translate, locale: Locale): Col[] => [
  {
    icon: Shield,
    title: t("Paiement sécurisé"),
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
      rating: ratingLabel(locale),
      count: getTotalReviews(),
    }),
    accent: "gold",
  },
];

export default function HeroGuarantees() {
  const t = useT();
  const locale = useLocale();
  return (
    <div className="max-w-5xl mx-auto">
      {/* Trust strip — 4 colonnes avec dividers fins */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-gray-200 overflow-hidden shadow-soft"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px">
          {columns(t, locale).map((col) => {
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
