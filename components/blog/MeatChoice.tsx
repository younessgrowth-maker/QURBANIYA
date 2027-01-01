"use client";

import Link from "next/link";
import { BookingLink } from "@/components/blog/BookingCta";
import { PRICE_AMOUNT } from "@/lib/constants";
import { track } from "@/lib/track";

const BUTTON =
  "mt-auto flex items-center justify-center gap-1.5 rounded-xl px-2 py-3 text-center text-sm font-bold font-inter transition-colors";

/**
 * Aiguillage des guides français : mouton en France pour qui veut la viande,
 * sacrifice délégué pour qui la donne. `source` : page d'où vient le clic.
 */
export default function MeatChoice({ source }: { source: string }) {
  const card = "flex flex-col rounded-xl border border-gray-100 bg-white p-5";
  const click = (choice: "france" | "qurbaniya") => () =>
    track("cta_click", { source: "choix_viande", page: source, choice });
  return (
    <section className="my-10 rounded-2xl border border-gold/10 bg-bg-secondary p-5 md:p-7">
      <h2 className="mb-4 text-xl font-bold text-text-primary md:text-2xl">
        Souhaitez-vous récupérer la viande&nbsp;?
      </h2>
      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        <div className={card}>
          <p className="font-bold text-text-primary">Oui, chez moi</p>
          <p className="mb-4 mt-1 text-sm leading-relaxed text-text-muted">
            Achetez votre mouton en France&nbsp;: ferme, abattoir ou boucherie.
          </p>
          <Link
            href="/blog/reserver-mouton-aid#france"
            onClick={click("france")}
            className={`${BUTTON} border border-primary text-primary hover:bg-primary/5`}
          >
            Trouver un mouton en France
          </Link>
        </div>
        <div className={card}>
          <p className="font-bold text-text-primary">Non, je la donne</p>
          <p className="mb-4 mt-1 text-sm leading-relaxed text-text-muted">
            Nous sacrifions un mouton en votre nom à Madagascar. Les familles sur place
            reçoivent la viande, vous recevez la vidéo. {PRICE_AMOUNT}&nbsp;€ tout compris.
          </p>
          <BookingLink
            onClick={click("qurbaniya")}
            className={`${BUTTON} bg-gold text-white hover:bg-gold-light`}
          />
        </div>
      </div>
    </section>
  );
}
