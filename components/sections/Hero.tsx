"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Lock, ArrowDown, Shield } from "lucide-react";
import Button from "@/components/ui/Button";
import CountdownTimer from "@/components/ui/CountdownTimer";
import HeroGuarantees from "@/components/ui/HeroGuarantees";
import LocalPrice from "@/components/ui/LocalPrice";
import { PRICE_AMOUNT } from "@/lib/constants";
import { aidMonthYear } from "@/lib/locale-dates";
import { useInventory } from "@/components/providers/InventoryProvider";
import { useLocale, usePath, useT, useUrgency } from "@/components/providers/LocaleProvider";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
};

// Photo prise par l'équipe : distribution de la viande, Aïd 2026.
const HERO_IMAGE = "/images/distribution-familles-2026.jpg";

export default function Hero() {
  const { phase, isWaitlist, waitlistYear } = useInventory();
  const urgency = useUrgency(phase === "upcoming");
  const t = useT();
  const path = usePath();
  const aidDate = aidMonthYear(useLocale());
  return (
    <>
      {/* Fullscreen Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt={t("Familles de Madagascar avec leur part de viande, distribution de l'Aïd 2026")}
          fill
          className="object-cover object-[72%_60%] md:object-[50%_62%]"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r rtl:md:bg-gradient-to-l from-black/80 via-black/55 to-black/35 md:from-black/90 md:via-black/50 md:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 pt-36 pb-16 md:pt-36 md:pb-20 w-full">
          {/* BUG FIX 26/05 — Hero invisible J-1 :
              le `initial="hidden"` + `staggerChildren: 0.12` laissait parfois
              les enfants stuck à opacity:0 (vu via Chrome MCP + report user
              "Stock épuisé" screenshot avec Hero quasi-blanc). Le risque
              d'un Hero invisible aux visiteurs J-1 ne vaut pas le bénéfice
              cosmétique de l'animation. On démarre directement à "visible".
              Les enfants `motion.X` restent en motion pour permettre une
              future ré-activation simple via `initial="hidden"`. */}
          <motion.div variants={stagger} initial="visible" animate="visible" className="max-w-2xl">

            <motion.div variants={fadeUp}>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white text-[11px] font-inter font-semibold uppercase tracking-widest mb-6 border border-white/25 backdrop-blur-md"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
              >
                {t("Aïd el-Kébir {date}", { date: aidDate })}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-playfair font-bold text-white mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.45)",
              }}
            >
              {t("Déléguez votre")}
              <br />
              <span className="text-gold-light">{t("sacrifice")}</span>
              <br />
              <span
                className="font-light text-white"
                style={{
                  fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                  textShadow: "0 2px 20px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.5)",
                }}
              >
                {t("en toute confiance")}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white text-lg md:text-xl font-light leading-relaxed max-w-lg mb-8"
              style={{ textShadow: "0 2px 18px rgba(0,0,0,0.65), 0 1px 3px rgba(0,0,0,0.45)" }}
            >
              {t(
                "Confiez votre qurban à notre cheikh diplômé. Sacrifice conforme à la Sunnah, filmé et envoyé en preuve vidéo par email. {price}\u00a0€ tout compris, viande distribuée aux familles.",
                { price: PRICE_AMOUNT }
              )}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
              {[t("Conforme à la Sunnah"), t("Preuve vidéo par email"), t("Cheikh diplômé")].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 text-white text-[11px] font-inter font-medium border border-white/25 backdrop-blur-md"
                  style={{ textShadow: "0 1px 3px rgba(0,0,0,0.4)" }}
                >
                  {`✓ ${label}`}
                </span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-5">
              <Link href={path("/commander")}>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto uppercase glow-pulse">
                  {isWaitlist
                    ? t("LISTE D'ATTENTE {year}", { year: waitlistYear })
                    : t("RÉSERVER MON SACRIFICE — {price}€", { price: PRICE_AMOUNT })}
                </Button>
              </Link>
              <Link href="#comment-ca-marche">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto text-white/70 hover:text-white hover:bg-white/8">
                  {t("Comment ça marche")}
                </Button>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4 text-sm"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)" }}
            >
              <span className="flex items-center gap-1.5 text-white/85">
                <Shield size={13} />
                {t("Paiement sécurisé")}
              </span>
              <span className="flex items-center gap-1.5 text-white/85">
                <Lock size={13} />
                {t("Vidéo reçue ou commande remboursée")}
              </span>
              <LocalPrice className="order-first w-full text-white/85" />
              <span className="flex items-center gap-2 text-gold-light font-semibold font-inter">
                {urgency.short}
              </span>
            </motion.div>

            {/* Countdown Timer */}
            <motion.div variants={fadeUp} className="mt-8">
              <CountdownTimer />
            </motion.div>
          </motion.div>
        </div>

        <p className="absolute bottom-3 end-4 z-10 text-white/75 text-[11px]">
          {t("Distribution de l'Aïd 2026, Madagascar")}
        </p>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30">
          <ArrowDown size={20} />
        </motion.div>
      </section>

      {/* Trust strip horizontal — countdown + 3 garanties + trust stats.
          Padding réduit pour rester collé au Hero (continuité visuelle),
          max-width plus large pour les 4 colonnes égales. */}
      <section className="bg-bg-primary py-8 md:py-10 px-4">
        <HeroGuarantees />
      </section>
    </>
  );
}
