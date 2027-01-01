import { AID_DATE, CURRENT_YEAR } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { aidLabel } from "@/lib/locale-dates";
import { getT } from "@/lib/messages";
import type { Order } from "@/types";

// ─── Étapes de suivi d'une commande (partagé) ──────────────────────────────
// Utilisé par la page /ma-commande/[orderId] ET la recherche vidéo /ma-video
// (affiche le suivi quand la vidéo n'est pas encore prête).
//
// OrderStep est sérialisable (pas de référence de composant) : l'icône est
// résolue par `id` côté composant <OrderTimeline>, ce qui permet de renvoyer
// les étapes en JSON depuis une route API.

export type OrderStepId = "received" | "paid" | "sacrifice" | "video" | "refunded";
export type OrderStepStatus = "done" | "current" | "pending";

export interface OrderStep {
  id: OrderStepId;
  label: string;
  description: string;
  status: OrderStepStatus;
  doneAt?: string | null;
}

export function buildOrderSteps(order: Order, now: Date, locale: Locale = "fr"): OrderStep[] {
  const t = getT(locale);
  // AID_DATE est la date de l'édition EN COURS. Une commande d'une édition
  // précédente a forcément déjà eu son sacrifice : sans ce test, après le
  // passage des constantes à l'année suivante, son suivi serait revenu à
  // « sacrifice prévu le … » avec la date de la nouvelle édition.
  const isPastSeason = (order.season ?? CURRENT_YEAR) < CURRENT_YEAR;
  const aidPassed = isPastSeason || now.getTime() >= AID_DATE.getTime();
  const isPaid = order.payment_status === "paid";
  const videoSent = order.video_sent === true;
  // Robuste multi-mouton : vidéo "prête" si au moins un path uploadé
  // (video_paths) ou l'ancien video_url (commandes pre-0020).
  const videoReady =
    (Array.isArray(order.video_paths) && order.video_paths.length > 0) ||
    !!order.video_url;

  const received: OrderStep = {
    id: "received",
    label: t("Commande reçue"),
    description: t("Votre commande a bien été enregistrée."),
    status: "done",
    doneAt: order.created_at,
  };

  // Commande remboursée : plus de paiement attendu ni de sacrifice prévu.
  if (order.payment_status === "refunded") {
    return [
      received,
      {
        id: "refunded",
        label: t("Commande remboursée"),
        description:
          t("Votre commande a été annulée et intégralement remboursée sur votre moyen de paiement."),
        status: "done",
        doneAt: order.refunded_at,
      },
    ];
  }

  const steps: OrderStep[] = [
    received,
    {
      id: "paid",
      label: t("Paiement confirmé"),
      description: isPaid
        ? t("Votre paiement a été validé par notre prestataire bancaire.")
        : t("En attente de la confirmation de votre paiement."),
      status: isPaid ? "done" : "current",
      // Envoyée juste après le paiement. `updated_at` changerait à chaque
      // modification ultérieure de la commande (vidéo, téléphone…).
      doneAt: isPaid ? order.confirmation_email_sent_at : null,
    },
    {
      id: "sacrifice",
      label: t("Sacrifice effectué"),
      description: aidPassed
        ? t("Votre sacrifice a été effectué en votre nom par le cheikh, conformément à la Sounnah.")
        : t("Sacrifice prévu le {date}, jour de l'Aïd al-Adha.", { date: aidLabel(locale, "long") }),
      status: aidPassed ? "done" : "pending",
      doneAt: aidPassed && !isPastSeason ? AID_DATE.toISOString() : null,
    },
    {
      id: "video",
      label: t("Vidéo nominative"),
      description: videoSent
        ? t("Votre vidéo vous a été envoyée par email. Vous pouvez aussi la retrouver sur la page « Ma vidéo », avec votre email et votre référence de commande.")
        : videoReady
          ? t("La vidéo est prête, mise à disposition imminente.")
          : t("Disponible une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone et les imprévus sur place."),
      status: videoSent ? "done" : videoReady ? "current" : "pending",
      doneAt: videoSent ? order.video_sent_at : null,
    },
  ];

  // Marquer la première étape "pending" comme "current" si aucune n'est current.
  const hasCurrent = steps.some((s) => s.status === "current");
  if (!hasCurrent) {
    const firstPending = steps.findIndex((s) => s.status === "pending");
    if (firstPending !== -1) steps[firstPending].status = "current";
  }

  return steps;
}
