"use client";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useT, useWhatsappUrl } from "@/components/providers/LocaleProvider";
import { useSubmitInView } from "@/lib/use-submit-in-view";
import { track } from "@/lib/track";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [pillExpanded, setPillExpanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Le pill « Une question ? » se déploie 800ms après l'apparition du
  // bouton, pour attirer l'attention. Reste ouvert ensuite — informatif,
  // pas intrusif. Sur mobile/petits écrans il reste compact.
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setPillExpanded(true), 800);
    return () => clearTimeout(timer);
  }, [visible]);

  const whatsappUrl = useWhatsappUrl();
  const t = useT();
  const coversSubmit = useSubmitInView(usePathname() ?? "");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`fixed bottom-24 md:bottom-6 right-4 md:right-6 z-50 ${coversSubmit ? "hidden md:flex" : "flex"} items-center gap-2`}
        >
          {/* Pill « Une question ? » (aucun délai promis : il n'est pas mesuré) */}
          <AnimatePresence>
            {pillExpanded && (
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", { source: "floating_pill" })
                }
                initial={{ opacity: 0, x: 20, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="hidden sm:flex items-center gap-2 bg-white text-text-primary px-3 py-2 rounded-full shadow-lg border border-gray-200 hover:shadow-xl hover:border-[#25D366]/40 transition-all"
                aria-label={t("Une question ? Écrivez-nous sur WhatsApp")}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
                </span>
                <span className="text-xs font-semibold leading-none whitespace-nowrap">
                  {t("Une question ?")}
                </span>
              </motion.a>
            )}
          </AnimatePresence>

          {/* Bouton WhatsApp principal */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("whatsapp_click", { source: "floating_button" })
            }
            className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
            aria-label={t("Contacter sur WhatsApp")}
          >
            <WhatsAppIcon />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
