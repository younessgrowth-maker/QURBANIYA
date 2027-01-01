import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import OrderCheckout from "@/components/forms/OrderCheckout";
import InventoryStatus from "@/components/sections/InventoryStatus";
import SoldOutPanel from "@/components/sections/SoldOutPanel";
import CommanderTrustStrip from "@/components/sections/CommanderTrustStrip";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import LocalPrice from "@/components/ui/LocalPrice";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  CURRENT_YEAR,
  isBeforeOpening,
  AID_YEAR,
  NEXT_AID_YEAR,
  PRICE_AMOUNT,
  STATS,
} from "@/lib/constants";
import { getBookingPhase } from "@/lib/booking";
import { getTotalReviews, ratingLabel } from "@/lib/google-reviews";
import { localeUrl, type Locale } from "@/lib/i18n";
import { aidLabel, bookingStartShort } from "@/lib/locale-dates";
import { getT } from "@/lib/messages";
import { getInventory } from "@/lib/supabase/queries";
import { UI } from "@/lib/ui-strings";

/** Page de commande. `children` : la FAQ de la page, propre à chaque langue. */
export default async function OrderPage({
  locale = "fr",
  children,
}: {
  locale?: Locale;
  children: ReactNode;
}) {
  const t = getT(locale);
  const gold = { b: (c: string) => <span className="text-gold">{c}</span> };
  const goldLine = { b: (c: string) => <span className="block text-gold">{c}</span> };
  const bold = { b: (c: string) => <strong className="text-text-primary">{c}</strong> };
  // Inventory lecture côté serveur — détermine si on bascule en mode
  // "Complet → liste d'attente" plutôt que d'afficher le formulaire.
  // Fail-open : si Supabase est down, on garde le tunnel ouvert (l'API
  // /api/orders refusera la commande si vraiment plein).
  const phase = getBookingPhase(await getInventory(CURRENT_YEAR));
  const open = phase === "open";
  const isFull = phase === "soldout";
  const isUpcoming = phase === "upcoming";

  // Avant l'ouverture : tout le service en trois étapes, avant de demander l'email.
  const steps = [
    [t("Inscrivez-vous"), t("Votre prénom et votre email suffisent.")],
    [t("Recevez notre email à l'ouverture"), t("Vous réservez alors votre mouton, {price} €.", { price: PRICE_AMOUNT })],
    [t("Recevez la vidéo à votre nom"), t("Sacrifice à Madagascar. La viande est donnée aux familles sur place, vous ne la recevez pas.")],
  ];

  return (
    <>
      <ProductJsonLd locale={locale} />
      <BreadcrumbJsonLd items={[
        { name: UI[locale].home, url: localeUrl("/", locale) },
        { name: t("Commander"), url: localeUrl("/commander", locale) },
      ]} />
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Breadcrumb locale={locale} items={[{ label: t("Commander mon sacrifice") }]} />
          {/* Compteur de places dynamique (visible uniquement si stock < 75) */}
          {open && <InventoryStatus className="mb-6" showCta={false} locale={locale} />}

          {/* Page header */}
          <div className="text-center mb-6 md:mb-10">
            <h1 className="text-3xl md:text-4xl font-black uppercase mb-2">
              {isFull
                ? t.rich("RÉSERVATIONS <b>AÏD {year} COMPLÈTES</b>", gold, { year: AID_YEAR })
                : isUpcoming
                ? isBeforeOpening()
                ? t.rich("MOUTON DE L'AÏD {year} <b>OUVERTURE LE {date}</b>", goldLine, { year: AID_YEAR, date: bookingStartShort(locale) })
                : t.rich("MOUTON DE L'AÏD {year} <b>BIENTÔT OUVERT</b>", goldLine, { year: AID_YEAR })
                : open
                ? t.rich("COMMANDER MON MOUTON <b>POUR L'AÏD {year}</b>", gold, { year: AID_YEAR })
                : t.rich("RÉSERVATIONS <b>AÏD {year} CLOSES</b>", gold, { year: AID_YEAR })}
            </h1>
            {!isUpcoming && <p className="text-text-muted">
              {isFull
                ? t("Toutes les places sont prises. Une réservation peut se libérer — inscrivez-vous sur la liste d'attente ci-dessous.")
                : open
                ? t.rich(
                    "Aïd prévu le <b>{date}</b>. Vidéo nominative par email, viande aux nécessiteux. <b>{price}€ tout inclus.</b>",
                    bold,
                    { date: aidLabel(locale, "long"), price: PRICE_AMOUNT }
                  )
                : t("L'Aïd al-Adha {year} est passé. Les commandes pour l'édition {next} ouvriront en début d'année prochaine.", {
                    year: AID_YEAR,
                    next: NEXT_AID_YEAR,
                  })}
            </p>}
            {/* Preuves vérifiables, avant de demander quoi que ce soit. */}
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold text-primary">
              <span>{t("{rating}/5 sur Google ({count} avis)", { rating: ratingLabel(locale), count: getTotalReviews() })}</span>
              <span>{t("+{count} sacrifices par notre équipe", { count: STATS.sacrificesCompleted })}</span>
            </p>
            {(open || isUpcoming) && <LocalPrice className="text-text-muted text-sm mt-2" />}
          </div>

          {isUpcoming && (
            <ol className="max-w-2xl mx-auto mb-5 md:mb-8 space-y-3">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex items-start gap-3">
                  <span aria-hidden="true" className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-snug">
                    <strong className="block text-text-primary">{title}</strong>
                    <span className="text-text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}

          {isFull ? (
            /* Stock épuisé : panneau liste d'attente */
            <SoldOutPanel />
          ) : open ? (
            <OrderCheckout />
          ) : (
            /* Pas encore ouvert, ou Aïd passé / cut-off dépassé : on réutilise le
               SoldOutPanel en mode "closed" qui propose le même formulaire
               de waitlist (prénom + email + tel) mais avec un copy adapté
               (inscription pour l'édition suivante vs sold-out de l'édition en cours). Les
               inscriptions atterrissent dans la même table `waitlist`
               avec source="commander_closed", utile pour segmenter ensuite. */
            <SoldOutPanel variant={isUpcoming ? "upcoming" : "closed"} />
          )}

          {/* Avis vérifiés, juste avant la FAQ. */}
          {(open || isUpcoming) && (
            <section className="mt-16" aria-label={t("Avis de nos clients")}>
              <CommanderTrustStrip locale={locale} />
              {/* Cette page n'existe qu'en français. */}
              {locale === "fr" && (
                <p className="text-center text-sm">
                  <Link href="/qui-sommes-nous" className="text-gold hover:underline font-semibold">
                    Qui sommes-nous, et comment vérifier votre sacrifice&nbsp;?
                  </Link>
                </p>
              )}
            </section>
          )}

          {children}
        </div>
      </main>
    </>
  );
}
