"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Calendar, Video, Mail } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import InlineCTA from "@/components/ui/InlineCTA";
import type { LucideIcon } from "lucide-react";
import { useT } from "@/components/providers/LocaleProvider";
import { MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT } from "@/lib/constants";
import type { Translate } from "@/lib/translate";

interface Step {
  num: string;
  icon: LucideIcon;
  title: string;
  details: string[];
}

const buildSteps = (t: Translate): Step[] => [
  {
    num: "01",
    icon: ShoppingCart,
    title: t("VOUS COMMANDEZ"),
    details: [
      t("De 1 à {max} moutons par commande", { max: MAX_QUANTITY_PER_ORDER }),
      t("Indiquez un nom pour chaque sacrifice"),
      t("Paiement 100% sécurisé"),
    ],
  },
  {
    num: "02",
    icon: Calendar,
    title: t("ON PRÉPARE"),
    details: [t("Votre mouton est réservé"), t("Élevé en plein air"), t("Sélectionné avec soin")],
  },
  {
    num: "03",
    icon: Video,
    title: t("LE SACRIFICE"),
    details: [t("Sacrifice conforme à la Sunnah"), t("Par notre cheikh diplômé"), t("Filmé en votre nom")],
  },
  {
    num: "04",
    icon: Mail,
    title: t("VOUS RECEVEZ"),
    details: [t("Vidéo nominative"), t("Au nom que vous avez indiqué"), t("Envoyée par email")],
  },
];

export default function HowItWorks() {
  const t = useT();
  const steps = buildSteps(t);
  return (
    <section className="bg-bg-secondary section-padding dot-pattern" id="comment-ca-marche">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title={t("4 ÉTAPES, C'EST TOUT")}
          accent={t("C'EST TOUT")}
          subtitle={t("Un processus simple, transparent et conforme.")}
        />

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:grid md:grid-cols-4 gap-0 relative">
          {/* Connector line */}
          <div className="absolute top-[52px] left-[16.67%] right-[16.67%] h-px border-t-2 border-dashed border-gold/30 z-0" aria-hidden="true" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center text-center px-6"
            >
              {/* Large number */}
              <span className="text-[80px] font-black text-gold/15 leading-none select-none">
                {step.num}
              </span>

              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-emerald border-2 border-emerald flex items-center justify-center -mt-6 mb-5">
                <step.icon size={22} className="text-white" />
              </div>

              <h3 className="text-text-primary font-bold text-lg uppercase tracking-wide mb-4">
                {step.title}
              </h3>

              <ul className="space-y-1.5">
                {step.details.map((d) => (
                  <li key={d} className="text-text-muted text-sm flex items-center gap-2 justify-center">
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden relative ps-8">
          {/* Vertical line */}
          <div className="absolute start-[15px] top-4 bottom-4 w-px border-s-2 border-dashed border-gold/30" aria-hidden="true" />

          <div className="space-y-7 md:space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Dot on timeline */}
                <div className="absolute -start-8 top-1 w-[14px] h-[14px] rounded-full bg-gold border-2 border-bg-secondary" />

                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-black text-gold/15 leading-none">{step.num}</span>
                  <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <step.icon size={16} className="text-gold" />
                  </div>
                </div>

                <h3 className="text-text-primary font-bold uppercase tracking-wide mb-2">
                  {step.title}
                </h3>

                <ul className="space-y-1">
                  {step.details.map((d) => (
                    <li key={d} className="text-text-muted text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <InlineCTA
          text={t("Commencer maintenant — {price}€", { price: PRICE_AMOUNT })}
          subtitle={t("Moins de 2 minutes pour réserver votre sacrifice.")}
        />
      </div>
    </section>
  );
}
