import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isIntlHost, SITE_FR, SITE_INTL } from "@/lib/site";

// Lit le domaine demandé : chaque site annonce son propre plan.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = isIntlHost((await headers()).get("host")) ? SITE_INTL : SITE_FR;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // On disallow /admin (même si redirect 307 vers login) pour ne pas
        // exposer l'existence de la route dans les crawls. Idem /confirmation
        // (pages stateful via query string, pas de valeur SEO).
        disallow: ["/api/", "/login", "/mes-commandes", "/admin", "/confirmation", "/en/confirmation", "/ar/confirmation", "/auth/"],
      },
    ],
    sitemap: `${site}/sitemap.xml`,
  };
}
