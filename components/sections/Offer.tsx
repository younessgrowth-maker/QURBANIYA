"use client";

import { motion } from "framer-motion";
import { Check, Lock, CreditCard } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import LocalPrice from "@/components/ui/LocalPrice";
import { AID_YEAR, MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT } from "@/lib/constants";
import { getStockStatus } from "@/lib/stock";
import { useInventory } from "@/components/providers/InventoryProvider";
import { usePath, useT, useUrgency } from "@/components/providers/LocaleProvider";

const inclusions = [
  "Mouton sélectionné conforme aux critères islamiques",
  "Sacrifice effectué par notre cheikh pendant les jours de l'Aïd",
  "Preuve vidéo nominative envoyée par email",
  "Distribution de la viande aux familles dans le besoin",
  "Reçu numérique de votre sacrifice",
] as const;

export default function Offer() {
  const t = useT();
  const path = usePath();
  const { phase, isWaitlist, remaining, total } = useInventory();
  const stock = getStockStatus(remaining, total);
  const urgency = useUrgency(phase === "upcoming");
  return (
    <section className="bg-bg-secondary section-padding" id="offre">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title={t("VOTRE SACRIFICE COMPLET")}
          accent={t("COMPLET")}
          subtitle={t("Tout est inclus. Aucune surprise.")}
        />

        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[560px] mx-auto"
        >
          {/* Rareté : seulement quand le stock réel la justifie (lib/stock) */}
          {phase === "open" && stock.label && (
            <div className="absolute -top-3 end-4 z-20 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {t(stock.label)}
            </div>
          )}

          <div className="relative overflow-hidden rounded-card bg-white shadow-elevated gradient-border">
            {/* Top label */}
            <div className="bg-gold/10 border-b border-gold/20 px-6 py-3 text-center">
              <span className="text-gold text-sm font-bold uppercase tracking-wider">
                {t("Offre Aïd el-Kébir {year}", { year: AID_YEAR })}
              </span>
            </div>

            <div className="p-6 md:p-10">
              {/* Price */}
              <div className="text-center mb-8">
                <div className="text-[72px] md:text-[80px] font-black leading-none text-gradient-gold">
                  {t("{price}€", { price: PRICE_AMOUNT })}
                </div>
                <LocalPrice className="text-text-muted text-sm mt-2" />
                <p className="text-text-muted text-sm mt-2">
                  {t("Par mouton · Tout inclus · TVA incluse")}
                </p>
                <p className="text-text-primary text-sm font-semibold mt-2">
                  {t("Jusqu'à {max} moutons par commande, chacun à son nom et avec sa vidéo", {
                    max: MAX_QUANTITY_PER_ORDER,
                  })}
                </p>
              </div>

              {/* Inclusions */}
              <ul className="space-y-4 mb-10">
                {inclusions.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-3"
                  >
                    <Check size={18} className="text-emerald flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-text-primary text-[15px] leading-relaxed">{t(item)}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Même libellé que le premier écran */}
              <Link href={path("/commander")} className="block">
                <Button size="lg" variant="primary" className="w-full text-base">
                  {phase === "soldout"
                    ? t("M'inscrire sur la liste d'attente")
                    : isWaitlist
                    ? t("Me prévenir de l'ouverture")
                    : t("Réserver mon sacrifice, {price} €", { price: PRICE_AMOUNT })}
                </Button>
              </Link>

              {/* Micro-text */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-3 text-text-muted-light text-xs">
                <span className="flex items-center gap-1">
                  <Lock size={11} />
                  {t("Paiement sécurisé")}
                </span>
                <span>&middot;</span>
                <span>{t("Vidéo garantie")}</span>
                <span>&middot;</span>
                <span className="flex items-center gap-1 text-gold font-semibold">
                                    {urgency.short}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment icons */}
        <div className="flex items-center justify-center gap-6 mt-8 text-text-muted-light">
          <span className="text-xs font-semibold uppercase tracking-wider">Visa</span>
          <span className="text-xs font-semibold uppercase tracking-wider">Mastercard</span>
          <CreditCard size={18} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider">Stripe</span>
        </div>
      </div>
    </section>
  );
}
