"use client";

import { useEffect, useState } from "react";

/**
 * Vrai tant qu'un bouton de formulaire marqué `data-main-action` est à l'écran.
 * Sur mobile, la bulle WhatsApp s'efface alors, au lieu de le recouvrir.
 */
export function useSubmitInView(pathname: string): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setInView(seen.size > 0);
    });
    document.querySelectorAll("[data-main-action]").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setInView(false);
    };
  }, [pathname]);

  return inView;
}
