"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { usePathname } from "next/navigation";
import { useUi } from "@/components/providers/LocaleProvider";
import { whatsappUrl } from "@/lib/constants";

// Bouton WhatsApp flottant fixe en bas à droite, visible sur toutes les
// pages publiques. Caché sur /admin et /confirmation où il pollue l'UX, et sur
// les pages qui ont déjà leur bouton.
//
// 87% du trafic est mobile + l'audience musulmane préfère WhatsApp à l'email
// pour les questions urgentes. Réduit les abandons de panier dus au doute.

// Pages du groupe (marketing) : elles ont déjà leur propre bouton WhatsApp
// (WhatsAppButton), placé au-dessus de la barre « Réserver » sur mobile.
const PAGES_WITH_OWN_BUTTON = [
  "/",
  "/en",
  "/ar",
  "/impact",
  "/qui-sommes-nous",
  "/cgv",
  "/confidentialite",
  "/mentions-legales",
];

export default function WhatsAppFloat() {
  // Page d'accueil pré-rendue : son adresse peut être rendue « /index ».
  const pathname = (usePathname() || "/").replace(/^\/index$/, "/");
  const { whatsapp } = useUi();
  const [coversSubmit, setCoversSubmit] = useState(false);

  // Sur mobile, la bulle recouvrait le bouton de paiement : elle s'efface
  // tant qu'il est à l'écran.
  useEffect(() => {
    const button = document.getElementById("order-submit");
    if (!button) return;
    const observer = new IntersectionObserver(([entry]) => setCoversSubmit(entry.isIntersecting));
    observer.observe(button);
    return () => {
      observer.disconnect();
      setCoversSubmit(false);
    };
  }, [pathname]);

  // Pas de widget sur les zones où le client est déjà engagé/admin
  if (
    PAGES_WITH_OWN_BUTTON.includes(pathname) ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/confirmation") ||
    pathname.startsWith("/en/confirmation") ||
    pathname.startsWith("/ar/confirmation") ||
    pathname.startsWith("/auth")
  ) {
    return null;
  }

  return (
    <a
      href={whatsappUrl(whatsapp.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.label}
      className={`fixed bottom-5 right-5 z-40 ${coversSubmit ? "hidden md:flex" : "flex"} items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all active:scale-95`}
    >
      <WhatsAppIcon />
    </a>
  );
}
