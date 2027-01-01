import type { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getAdminEmails } from "@/lib/admin";
import { sendAdminAlert } from "@/lib/resend";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { orderRef } from "@/lib/utils";
import { normalizePhone, sendWhatsAppText } from "@/lib/whatsapp";

// Alertes de panne envoyées aux administrateurs (ADMIN_EMAILS).
// Un seul message par problème : `key` l'identifie (table ops_alerts).

export type AdminProblem = {
  /** Identifiant stable du problème : même clé = pas de second message. */
  key: string;
  title: string;
  /** Ce qui s'est passé, avec la commande concernée. */
  detail: string;
  /** Ce que l'admin doit faire. */
  action: string;
};

// Repli si la base ne répond pas : au moins un seul message par instance.
const sentWithoutDb = new Set<string>();

/** Réserve les problèmes jamais signalés et renvoie ceux qui restent à envoyer. */
async function claimNew(problems: AdminProblem[]): Promise<AdminProblem[]> {
  try {
    const { data, error } = await createServiceRoleClient()
      .from("ops_alerts")
      .upsert(
        problems.map(({ key, title }) => ({ key, title })),
        { onConflict: "key", ignoreDuplicates: true }
      )
      .select("key");
    if (error) throw new Error(error.message);
    const claimed = new Set((data ?? []).map((r) => r.key as string));
    return problems.filter((p) => claimed.has(p.key));
  } catch (e) {
    // Base en panne : c'est justement le moment de prévenir.
    console.error("[alerts] claim failed:", e instanceof Error ? e.message : "unknown");
    const fresh = problems.filter((p) => !sentWithoutDb.has(p.key));
    fresh.forEach((p) => sentWithoutDb.add(p.key));
    return fresh;
  }
}

async function releaseClaims(problems: AdminProblem[]): Promise<void> {
  problems.forEach((p) => sentWithoutDb.delete(p.key));
  try {
    await createServiceRoleClient()
      .from("ops_alerts")
      .delete()
      .in("key", problems.map((p) => p.key));
  } catch {
    // Sans conséquence de plus : l'échec d'envoi est déjà journalisé.
  }
}

/**
 * Prévient les administrateurs. Ne lève JAMAIS : une alerte ne doit pas faire
 * échouer le paiement ou la tâche qui la déclenche. Si l'email ne part pas,
 * tente WhatsApp (ALERT_WHATSAPP_TO) ; si rien ne part, le problème redevient
 * signalable au prochain passage.
 */
export async function alertAdmins(input: AdminProblem | AdminProblem[]): Promise<number> {
  const unique = new Map(
    (Array.isArray(input) ? input : [input]).map((p) => [p.key, p])
  );
  if (unique.size === 0) return 0;

  const fresh = await claimNew([...unique.values()]);
  if (fresh.length === 0) return 0;

  try {
    await sendAdminAlert(getAdminEmails(), fresh);
    return fresh.length;
  } catch (e) {
    console.error("[alerts] email failed:", e instanceof Error ? e.message : "unknown");
  }

  try {
    const to = normalizePhone(process.env.ALERT_WHATSAPP_TO);
    if (!to) throw new Error("ALERT_WHATSAPP_TO missing");
    await sendWhatsAppText({
      to,
      // Titres seulement : aucune donnée client ne part sur WhatsApp.
      body: `⚠️ Qurbaniya : ${fresh.length} problème(s), et l'email d'alerte n'est pas parti.\n\n${fresh
        .map((p) => `• ${p.title}`)
        .join("\n")}\n\nVoir /admin et les journaux Vercel.`,
    });
    return fresh.length;
  } catch (e) {
    console.error("[alerts] whatsapp failed:", e instanceof Error ? e.message : "unknown");
  }

  await releaseClaims(fresh);
  return 0;
}

/** Client débité alors que sa commande n'est pas enregistrée comme payée. */
export function unrecordedPaymentProblem(
  session: Stripe.Checkout.Session,
  order: { payment_status: string } | null
): AdminProblem {
  const orderId = session.metadata?.order_id ?? "";
  const amount = ((session.amount_total ?? 0) / 100).toLocaleString("fr-FR");
  const email = session.customer_details?.email ?? session.customer_email ?? "email inconnu";
  return {
    key: `unrecorded-payment:${session.id}`,
    title: "Client débité, commande non enregistrée comme payée",
    detail: `${email} a payé ${amount} € (commande ${orderRef(orderId)}, session Stripe ${session.id}). ${
      order
        ? `Dans la base, la commande est « ${order.payment_status} ».`
        : "La commande est introuvable dans la base."
    }`,
    action:
      order?.payment_status === "pending"
        ? "Dans Stripe (Développeurs → Webhooks), vérifiez que le site répond, puis renvoyez l'événement checkout.session.completed de ce paiement : la commande passera en payée."
        : "Vérifiez le paiement dans Stripe, puis contactez le client pour rétablir sa commande ou le rembourser.",
  };
}

/** Commande payée dont le client n'a pas reçu l'email de confirmation. */
export function missingConfirmationProblem(
  order: { id: string; season?: number | null },
  reason?: string
): AdminProblem {
  return {
    key: `confirmation-email:${order.id}`,
    title: "Email de confirmation non envoyé",
    detail: `La commande ${orderRef(order.id, order.season)} est bien payée, mais le client n'a pas reçu sa confirmation.${
      reason ? ` Erreur : ${reason}` : ""
    }`,
    action: "Renvoyez la confirmation depuis /admin.",
  };
}

/** Places non rendues au stock après un remboursement. */
export function unreleasedSlotsProblem(
  order: { id: string; season?: number | null },
  quantity: number
): AdminProblem {
  return {
    key: `unreleased-slots:${order.id}`,
    title: "Commande remboursée, stock non mis à jour",
    detail: `La commande ${orderRef(order.id, order.season)} est remboursée, mais ${quantity} place(s) restent comptées comme vendues.`,
    action: "Corrigez les places réservées de cette édition dans la table inventory de Supabase.",
  };
}

/**
 * Plus de moutons payés que de places : deux clients ont payé les dernières
 * places en même temps. Les paiements sont valides, c'est à l'admin de trancher.
 */
export function oversoldProblem(
  order: { id: string; season?: number | null },
  inventory: { total_slots: number; reserved_slots: number }
): AdminProblem {
  const extra = inventory.reserved_slots - inventory.total_slots;
  return {
    key: `oversold:${order.id}`,
    title: "Plus de moutons vendus que prévu",
    detail: `Avec la commande ${orderRef(order.id, order.season)}, ${inventory.reserved_slots} moutons sont payés pour ${inventory.total_slots} places : ${extra} de trop.`,
    action:
      "Prévoyez ce mouton supplémentaire et augmentez le total dans la table inventory de Supabase, ou remboursez la commande depuis /admin.",
  };
}

type CronHandler = (req: NextRequest) => Promise<NextResponse>;

/**
 * Enveloppe une tâche automatique : prévient les admins si elle plante,
 * répond en erreur, ou se termine avec des envois en échec (`errors`).
 */
export function withCronAlert(name: string, handler: CronHandler): CronHandler {
  const report = (detail: string) =>
    alertAdmins({
      key: `cron:${name}:${new Date().toISOString().slice(0, 10)}`,
      title: `Tâche automatique en échec : ${name}`,
      detail,
      action:
        "Consultez les journaux Vercel de cette tâche. Elle repasse demain et réessaie ce qui n'a pas abouti.",
    });

  return async (req) => {
    let res: NextResponse;
    try {
      res = await handler(req);
    } catch (e) {
      console.error(`[cron/${name}] crashed:`, e);
      await report(`La tâche s'est arrêtée : ${e instanceof Error ? e.message : "erreur inconnue"}`);
      throw e;
    }
    if (res.status >= 500) {
      await report(`La tâche a répondu avec une erreur ${res.status}.`);
    } else if (res.ok) {
      const body = (await res.clone().json()) as { errors?: { reason: string }[] };
      if (body.errors?.length) {
        await report(
          `${body.errors.length} élément(s) en échec. Première erreur : ${body.errors[0].reason}`
        );
      }
    }
    return res;
  };
}
