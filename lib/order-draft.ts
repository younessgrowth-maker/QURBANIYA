import type { DefaultValues } from "react-hook-form";
import type { OrderFormValues } from "@/lib/validations";

// Brouillon de la commande, gardé dans l'onglet (sessionStorage) au fil de
// la saisie : un client qui recharge la page ou revient de Stripe sans payer
// retrouve sa saisie. Effacé sur la page de confirmation.
const KEY = "qurb_order_draft";

export function saveOrderDraft(values: DefaultValues<OrderFormValues>) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(values));
  } catch {
    // Stockage indisponible : le client ressaisira, rien d'autre ne change.
  }
}

export function readOrderDraft(): DefaultValues<OrderFormValues> | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DefaultValues<OrderFormValues>) : null;
  } catch {
    return null;
  }
}

export function clearOrderDraft() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // idem
  }
}
