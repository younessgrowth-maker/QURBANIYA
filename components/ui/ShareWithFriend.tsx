"use client";

import { MessageCircle } from "lucide-react";
import { useLocale, useUi } from "@/components/providers/LocaleProvider";
import { hasFullJourney, localePath } from "@/lib/i18n";
import { track } from "@/lib/track";

/**
 * Après une inscription à la liste d'attente : ouvre WhatsApp avec un message
 * prêt, que la personne envoie à qui elle veut. Aucune remise ni récompense.
 * À n'afficher qu'après une action du visiteur (lit l'adresse du site).
 */
export default function ShareWithFriend({ year, onDark = false }: { year: string; onDark?: boolean }) {
  const locale = useLocale();
  const { share } = useUi();
  const path = hasFullJourney(locale) ? localePath("/commander", locale) : `/${locale}`;
  const url = `${window.location.origin}${path}?utm_source=whatsapp&utm_campaign=proche`;
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(`${share.message(year)}\n${url}`)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cta_click", { location: "partage_liste_attente" })}
      className={`inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors font-inter ${
        onDark ? "bg-gold hover:bg-gold-light" : "bg-emerald hover:bg-emerald/90"
      }`}
    >
      <MessageCircle size={16} className="flex-shrink-0" /> {share.button}
    </a>
  );
}
