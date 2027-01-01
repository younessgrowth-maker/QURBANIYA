"use client";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";
import { useT, useWhatsappUrl } from "@/components/providers/LocaleProvider";
import { FAQS, type Faq } from "@/lib/faq";

export default function FAQ({ faqs = FAQS }: { faqs?: Faq[] }) {
  const t = useT();
  const whatsappUrl = useWhatsappUrl();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper id="faq">
      <SectionTitle
        title={t("QUESTIONS FRÉQUENTES")}
        accent={t("FRÉQUENTES")}
        subtitle={t("Tout ce que vous devez savoir avant de commander.")}
      />
      <div className="max-w-3xl mx-auto space-y-3">
        {/* BUG FIX 26/05 : on supprime l'animation `whileInView` qui causait
            un bug critique mobile — Framer Motion ne déclenchait l'animation
            que pour le 1er item, laissant les 9 suivants à opacity:0 (stuck
            initial state). La page FAQ apparaissait quasi vide sur mobile
            avec seulement 1 question visible. L'animation cosmétique ne vaut
            pas le risque, on rend les items directement visibles. */}
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={cn(
              "bg-white rounded-xl overflow-hidden transition-all duration-300",
              "shadow-[0_1px_8px_rgba(44,36,24,0.04)]",
              openIndex === i ? "shadow-[0_4px_20px_rgba(44,36,24,0.08)] border border-gold/20" : "border border-gray-100"
            )}
          >
            <button
              type="button"
              aria-expanded={openIndex === i}
              aria-controls={`faq-${i}`}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-5 text-start hover:bg-bg-tertiary/30 transition-colors"
            >
              <span className="font-semibold text-text-primary pe-4">{faq.q}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300",
                openIndex === i ? "bg-gold text-white rotate-180" : "bg-bg-tertiary text-text-muted-light"
              )}>
                <ChevronDown size={16} />
              </div>
            </button>
            {/* La réponse reste dans la page même fermée : Google ne lit pas
                un texte ajouté au clic. */}
            <div
              id={`faq-${i}`}
              className={cn(
                "grid transition-all duration-300",
                openIndex === i ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-text-muted leading-relaxed">{faq.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* WhatsApp CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="max-w-3xl mx-auto mt-8 text-center"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-emerald-light transition-colors"
        >
          <WhatsAppIcon size={16} />
          {t("Une autre question ? Écrivez-nous sur WhatsApp →")}
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
