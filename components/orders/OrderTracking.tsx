import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { localePath, ordinal, type Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { whatsappUrl, AID_YEAR } from "@/lib/constants";
import { euroLabel } from "@/lib/money";
import { orderRef } from "@/lib/utils";
import { buildOrderSteps } from "@/lib/order-status";
import { expandOrderToSacrifices } from "@/lib/sacrifices";
import OrderTimeline from "@/components/orders/OrderTimeline";
import type { Intention, Order, PaymentStatus } from "@/types";

const INTENTION_LABELS = {
  pour_moi: "Pour vous-même",
  famille: "Pour votre famille",
  sadaqa: "En sadaqa",
} as const satisfies Record<Intention, string>;

const STATUS_LABELS = {
  pending: "En attente",
  paid: "Payée",
  failed: "Non aboutie",
  refunded: "Remboursée",
} as const satisfies Record<PaymentStatus, string>;

/** Suivi d'une commande. La page qui l'affiche doit être `force-dynamic`. */
export default async function OrderTracking({
  orderId,
  locale = "fr",
}: {
  orderId: string;
  locale?: Locale;
}) {
  const t = getT(locale);
  const href = (path: string) => localePath(path, locale);
  // Validation simple du format UUID — évite un appel Supabase si l'URL
  // est manifestement cassée (typo, tracker email malformé).
  const UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!UUID_RE.test(orderId)) {
    console.warn("[ma-commande] invalid UUID format:", orderId);
    notFound();
  }

  const supabase = createServiceRoleClient();
  // select("*") plutôt que liste explicite pour résister à d'éventuelles
  // colonnes manquantes en prod (migration non appliquée). Le service role
  // bypass la RLS de toute façon.
  const { data: order, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .maybeSingle();

  if (error) {
    console.error(
      "[ma-commande] Supabase query error for orderId",
      orderId,
      "code:",
      error.code,
      "message:",
      error.message
    );
    notFound();
  }
  if (!order) {
    console.warn("[ma-commande] no order found for orderId", orderId);
    notFound();
  }

  const typed = order as Order;

  const now = new Date();
  const steps = buildOrderSteps(typed, now, locale);

  // Un élément par mouton, chacun avec son nom et son intention.
  const sacrifices = expandOrderToSacrifices(typed);
  const isMulti = sacrifices.length > 1;
  // `amount` est le prix unitaire : total payé = prix × quantité − avoir.
  const total = typed.amount * (typed.quantity ?? 1) - (typed.discount_amount ?? 0);

  const ref = orderRef(typed.id, typed.season);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-10">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-2 block font-inter">
              {t("Référence {ref}", { ref })}
            </span>
            <h1 className="text-3xl md:text-4xl font-black mb-3">
              {t("Bonjour")} <span className="text-gold">{typed.prenom}</span>
            </h1>
            <p className="text-text-muted">
              {t("Voici l'avancement de votre sacrifice pour l'Aïd al-Adha {year}.", {
                year: typed.season ?? AID_YEAR,
              })}
            </p>
          </div>

          {/* Récap commande */}
          <section className="bg-white border border-gray-100/80 rounded-card p-5 md:p-6 shadow-soft mb-8">
            <div className="grid grid-cols-2 gap-4 text-sm">
              {sacrifices.map((s, i) => (
                <div key={s.sacrificeIndex} className="col-span-2 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-text-muted-light text-xs uppercase tracking-wider mb-1">
                      {isMulti ? t("{nth} sacrifice", { nth: ordinal(i + 1, locale) }) : t("Niyyah")}
                    </p>
                    <p className="font-bold text-gold font-inter">{s.niyyah}</p>
                  </div>
                  <div>
                    <p className="text-text-muted-light text-xs uppercase tracking-wider mb-1">{t("Intention")}</p>
                    <p className="font-semibold text-text-primary">{t(INTENTION_LABELS[s.intention])}</p>
                  </div>
                </div>
              ))}
              <div>
                <p className="text-text-muted-light text-xs uppercase tracking-wider mb-1">{t("Montant")}</p>
                <p className="font-bold text-text-primary">{locale === "fr" ? `${total.toFixed(2).replace(".", ",")} €` : euroLabel(total, locale)}</p>
              </div>
              <div>
                <p className="text-text-muted-light text-xs uppercase tracking-wider mb-1">{t("Statut")}</p>
                <p className="font-semibold text-text-primary">
                  {t(STATUS_LABELS[typed.payment_status])}
                </p>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <div className="mb-8">
            <OrderTimeline steps={steps} title={t("Suivi du sacrifice")} locale={locale} />
            {typed.payment_status === "paid" && typed.video_sent && (
              <Link
                href={href("/ma-video")}
                className="mt-4 flex items-center justify-center bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-4 py-3 rounded-lg transition-colors font-inter"
              >
                {t("Voir ma vidéo")}
              </Link>
            )}
          </div>

          {/* Aide */}
          <section className="text-center bg-bg-secondary rounded-card p-5 border border-gray-100/80">
            <p className="text-sm text-text-muted mb-3">
              {t("Une question sur votre commande ?")}
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href={whatsappUrl(t("Bonjour, j'ai une question concernant ma commande {ref}", { ref }))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold uppercase text-xs px-4 py-2 rounded-lg transition-colors font-inter"
              >
                <MessageCircle size={14} /> {t("Nous écrire sur WhatsApp")}
              </a>
              <Link
                href={href("/faq")}
                className="inline-flex items-center justify-center gap-2 border border-gold text-gold hover:bg-gold/5 font-bold uppercase text-xs px-4 py-2 rounded-lg transition-colors font-inter"
              >
                {t("Consulter la FAQ")}
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
