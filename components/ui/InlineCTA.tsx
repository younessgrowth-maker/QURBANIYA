"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useInventory } from "@/components/providers/InventoryProvider";
import { usePath, useT } from "@/components/providers/LocaleProvider";
import { PRICE_AMOUNT } from "@/lib/constants";

interface InlineCTAProps {
  text?: string;
  subtitle?: string;
  variant?: "primary" | "subtle";
}

export default function InlineCTA({
  text,
  subtitle,
  variant = "subtle",
}: InlineCTAProps) {
  const { phase, isWaitlist, waitlistYear } = useInventory();
  const t = useT();
  const orderPath = usePath()("/commander");
  const label = phase !== "soldout" && isWaitlist
    ? t("Me prévenir de l'ouverture")
    : isWaitlist
    ? t("Liste d'attente Aïd {year}", { year: waitlistYear })
    : (text ?? t("Réserver mon sacrifice — {price}€", { price: PRICE_AMOUNT }));
  if (variant === "primary") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-center mt-10"
      >
        {subtitle && (
          <p className="text-text-muted text-sm mb-3">{subtitle}</p>
        )}
        <Link
          href={orderPath}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold uppercase text-sm px-8 py-4 rounded-xl transition-all duration-200 shadow-glow-primary hover:shadow-lg"
        >
          {label}
          <ArrowRight size={16} className="rtl:rotate-180" />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="text-center mt-10"
    >
      {subtitle && (
        <p className="text-text-muted text-sm mb-3">{subtitle}</p>
      )}
      <Link
        href={orderPath}
        className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:text-primary-dark transition-colors group"
      >
        {label}
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </Link>
    </motion.div>
  );
}
