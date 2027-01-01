"use client";

import Link from "next/link";
import Image from "next/image";
import HeroGuarantees from "@/components/ui/HeroGuarantees";
import LocalPrice from "@/components/ui/LocalPrice";
import { AID_YEAR, isBeforeOpening, PRICE_AMOUNT } from "@/lib/constants";
import { bookingStartLabel } from "@/lib/locale-dates";
import { ratingLabel, getTotalReviews } from "@/lib/google-reviews";
import { useInventory } from "@/components/providers/InventoryProvider";
import { useLocale, usePath, useT } from "@/components/providers/LocaleProvider";

// Photo prise par l'équipe : distribution de la viande, Aïd 2026.
const HERO_IMAGE = "/images/distribution-familles-2026-accueil.jpg";

/**
 * Premier écran : ce que l'on achète, où, à quel prix, et le fait que le client
 * ne reçoit pas la viande. Le bouton doit rester visible sur un écran 360 × 640.
 */
export default function Hero() {
  const { phase } = useInventory();
  const t = useT();
  const path = usePath();
  const locale = useLocale();

  const action =
    phase === "open"
      ? t("Réserver mon sacrifice, {price} €", { price: PRICE_AMOUNT })
      : phase === "soldout"
        ? t("M'inscrire sur la liste d'attente")
        : t("Me prévenir de l'ouverture");
  const note =
    phase === "open"
      ? t("Remboursement intégral tant que le sacrifice n'a pas eu lieu.")
      : phase === "soldout"
        ? t("Complet pour l'Aïd {year}.", { year: AID_YEAR })
        : phase === "upcoming" && isBeforeOpening()
          ? t("Ouverture le {date}, inscription gratuite.", { date: bookingStartLabel(locale) })
          : t("Inscription gratuite et sans engagement.");

  return (
    <>
      <section className="on-dark bg-primary text-white pt-[72px] md:grid md:grid-cols-[1.05fr_1fr] md:min-h-[620px]">
        <figure className="relative h-[23svh] min-h-[130px] max-h-[240px] md:order-2 md:h-auto md:max-h-none">
          <Image
            src={HERO_IMAGE}
            alt={t("Familles de Madagascar avec leur part de viande, distribution de l'Aïd 2026")}
            fill
            className="object-cover object-[50%_72%]"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent px-5 pt-6 pb-2 text-xs text-white">
            {t("Distribution de l'Aïd 2026, Madagascar")}
          </figcaption>
        </figure>

        <div className="px-5 pt-5 pb-6 md:py-20 md:ps-[max(2rem,calc((100vw-80rem)/2+1rem))] md:pe-14 md:flex md:flex-col md:justify-center">
          <h1 className="font-playfair font-bold leading-[1.12] text-balance text-[clamp(1.7rem,7.4vw,2.1rem)] md:text-[clamp(2.25rem,3.9vw,3.5rem)] mb-3 md:mb-6">
            {t("Votre mouton de l'Aïd, sacrifié en votre nom à Madagascar")}
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-white/90 max-w-[34rem] mb-5 md:mb-8">
            {t.rich(
              "<b>{price} € tout compris.</b> Vous recevez la vidéo à votre nom. La viande est donnée aux familles sur place, vous n'en recevez pas.",
              { b: (c) => <strong className="text-gold-light font-bold">{c}</strong> },
              { price: PRICE_AMOUNT }
            )}
          </p>
          <div className="md:max-w-sm">
            <Link
              href={path("/commander")}
              className="flex min-h-[52px] items-center justify-center rounded-button bg-gold-light hover:bg-[#E0BA5F] px-6 py-3 text-center text-base font-bold text-primary-dark transition-colors"
            >
              {action}
            </Link>
            <p className="mt-2 text-sm text-center text-white/85">{note}</p>
            <LocalPrice className="mt-1 text-sm text-center text-white/85" />
          </div>
          <div className="mt-4 md:mt-10 pt-2 border-t border-white/15 flex flex-wrap items-center justify-between md:justify-start gap-x-8 text-sm">
            <a href="#avis-google" className="inline-flex min-h-11 items-center underline underline-offset-4 decoration-white/40 hover:decoration-white">
              {t("{rating}/5 sur Google ({count} avis)", {
                rating: ratingLabel(locale),
                count: getTotalReviews(),
              })}
            </a>
            <a href="#comment-ca-marche" className="inline-flex min-h-11 items-center underline underline-offset-4 decoration-white/40 hover:decoration-white">
              {t("Comment ça marche")}
            </a>
          </div>
        </div>
      </section>

      <div className="bg-bg-primary py-10 md:py-14 px-5">
        <HeroGuarantees />
      </div>
    </>
  );
}
