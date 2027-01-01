import {
  AID_YEAR,
  CURRENT_YEAR,
  BOOKING_START_DATE,
  ORDER_CUTOFF_DATE,
  PRICE_AMOUNT,
  WHATSAPP_NUMBER,
} from "@/lib/constants";
import { getBookingPhase, type BookingPhase } from "@/lib/booking";
import { FAQS, type Faq } from "@/lib/faq";
import { localeUrl, type Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { LEGAL } from "@/lib/legal";
import { getInventory } from "@/lib/supabase/queries";
import { HAS_INTL_SITE, siteUrl } from "@/lib/site";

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
      availableLanguage: ["French", "English", "Arabic"],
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

// Disponibilité de l'offre selon l'état réel des réservations.
const AVAILABILITY: Record<BookingPhase, string> = {
  upcoming: "https://schema.org/OutOfStock",
  open: "https://schema.org/InStock",
  soldout: "https://schema.org/SoldOut",
  closed: "https://schema.org/OutOfStock",
};

export async function ProductJsonLd({ locale = "fr" }: { locale?: Locale }) {
  const t = getT(locale);
  // Pas de note (`aggregateRating`) : Google refuse les avis repris d'un autre
  // site, et les nôtres viennent de notre fiche Google.
  const phase = getBookingPhase(await getInventory(CURRENT_YEAR));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name:
      t("Sacrifice Aïd al-Adha {year} — Mouton avec vidéo nominative", { year: AID_YEAR }),
    description:
      t(
        "Mouton sacrifié en votre nom lors de l'Aïd al-Adha {year}, conforme à la Sounnah. Vidéo nominative envoyée par email. Viande distribuée aux nécessiteux.",
        { year: AID_YEAR }
      ),
    image: `${siteUrl(locale)}/opengraph-image`,
    brand: {
      "@type": "Brand",
      name: "Qurbaniya",
    },
    offers: {
      "@type": "Offer",
      url: localeUrl("/commander", locale),
      priceCurrency: "EUR",
      price: String(PRICE_AMOUNT),
      availability: AVAILABILITY[phase],
      validFrom: BOOKING_START_DATE.toISOString(),
      priceValidUntil: ORDER_CUTOFF_DATE.toISOString().slice(0, 10),
    },
  };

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

export function WebSiteJsonLd({ locale = "fr" }: { locale?: Locale }) {
  // Le domaine international sert plusieurs langues : il se présente en anglais.
  const intl = HAS_INTL_SITE && locale !== "fr";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Qurbaniya",
    url: siteUrl(locale),
    description: intl
      ? "Online qurbani service for Eid al-Adha, with a video in your name"
      : "Service de sacrifice de l'Aïd al-Adha en ligne avec vidéo nominative",
    inLanguage: intl ? "en" : "fr-FR",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
