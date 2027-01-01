import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import Tracker from "@/components/analytics/Tracker";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { og } from "@/lib/og";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { SITE_FR, SITE_INTL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_FR),
  title: {
    default: `Sacrifice mouton Aïd al-Adha ${AID_YEAR} — Vidéo nominative | Qurbaniya`,
    template: "%s | Qurbaniya",
  },
  description:
    `Déléguez votre sacrifice de l'Aïd al-Adha ${AID_YEAR}. Mouton sacrifié en votre nom à Madagascar, conforme à la Sunnah, preuve vidéo nominative. ${PRICE_AMOUNT}€ tout compris.`,
  authors: [{ name: "Qurbaniya" }],
  creator: "Qurbaniya",
  publisher: "Qurbaniya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
  openGraph: og({
    title: `Sacrifice Aïd al-Adha ${AID_YEAR} — Mouton + Vidéo nominative | Qurbaniya`,
    description:
      `Un mouton sacrifié en votre nom à Madagascar, conforme à la Sounnah. Vidéo nominative par email, ${PRICE_AMOUNT} € tout compris.`,
    url: SITE_FR,
  }),
  // Titre, description et image suivent ceux d'Open Graph, page par page.
  twitter: { card: "summary_large_image" },
  // Pas de `alternates` ici : défini dans le layout racine, il serait hérité
  // par toutes les pages sans canonical propre, qui se déclareraient alors
  // comme des doublons de l'accueil. La canonical et les hreflang de
  // l'accueil sont dans app/(marketing)/page.tsx.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // google: "YOUR_GOOGLE_VERIFICATION_CODE",  // To be added later
  },
};

/** Mêmes valeurs par défaut, sur le domaine des langues étrangères. */
export const intlMetadata: Metadata = {
  ...rootMetadata,
  metadataBase: new URL(SITE_INTL),
  openGraph: { ...rootMetadata.openGraph, url: SITE_INTL },
};

// Coquille <html> commune à tous les layouts racine. La langue est fixée
// par le layout qui l'appelle (app/(fr), app/en, app/ar, app/es, app/tr) :
// plus besoin de lire les en-têtes de la requête, donc les pages peuvent
// être rendues statiquement.
export default function RootShell({
  lang,
  dir = "ltr",
  children,
}: Readonly<{
  lang: Locale;
  dir?: "ltr" | "rtl";
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} dir={dir} className={`${inter.variable} ${playfair.variable}`}>
      {/* eslint-disable-next-line @next/next/no-head-element -- ce composant est la coquille des layouts racine */}
      <head>
        {/* DNS prefetch for non-critical origins */}
        <link rel="dns-prefetch" href="https://wa.me" />
        {/* L'image du hero est préchargée par next/image (`priority`) sur
            l'accueil : pas de préchargement manuel ici, il téléchargeait
            l'original Unsplash sur toutes les pages sans jamais servir. */}
        <meta name="theme-color" content="#1B4332" />
      </head>
      <body className="antialiased">
        <OrganizationJsonLd />
        <WebSiteJsonLd locale={lang} />
        <Suspense fallback={null}>
          <Tracker />
        </Suspense>
        <LocaleProvider locale={lang} messages={getMessages(lang)}>
          {children}
          <WhatsAppFloat />
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
