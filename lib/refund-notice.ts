import { alertAdmins } from "@/lib/alerts";
import { sendRefundConfirmation } from "@/lib/resend";
import { orderRef } from "@/lib/utils";
import type { Order } from "@/types";

/**
 * Prévient le client que sa commande est remboursée. À appeler UNIQUEMENT par
 * le code qui vient de passer la commande de `paid` à `refunded` (admin ou
 * webhook) : c'est ce qui garantit un seul email. Ne lève jamais : l'argent est
 * déjà rendu, un email en échec est signalé aux admins.
 */
export async function notifyRefund(order: Order): Promise<void> {
  try {
    await sendRefundConfirmation(order);
  } catch (e) {
    const reason = e instanceof Error ? e.message.slice(0, 200) : "erreur inconnue";
    console.error("Refund email failed:", order.id, reason);
    await alertAdmins({
      key: `refund-email:${order.id}`,
      title: "Client remboursé, mais pas prévenu",
      detail: `La commande ${orderRef(order.id, order.season)} est bien remboursée, mais l'email n'est pas parti chez ${order.email}. Erreur : ${reason}`,
      action: "Prévenez le client par WhatsApp ou par email. Ne le remboursez pas une seconde fois.",
    });
  }
}
