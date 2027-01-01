"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Package, Video, LogOut } from "lucide-react";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import { cn, orderRef } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { Order, PaymentStatus } from "@/types";
import { CURRENT_YEAR } from "@/lib/constants";
import { buildOrderSteps } from "@/lib/order-status";
import { expandOrderToSacrifices } from "@/lib/sacrifices";

const STATUS_MAP: Record<PaymentStatus, { label: string; className: string }> = {
  pending: { label: "En attente de paiement", className: "text-gold-dark bg-gold/10 border-gold/30" },
  paid: { label: "Payée", className: "text-emerald bg-emerald/10 border-emerald/30" },
  failed: { label: "Paiement non abouti", className: "text-text-muted bg-bg-tertiary border-gray-200" },
  refunded: { label: "Remboursée", className: "text-text-muted bg-bg-tertiary border-gray-200" },
};

/* ── Order Card ── */
function OrderCard({ order }: { order: Order }) {
  const status = STATUS_MAP[order.payment_status];
  const names = expandOrderToSacrifices(order).map((s) => s.niyyah);
  // `amount` est le prix unitaire : total payé = prix × quantité − avoir.
  const total = order.amount * (order.quantity ?? 1) - (order.discount_amount ?? 0);
  const steps = buildOrderSteps(order, new Date());
  const current = steps.find((s) => s.status === "current") ?? steps[steps.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded-xl p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h2 className="text-text-primary font-bold">Aïd al-Adha {order.season ?? CURRENT_YEAR}</h2>
          <p className="text-text-muted text-sm mt-0.5">
            Commande {orderRef(order.id, order.season)}
          </p>
        </div>
        <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", status.className)}>
          {status.label}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm mb-4">
        <div>
          <dt className="text-text-muted">{names.length > 1 ? "Noms" : "Nom"}</dt>
          {names.map((name, i) => (
            <dd key={i} className="text-text-primary font-medium break-words">{name}</dd>
          ))}
        </div>
        <div>
          <dt className="text-text-muted">
            {names.length > 1 ? `Montant, ${names.length} moutons` : "Montant"}
          </dt>
          <dd className="text-text-primary font-bold">{total.toFixed(2).replace(".", ",")} €</dd>
        </div>
      </dl>

      <div className="rounded-lg bg-bg-secondary p-4">
        <p className="text-sm font-bold text-text-primary">{current.label}</p>
        <p className="text-sm text-text-muted mt-1 leading-relaxed">{current.description}</p>
      </div>

      <div className="flex flex-wrap gap-x-6 mt-4">
        <Link
          href={`/ma-commande/${order.id}`}
          className="inline-flex items-center gap-1.5 min-h-11 text-primary text-sm font-semibold underline underline-offset-4"
        >
          <Package size={14} />
          Suivre cette commande
        </Link>
        {order.payment_status === "paid" && order.video_sent && (
          <Link
            href="/ma-video"
            className="inline-flex items-center gap-1.5 min-h-11 text-primary text-sm font-semibold underline underline-offset-4"
          >
            <Video size={14} />
            Voir ma vidéo
          </Link>
        )}
      </div>
    </motion.div>
  );
}

/* ── Main page ── */
export default function MesCommandesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();
      if (user?.user_metadata?.prenom) {
        setUserName(user.user_metadata.prenom);
      } else if (user?.email) {
        setUserName(user.email.split("@")[0]);
      }

      // Les commandes sont rattachées par email vérifié côté serveur
      // (route /api/account/orders). On n'interroge plus la table via le
      // client RLS : `user_id` n'est jamais renseigné → la requête RLS
      // renvoyait toujours 0 ligne.
      try {
        const res = await fetch("/api/account/orders", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.orders)) setOrders(json.orders as Order[]);
        }
      } catch {
        // silencieux : on retombe sur l'état vide (déjà géré par l'UI)
      }
      setLoading(false);
    }

    fetchData();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase">
                BIENVENUE{userName ? ", " : ""}
                <span className="text-gold">{userName.toUpperCase()}</span>
              </h1>
              <p className="text-text-muted text-sm mt-1">Votre espace personnel Qurbaniya</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-text-muted-light text-sm hover:text-urgency transition-colors"
            >
              <LogOut size={14} />
              Déconnexion
            </button>
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            /* Empty state */
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-bg-tertiary border border-gray-200 flex items-center justify-center mx-auto mb-6">
                <Package size={32} className="text-text-muted-light" />
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-2">Aucune commande</h2>
              <p className="text-text-muted mb-8 max-w-sm mx-auto">
                Vous n&apos;avez pas encore passé commande. Réservez votre sacrifice maintenant.
              </p>
              <Link href="/commander">
                <Button size="lg" variant="primary">
                  COMMANDER MON SACRIFICE
                </Button>
              </Link>
            </motion.div>
          ) : (
            /* Order list */
            <div className="space-y-5">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
