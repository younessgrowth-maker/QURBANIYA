import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import Tracker from "@/components/analytics/Tracker";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { AID_YEAR } from "@/lib/constants";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://qurbaniya.fr"),
  title: {
    default: `Sacrifice mouton Aïd al-Adha ${AID_YEAR} — Vidéo nominative | Qurbaniya`,
    template: "%s | Qurbaniya",
  },
  description:
    `Déléguez votre sacrifice de l'Aïd al-Adha ${AID_YEAR}. Mouton sacrifié en votre nom à Madagascar, conforme à la Sunnah, preuve vidéo nominative. 140€ tout compris.`,
  keywords: [
    `sacrifice aid ${AID_YEAR}`,
    "mouton aid en ligne",
    "qurban france",
    "oudhiya en ligne",
    "sacrifice aid al adha",
    "aqiqa en ligne",
    "sacrifice mouton en ligne",
    `aid el kebir ${AID_YEAR} sacrifice`,
    "sacrifice aid al adha pas cher",
    "déléguer sacrifice aid",
    "sacrifice conforme sounnah",
    `fête du mouton ${AID_YEAR}`,
    "qurban en ligne france",
  ],
  authors: [{ name: "Qurbaniya" }],
  creator: "Qurbaniya",
  publisher: "Qurbaniya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
  openGraph: {
    title: `Sacrifice Aïd al-Adha ${AID_YEAR} — Mouton + Vidéo nominative | Qurbaniya`,
    description:
      "Déléguez votre sacrifice en toute confiance. Mouton conforme à la Sounnah, vidéo nominative par WhatsApp, à partir de 140€.",
    url: "https://qurbaniya.fr",
    siteName: "Qurbaniya",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Sacrifice Aïd al-Adha ${AID_YEAR} — Mouton + Vidéo nominative`,
    description:
      "Déléguez votre sacrifice en toute confiance. Vidéo nominative, conforme à la Sounnah, à partir de 140€.",
  },
  alternates: {
    canonical: "https://qurbaniya.fr",
    languages: {
      "fr-FR": "https://qurbaniya.fr",
      "en": "https://qurbaniya.fr/en",
      "ar": "https://qurbaniya.fr/ar",
      "tr": "https://qurbaniya.fr/tr",
      "x-default": "https://qurbaniya.fr",
    },
  },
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Lit la locale détectée par le middleware (header x-locale).
  // Avant ce fix : `lang="fr"` en dur sur toutes les pages, y compris /en
  // /ar /es /tr → Google indexait dans la mauvaise langue, screen readers
  // lisaient l'arabe en voix française, RTL non appliqué pour AR.
  const { headers } = await import("next/headers");
  const h = await headers();
  const lang = h.get("x-locale") || "fr";
  const dir = (h.get("x-locale-dir") as "ltr" | "rtl") || "ltr";
  return (
    <html lang={lang} dir={dir} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Preconnect to critical origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* DNS prefetch for non-critical origins */}
        <link rel="dns-prefetch" href="https://wa.me" />
        {/* Preload hero image for LCP optimization */}
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=1600&q=80"
          fetchPriority="high"
        />
        <meta name="theme-color" content="#1B4332" />
      </head>
      <body className="antialiased">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Suspense fallback={null}>
          <Tracker />
        </Suspense>
        {children}
        <WhatsAppFloat />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
