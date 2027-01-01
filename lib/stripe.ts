import Stripe from "stripe";
import { PRICE_AMOUNT } from "@/lib/constants";

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-02-25.clover",
      typescript: true,
      // Session cloud de test uniquement (scripts/cloud-test.sh) : le client HTTP
      // par défaut de Stripe ignore le proxy, celui fondé sur fetch le respecte.
      ...(process.env.NODE_USE_ENV_PROXY === "1"
        ? { httpClient: Stripe.createFetchHttpClient() }
        : {}),
    });
  }
  return _stripe;
}

// Prix unitaire facturé, en centimes. Dérivé de PRICE_AMOUNT pour que le prix
// affiché, le prix enregistré en base et le prix facturé ne puissent pas diverger.
export const PRICE_MOUTON = PRICE_AMOUNT * 100;
