import { alertAdmins } from "@/lib/alerts";
import { sendGiftAnnouncement, shouldNotifyRecipient } from "@/lib/resend";
import { orderRef } from "@/lib/utils";
import type { Order } from "@/types";

/**
 * Annonce le cadeau au bénéficiaire, si l'acheteur l'a demandé. À appeler après
 * la confirmation de l'acheteur. Ne lève jamais : la commande est confirmée,
 * un email en échec est signalé aux admins.
 */
export async function notifyGiftRecipient(order: Order): Promise<void> {
  if (!shouldNotifyRecipient(order)) return;
  try {
    await sendGiftAnnouncement(order);
  } catch (e) {
    const reason = e instanceof Error ? e.message.slice(0, 200) : "erreur inconnue";
    console.error("Gift recipient email failed:", order.id, reason);
    await alertAdmins({
      key: `gift-announcement:${order.id}`,
      title: "Bénéficiaire d'un cadeau non prévenu",
      detail: `La commande ${orderRef(order.id, order.season)} est payée et l'acheteur a sa confirmation, mais l'email d'annonce n'est pas parti chez le bénéficiaire (${order.recipient_email}). Erreur : ${reason}`,
      action:
        "Vérifiez l'adresse du bénéficiaire avec l'acheteur : c'est aussi là que partira la vidéo.",
    });
  }
}
