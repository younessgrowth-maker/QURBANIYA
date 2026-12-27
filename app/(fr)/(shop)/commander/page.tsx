import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import OrderForm from "@/components/forms/OrderForm";
import OrderSummary from "@/components/forms/OrderSummary";
import InventoryStatus from "@/components/sections/InventoryStatus";
import SoldOutPanel from "@/components/sections/SoldOutPanel";
import CommanderTrustStrip from "@/components/sections/CommanderTrustStrip";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  CURRENT_YEAR,
  BOOKING_START_LABEL,
  isBeforeOpening,
  AID_DATE_FULL,
  AID_DATE_LONG,
  AID_DATE_SHORT,
  AID_DATE_WEEKDAY,
  AID_YEAR,
  ORDER_CUTOFF_LABEL,
  NEXT_AID_YEAR,
  PRICE_AMOUNT,
} from "@/lib/constants";
import { getBookingPhase } from "@/lib/booking";
import { getInventory } from "@/lib/supabase/queries";

// Revalidation courte pour que la bascule "complet" se propage rapidement
// quand inventory.reserved_slots / is_open changent en base.
export const revalidate = 30;

export const metadata: Metadata = {
  title: `Réserver mon mouton pour l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_SHORT}) — ${PRICE_AMOUNT}€`,
  description:
    `Commander / réserver votre mouton pour l'Aïd al-Adha ${AID_YEAR} (${AID_DATE_WEEKDAY}). Sacrifice conforme à la Sounnah, vidéo nominative WhatsApp, viande distribuée aux nécessiteux. ${PRICE_AMOUNT}€ tout inclus, partout en France.`,
  keywords: [
    `commander mouton aid ${AID_YEAR}`,
    `reserver mouton aid ${AID_YEAR}`,
    `reservation mouton aid ${AID_YEAR}`,
    `mouton pour aid ${AID_YEAR}`,
    `sacrifice mouton aid ${AID_YEAR}`,
    `mouton aid al adha ${AID_YEAR}`,
    "qurbani france",
    `tabaski ${AID_YEAR} france`,
  ],
  alternates: {
    canonical: "https://qurbaniya.fr/commander",
  },
  openGraph: {
    title: `Réserver mon mouton pour l'Aïd al-Adha ${AID_YEAR} — ${PRICE_AMOUNT}€ | Qurbaniya`,
    description:
      `Commandez votre sacrifice pour le ${AID_DATE_FULL}. Sacrifice conforme à la Sounnah, vidéo nominative WhatsApp, ${PRICE_AMOUNT}€ tout inclus.`,
    url: "https://qurbaniya.fr/commander",
  },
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
          text: `Remplissez le formulaire de commande sur cette page (2 minutes), réglez ${PRICE_AMOUNT}€ par carte, et recevez votre confirmation par email. Votre sacrifice sera effectué le ${AID_DATE_LONG}, jour de l'Aïd al-Adha, en votre nom.`,
        },
      },
      {
        "@type": "Question",
        name: `Combien coûte un mouton pour l'Aïd ${AID_YEAR} chez Qurbaniya ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Le prix est de ${PRICE_AMOUNT}€ tout inclus : achat de l'animal conforme aux critères islamiques (âge, santé, intégrité), abattage rituel par un cheikh diplômé, vidéo nominative envoyée par WhatsApp, et distribution de la viande aux nécessiteux.`,
        },
      },
      {
        "@type": "Question",
        name: "Le sacrifice est-il conforme à la Sounnah ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui. L'animal respecte tous les critères islamiques (âge minimum, bonne santé, sans défauts disqualifiants). L'abattage est effectué par un cheikh diplômé selon le rite islamique, avec invocation au nom du commanditaire.",
        },
      },
      {
        "@type": "Question",
        name: "Comment ai-je la preuve que mon sacrifice a été effectué ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous recevez une vidéo nominative par WhatsApp une fois le sacrifice accompli. Nous visons le jour de l'Aïd, mais selon la zone et les imprévus sur place cela peut aller jusqu'aux 3 jours de l'Aïd, durant lesquels le sacrifice reste pleinement valide. Votre nom est prononcé lors de l'invocation, et la vidéo montre l'animal et l'abattage rituel complet.",
        },
      },
      {
        "@type": "Question",
        name: `Jusqu'à quand puis-je commander pour l'Aïd ${AID_YEAR} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Les commandes sont ouvertes jusqu'à épuisement du stock, et au plus tard ${ORDER_CUTOFF_LABEL} (quelques heures avant le sacrifice de l'Aïd). Cependant, nous recommandons de réserver le plus tôt possible : chaque année, les places s'épuisent rapidement à l'approche de l'Aïd.`,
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

export default async function CommanderPage() {
  // Inventory lecture côté serveur — détermine si on bascule en mode
  // "Complet → liste d'attente" plutôt que d'afficher le formulaire.
  // Fail-open : si Supabase est down, on garde le tunnel ouvert (l'API
  // /api/orders refusera la commande si vraiment plein).
  const phase = getBookingPhase(await getInventory(CURRENT_YEAR));
  const open = phase === "open";
  const isFull = phase === "soldout";
  const isUpcoming = phase === "upcoming";

  return (
    <>
      <ProductJsonLd />
      <CommanderFaqJsonLd />
      <BreadcrumbJsonLd items={[
        { name: "Accueil", url: "https://qurbaniya.fr" },
        { name: "Commander", url: "https://qurbaniya.fr/commander" },
      ]} />
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Breadcrumb items={[
            { label: "Commander mon sacrifice", },
          ]} />
          {/* Compteur de places dynamique (visible uniquement si stock < 75) */}
          {open && <InventoryStatus className="mb-6" showCta={false} />}

          {/* Page header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-black uppercase mb-2">
              {isFull ? (
                <>
                  RÉSERVATIONS <span className="text-gold">AÏD {AID_YEAR} COMPLÈTES</span>
                </>
              ) : open ? (
                <>
                  COMMANDER MON MOUTON <span className="text-gold">POUR L&apos;AÏD {AID_YEAR}</span>
                </>
              ) : isUpcoming ? (
                <>
                  RÉSERVATIONS <span className="text-gold">AÏD {AID_YEAR} : BIENTÔT</span>
                </>
              ) : (
                <>
                  RÉSERVATIONS <span className="text-gold">AÏD {AID_YEAR} CLOSES</span>
                </>
              )}
            </h1>
            <p className="text-text-muted">
              {isFull ? (
                <>
                  Toutes les places sont prises. Une réservation peut se libérer — inscrivez-vous sur la liste d&apos;attente ci-dessous.
                </>
              ) : open ? (
                <>
                  Sacrifice le <strong className="text-text-primary">{AID_DATE_LONG}</strong>. Vidéo nominative WhatsApp, viande aux nécessiteux. <strong className="text-text-primary">{PRICE_AMOUNT}€ tout inclus.</strong>
                </>
              ) : isUpcoming ? (
                <>
                  {isBeforeOpening()
                    ? `Les réservations ouvrent le ${BOOKING_START_LABEL}.`
                    : "Les réservations ouvrent prochainement."}{" "}
                  <strong className="text-text-primary">{PRICE_AMOUNT}€ tout inclus.</strong>
                </>
              ) : (
                <>
                  L&apos;Aïd al-Adha {AID_YEAR} est passé. Les commandes pour l&apos;édition {NEXT_AID_YEAR} ouvriront en début d&apos;année prochaine.
                </>
              )}
            </p>
          </div>

          {isFull ? (
            /* Stock épuisé : panneau liste d'attente */
            <SoldOutPanel />
          ) : open ? (
            <>
              {/* 2-col layout */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
              {/* Form */}
              <div className="bg-white border border-gray-100/80 rounded-card p-6 md:p-8 shadow-soft">
                <OrderForm />
              </div>

              {/* Sticky summary */}
              <div className="hidden lg:block">
                <OrderSummary />
              </div>

              {/* Mobile summary (above fold on mobile shows inline) */}
              <div className="lg:hidden">
                <OrderSummary />
              </div>
            </div>
            </>
          ) : (
            /* Pas encore ouvert, ou Aïd passé / cut-off dépassé : on réutilise le
               SoldOutPanel en mode "closed" qui propose le même formulaire
               de waitlist (prénom + email + tel) mais avec un copy adapté
               (inscription pour l'édition suivante vs sold-out de l'édition en cours). Les
               inscriptions atterrissent dans la même table `waitlist`
               avec source="commander_closed", utile pour segmenter ensuite. */
            <>
              <SoldOutPanel variant={isUpcoming ? "upcoming" : "closed"} />
              <div className="max-w-2xl mx-auto mt-6 text-center">
                <p className="text-sm text-text-muted-light">
                  Une question ?{" "}
                  <a href={`mailto:support@qurbaniya.fr?subject=A%C3%AFd%20${isUpcoming ? AID_YEAR : NEXT_AID_YEAR}`} className="text-gold hover:underline font-semibold">support@qurbaniya.fr</a>
                  {" · "}
                  <Link href="/blog" className="text-gold hover:underline font-semibold">blog</Link>
                  {" · "}
                  <Link href="/faq" className="text-gold hover:underline font-semibold">FAQ</Link>
                </p>
              </div>
            </>
          )}

          {/* Avis vérifiés — preuve sociale après le tunnel, juste avant la FAQ. */}
          {open && (
            <section className="mt-16" aria-label="Avis de nos clients">
              <CommanderTrustStrip />
              <p className="text-center text-sm">
                <Link href="/qui-sommes-nous" className="text-gold hover:underline font-semibold">
                  Qui sommes-nous, et comment vérifier votre sacrifice&nbsp;?
                </Link>
              </p>
            </section>
          )}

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
                  Remplissez le formulaire ci-dessus (2 minutes), réglez {PRICE_AMOUNT}€ par carte bancaire, et recevez votre confirmation par email. Votre sacrifice sera effectué le <strong className="text-text-primary">{AID_DATE_LONG}</strong>, jour de l&apos;Aïd al-Adha, en votre nom.
                </p>
              </details>

              <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
                <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
                  Combien coûte un mouton pour l&apos;Aïd {AID_YEAR} chez Qurbaniya ?
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-text-muted leading-relaxed text-sm">
                  <strong className="text-text-primary">{PRICE_AMOUNT}€ tout inclus</strong> : achat de l&apos;animal conforme aux critères islamiques (âge, santé, intégrité), abattage rituel par un cheikh diplômé, vidéo nominative envoyée par WhatsApp, et distribution de la viande aux nécessiteux. Aucun frais caché. Pour comparer avec le marché, voir notre <Link href="/blog/prix-mouton-aid" className="text-gold hover:underline">guide des prix du mouton en France</Link>.
                </p>
              </details>

              <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
                <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
                  Le sacrifice est-il conforme à la Sounnah ?
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-text-muted leading-relaxed text-sm">
                  Oui. L&apos;animal respecte tous les critères islamiques : âge minimum, bonne santé, sans défauts disqualifiants. L&apos;abattage est effectué par un cheikh diplômé selon le rite islamique, avec invocation au nom du commanditaire (la <em>tasmiyah</em> mentionnant votre nom).
                </p>
              </details>

              <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
                <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
                  Comment ai-je la preuve que mon sacrifice a été effectué ?
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-text-muted leading-relaxed text-sm">
                  Vous recevez une <strong className="text-text-primary">vidéo nominative par WhatsApp une fois le sacrifice accompli</strong> — nous visons le jour de l&apos;Aïd, et au plus tard durant les 3 jours de l&apos;Aïd selon la zone et les imprévus sur place. Votre nom est prononcé lors de l&apos;invocation, et la vidéo montre l&apos;animal et l&apos;abattage rituel complet.
                </p>
              </details>

              <details className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
                <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
                  Jusqu&apos;à quand puis-je commander pour l&apos;Aïd {AID_YEAR} ?
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-text-muted leading-relaxed text-sm">
                  Les commandes sont ouvertes jusqu&apos;à épuisement du stock, et au plus tard <strong className="text-text-primary">{ORDER_CUTOFF_LABEL}</strong> (quelques heures avant le sacrifice de l&apos;Aïd). Cependant, nous recommandons de réserver le plus tôt possible : chaque année, les places s&apos;épuisent rapidement à l&apos;approche de l&apos;Aïd.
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
        </div>
      </main>
    </>
  );
}
