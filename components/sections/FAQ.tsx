"use client";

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
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
          </svg>
          {t("Une autre question ? Écrivez-nous sur WhatsApp →")}
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
