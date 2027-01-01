import {
  AID_YEAR,
  CURRENT_YEAR,
  AID_DATE_ISO,
  TASHRIQ_END_ISO,
  PRICE_AMOUNT,
  WHATSAPP_NUMBER,
} from "@/lib/constants";
import { FAQS, type Faq } from "@/lib/faq";
import { localePath, type Locale } from "@/lib/i18n";
import { LEGAL } from "@/lib/legal";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: LEGAL.nomCommercial,
    legalName: LEGAL.raisonSociale,
    identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: LEGAL.siren },
    vatID: LEGAL.tvaIntracom,
    address: {
      "@type": "PostalAddress",
      streetAddress: LEGAL.siegeSocial.voie,
      postalCode: LEGAL.siegeSocial.codePostal,
      addressLocality: LEGAL.siegeSocial.ville,
      addressCountry: "FR",
    },
    sameAs: ["https://instagram.com/qurbaniya", "https://tiktok.com/@qurbaniya"],
    url: "https://qurbaniya.fr",
    logo: "https://qurbaniya.fr/logos/qurbaniya-logo-dark.svg",
    description:
      "Service de sacrifice de l'Aïd al-Adha en ligne, conforme à la Sounnah, avec preuve vidéo nominative.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: LEGAL.email,
      telephone: `+${WHATSAPP_NUMBER}`,
      availableLanguage: ["French", "Arabic"],
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Seuil minimum d'avis approuvés pour afficher aggregateRating dans le schema.
// Google n'affiche les étoiles dans la SERP qu'à partir de plusieurs avis,
// et un schema avec 1-2 avis a tendance à être ignoré ou pénalisé.
const MIN_REVIEWS_FOR_RATING = 3;

async function fetchAggregateRating(): Promise<{
  ratingValue: number;
  reviewCount: number;
} | null> {
  // Server-only: l'import est dynamique pour éviter de fail en client si
  // Supabase env est manquante (ex: build statique d'une page client par erreur).
  try {
    const { createServiceRoleClient } = await import("@/lib/supabase/server");
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("reviews")
      .select("rating")
      .eq("status", "approved");
    if (error || !data || data.length < MIN_REVIEWS_FOR_RATING) return null;
    const sum = data.reduce(
      (acc: number, r: { rating: number }) => acc + r.rating,
      0
    );
    const ratingValue = Math.round((sum / data.length) * 10) / 10;
    return { ratingValue, reviewCount: data.length };
  } catch {
    return null;
  }
}

export async function ProductJsonLd({ locale = "fr" }: { locale?: Locale }) {
  // Avis VÉRIFIÉS uniquement (table reviews, status='approved'). Les 3 avis
  // Google sont copiés dans cette table avec attribution dans le UI. Conforme
  // à L.121-4 du Code de la consommation : les avis affichés doivent être
  // réels et vérifiables — c'est le cas ici (Google + formulaire client).
  const aggregate = await fetchAggregateRating();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name:
      locale === "en"
        ? `Eid al-Adha ${AID_YEAR} qurbani: sheep with a video in your name`
        : `Sacrifice Aïd al-Adha ${AID_YEAR} — Mouton avec vidéo nominative`,
    description:
      locale === "en"
        ? `A sheep sacrificed in your name for Eid al-Adha ${AID_YEAR}, in line with the Sunnah. Video with your name sent by email. Meat given to families in need.`
        : `Mouton sacrifié en votre nom lors de l'Aïd al-Adha ${AID_YEAR}, conforme à la Sounnah. Vidéo nominative envoyée par email. Viande distribuée aux nécessiteux.`,
    image: "https://qurbaniya.fr/opengraph-image",
    brand: {
      "@type": "Brand",
      name: "Qurbaniya",
    },
    offers: {
      "@type": "Offer",
      url: `https://qurbaniya.fr${localePath("/commander", locale)}`,
      priceCurrency: "EUR",
      price: String(PRICE_AMOUNT),
      availability: "https://schema.org/LimitedAvailability",
      validFrom: `${CURRENT_YEAR}-01-01`,
      // Prolongé jusqu'à la prochaine édition : une date passée
      // fait considérer l'offre comme expirée par Google → perte du rich
      // snippet prix/disponibilité. La fermeture réelle des commandes est
      // gérée applicativement par isOrderingOpen() sur /commander.
      validThrough: `${CURRENT_YEAR + 1}-06-30`,
      priceValidUntil: `${CURRENT_YEAR + 1}-06-30`,
    },
  };

  if (aggregate) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: aggregate.ratingValue,
      reviewCount: aggregate.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQPageJsonLd({ faqs = FAQS }: { faqs?: Faq[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function EventJsonLd({ locale = "fr" }: { locale?: Locale }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name:
      locale === "en"
        ? `Eid al-Adha ${AID_YEAR}: online qurbani with Qurbaniya`
        : `Aïd al-Adha ${AID_YEAR} — Sacrifice en ligne avec Qurbaniya`,
    startDate: AID_DATE_ISO,
    endDate: TASHRIQ_END_ISO,
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: {
      "@type": "VirtualLocation",
      url: locale === "fr" ? "https://qurbaniya.fr" : `https://qurbaniya.fr${localePath("/", locale)}`,
    },
    description:
      locale === "en"
        ? `Order your Eid al-Adha ${AID_YEAR} qurbani online. A sheep sacrificed in your name, with a video.`
        : `Réservez votre sacrifice de l'Aïd al-Adha ${AID_YEAR} en ligne. Mouton sacrifié en votre nom avec vidéo nominative.`,
    organizer: {
      "@type": "Organization",
      name: "Qurbaniya",
      url: "https://qurbaniya.fr",
    },
    offers: {
      "@type": "Offer",
      url: `https://qurbaniya.fr${localePath("/commander", locale)}`,
      price: String(PRICE_AMOUNT),
      priceCurrency: "EUR",
      // Aligné sur ProductJsonLd (LimitedAvailability) — évite des données
      // structurées contradictoires entre les deux schémas pour la même offre.
      availability: "https://schema.org/LimitedAvailability",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Qurbaniya",
    url: "https://qurbaniya.fr",
    description: "Service de sacrifice de l'Aïd al-Adha en ligne avec vidéo nominative",
    inLanguage: "fr-FR",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
