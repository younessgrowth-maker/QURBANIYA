import { og } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import OrderPage from "@/components/sections/OrderPage";
import {
  AID_DATE_FULL,
  AID_DATE_LONG,
  AID_YEAR,
  BOOKING_START_LABEL,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
} from "@/lib/constants";
import { journeyAlternates } from "@/lib/i18n";

// Revalidation courte pour que la bascule "complet" se propage rapidement
// quand inventory.reserved_slots / is_open changent en base.
export const revalidate = 30;

export const metadata: Metadata = {
  title: `Commander un mouton pour l'Aïd ${AID_YEAR} : ${PRICE_AMOUNT} €`,
  description:
    `Un mouton sacrifié en votre nom à Madagascar pour l'Aïd al-Adha ${AID_YEAR}, la viande distribuée sur place, votre vidéo par email. ${PRICE_AMOUNT} € tout compris.`,
  alternates: journeyAlternates("/commander", "fr"),
  openGraph: og({
    title: `Commander un mouton pour l'Aïd al-Adha ${AID_YEAR} : ${PRICE_AMOUNT} €`,
    description:
      `Commandez votre sacrifice pour le ${AID_DATE_FULL}. Sacrifice conforme à la Sounnah, vidéo nominative par email, ${PRICE_AMOUNT}€ tout inclus.`,
    url: "https://qurbaniya.fr/commander",
  }),
};

function CommanderFaqJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Comment réserver mon mouton pour l'Aïd al-Adha ${AID_YEAR} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Les commandes se font sur cette page à partir du ${BOOKING_START_LABEL}. Vous remplissez le formulaire, vous réglez ${PRICE_AMOUNT} € par carte et vous recevez votre confirmation par email. L'Aïd al-Adha est prévu le ${AID_DATE_LONG}, une date à confirmer.`,
        },
      },
      {
        "@type": "Question",
        name: `Combien coûte un mouton pour l'Aïd ${AID_YEAR} chez Qurbaniya ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Le prix est de ${PRICE_AMOUNT}€ tout inclus : achat de l'animal conforme aux critères islamiques (âge, santé, intégrité), abattage rituel par un cheikh diplômé, vidéo nominative envoyée par email, et distribution de la viande aux nécessiteux.`,
        },
      },
      {
        "@type": "Question",
        name: "Le sacrifice est-il conforme à la Sounnah ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui. L'animal respecte tous les critères islamiques (plus d'un an, bonne santé, sans défauts disqualifiants). L'abattage est effectué par un cheikh diplômé selon le rite islamique, avec invocation au nom du commanditaire.",
        },
      },
      {
        "@type": "Question",
        name: "Comment ai-je la preuve que mon sacrifice a été effectué ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous recevez une vidéo nominative par email, et sur WhatsApp quand c'est possible, une fois le sacrifice accompli. Nous visons le jour de l'Aïd, mais selon la zone et les imprévus sur place cela peut aller jusqu'aux 3 jours de l'Aïd, durant lesquels le sacrifice reste pleinement valide. Votre nom est prononcé lors de l'invocation, et la vidéo montre l'animal et l'abattage rituel complet.",
        },
      },
      {
        "@type": "Question",
        name: `Jusqu'à quand puis-je commander pour l'Aïd ${AID_YEAR} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `À partir du ${BOOKING_START_LABEL}, et au plus tard ${ORDER_CUTOFF_LABEL}, dans la limite des places disponibles.`,
        },
      },
      {
        "@type": "Question",
        name: "Que devient la viande de mon sacrifice ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La viande est intégralement distribuée à des familles nécessiteuses, conformément à l'esprit du sacrifice de l'Aïd. Vous ne recevez pas la viande : vous accomplissez votre obligation religieuse en vous concentrant sur l'aspect spirituel, sans contrainte logistique.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function CommanderPage() {
  return (
    <OrderPage>
      <CommanderFaqJsonLd />
      {/* SEO: contenu informatif + FAQ */}
      <section className="mt-16 max-w-3xl mx-auto" aria-labelledby="faq-commander">
        <h2 id="faq-commander" className="text-2xl md:text-3xl font-black mb-6 text-center">
          Questions <span className="text-gold">fréquentes</span>
        </h2>

        <div className="space-y-5">
          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Comment réserver mon mouton pour l&apos;Aïd al-Adha {AID_YEAR} ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              Les commandes se font sur cette page à partir du <strong className="text-text-primary">{BOOKING_START_LABEL}</strong>. Vous remplissez le formulaire, vous réglez {PRICE_AMOUNT} € par carte et vous recevez votre confirmation par email. L&apos;Aïd al-Adha est prévu le <strong className="text-text-primary">{AID_DATE_LONG}</strong>, une date à confirmer.
            </p>
          </details>

          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Combien coûte un mouton pour l&apos;Aïd {AID_YEAR} chez Qurbaniya ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              <strong className="text-text-primary">{PRICE_AMOUNT}€ tout inclus</strong> : achat de l&apos;animal conforme aux critères islamiques (âge, santé, intégrité), abattage rituel par un cheikh diplômé, vidéo nominative envoyée par email, et distribution de la viande aux nécessiteux. Aucun frais caché. Pour comparer avec le marché, voir notre <Link href="/blog/prix-mouton-aid" className="text-gold hover:underline">guide des prix du mouton en France</Link>.
            </p>
          </details>

          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Le sacrifice est-il conforme à la Sounnah ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              Oui. L&apos;animal respecte tous les critères islamiques : plus d&apos;un an, bonne santé, sans défauts disqualifiants. L&apos;abattage est effectué par un cheikh diplômé selon le rite islamique, avec invocation au nom du commanditaire (la <em>tasmiyah</em> mentionnant votre nom).
            </p>
          </details>

          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Comment ai-je la preuve que mon sacrifice a été effectué ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              Vous recevez une <strong className="text-text-primary">vidéo nominative par email une fois le sacrifice accompli</strong>, et sur WhatsApp quand c&apos;est possible — nous visons le jour de l&apos;Aïd, et au plus tard durant les 3 jours de l&apos;Aïd selon la zone et les imprévus sur place. Votre nom est prononcé lors de l&apos;invocation, et la vidéo montre l&apos;animal et l&apos;abattage rituel complet.
            </p>
          </details>

          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Jusqu&apos;à quand puis-je commander pour l&apos;Aïd {AID_YEAR} ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              À partir du {BOOKING_START_LABEL}, et au plus tard <strong className="text-text-primary">{ORDER_CUTOFF_LABEL}</strong>, dans la limite des places disponibles.
            </p>
          </details>

          <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
            <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
              Que devient la viande de mon sacrifice ?
              <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-text-muted leading-relaxed text-sm">
              La viande est <strong className="text-text-primary">intégralement distribuée à des familles nécessiteuses</strong>, conformément à l&apos;esprit du sacrifice de l&apos;Aïd. Vous ne recevez pas la viande : vous accomplissez votre obligation religieuse en vous concentrant sur l&apos;aspect spirituel, sans contrainte logistique.
            </p>
          </details>
        </div>

        <div className="mt-10 text-center text-text-muted text-sm">
          D&apos;autres questions ? Consultez notre <Link href="/faq" className="text-gold hover:underline font-semibold">FAQ complète</Link> ou notre <Link href="/blog/sacrifice-aid-en-ligne-comment-ca-marche" className="text-gold hover:underline font-semibold">guide « comment ça marche »</Link>.
        </div>
      </section>
    </OrderPage>
  );
}
