import Stripe from "stripe";
import { PRICE_AMOUNT } from "@/lib/constants";

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-02-25.clover",
      typescript: true,
    });
  }
  return _stripe;
}

// Prix unitaire facturé, en centimes. Dérivé de PRICE_AMOUNT pour que le prix
// affiché, le prix enregistré en base et le prix facturé ne puissent pas diverger.
export const PRICE_MOUTON = PRICE_AMOUNT * 100;
