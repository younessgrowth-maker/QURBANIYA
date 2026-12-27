import type { OrderFormValues } from "@/lib/validations";

// Brouillon de la commande, gardé dans l'onglet (sessionStorage) entre l'envoi
// du formulaire et le paiement : un client qui revient de Stripe sans payer
// retrouve sa saisie. Effacé sur la page de confirmation.
const KEY = "qurb_order_draft";

export function saveOrderDraft(values: OrderFormValues) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(values));
  } catch {
    // Stockage indisponible : le client ressaisira, rien d'autre ne change.
  }
}

export function readOrderDraft(): OrderFormValues | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as OrderFormValues) : null;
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
