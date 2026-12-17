import Link from "next/link";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { ShoppingBag, CheckCircle2, Euro, TrendingUp, Package, Clock, CreditCard, Heart, Printer } from "lucide-react";
import { KpiCard } from "@/components/admin/KpiCard";
import OrdersTable from "@/components/admin/OrdersTable";
import EmailFailuresPanel from "@/components/admin/EmailFailuresPanel";
import ReferralBroadcastButton from "@/components/admin/ReferralBroadcastButton";
import WhatsAppBroadcastButton from "@/components/admin/WhatsAppBroadcastButton";
import CleanupStalePendingButton from "@/components/admin/CleanupStalePendingButton";
import AffiliatesPanel, { type AffiliateSummary } from "@/components/admin/AffiliatesPanel";
import ReferralLookup from "@/components/admin/ReferralLookup";
import AnalyticsSection from "@/components/admin/AnalyticsSection";
import { fetchAnalyticsSummary, EMPTY_ANALYTICS } from "@/lib/analytics-queries";
import { STATS, CURRENT_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import type { Order, Inventory } from "@/types";
import { requireAdmin } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

// Première édition gérée par cette base (les commandes 2025 venaient de Shopify).
const FIRST_SEASON = 2026;

type OrderRow = Order;

type AffiliateRow = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string | null;
  commission_eur: number;
  approved: boolean;
  payout_note: string | null;
};
type ConversionRow = {
  affiliate_id: string;
  commission_eur: number;
  status: "pending" | "paid";
};

async function fetchData(season: number): Promise<{
  orders: OrderRow[];
  inventory: Inventory | null;
  affiliates: AffiliateSummary[];
}> {
  const supabase = createServiceRoleClient();
  const [ordersRes, inventoryRes, affiliatesRes, conversionsRes] =
    await Promise.all([
      // Une édition à la fois : sans ce filtre, CA, conversion et export CSV
      // additionnaient toutes les saisons.
      supabase
        .from("orders")
        .select("*")
        .eq("season", season)
        .order("created_at", { ascending: false }),
      supabase.from("inventory").select("*").eq("year", season).maybeSingle(),
      supabase
        .from("affiliates")
        .select("id, code, name, email, phone, commission_eur, approved, payout_note"),
      supabase
        .from("affiliate_conversions")
        .select("affiliate_id, commission_eur, status"),
    ]);

  const affRows = (affiliatesRes.data as AffiliateRow[]) ?? [];
  const convRows = (conversionsRes.data as ConversionRow[]) ?? [];
  const affiliates: AffiliateSummary[] = affRows
    .map((a) => {
      const mine = convRows.filter((c) => c.affiliate_id === a.id);
      const pending = mine.filter((c) => c.status === "pending");
      const paid = mine.filter((c) => c.status === "paid");
      return {
        id: a.id,
        code: a.code,
        name: a.name,
        email: a.email,
        phone: a.phone,
        commissionEur: a.commission_eur,
        approved: a.approved,
        payoutNote: a.payout_note,
        pendingCount: pending.length,
        pendingTotal: pending.reduce((s, c) => s + (c.commission_eur ?? 0), 0),
        paidCount: paid.length,
        paidTotal: paid.reduce((s, c) => s + (c.commission_eur ?? 0), 0),
      };
    })
    .sort((a, b) => b.pendingTotal - a.pendingTotal);

  return {
    orders: (ordersRes.data as OrderRow[]) ?? [],
    inventory: (inventoryRes.data as Inventory) ?? null,
    affiliates,
  };
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ saison?: string }>;
}) {
  await requireAdmin("/admin");

  // ?saison=2026 pour consulter une édition passée ; par défaut l'édition en cours.
  const requested = Number((await searchParams)?.saison);
  const season =
    Number.isInteger(requested) && requested >= FIRST_SEASON && requested <= CURRENT_YEAR
      ? requested
      : CURRENT_YEAR;
  const seasons = Array.from(
    { length: CURRENT_YEAR - FIRST_SEASON + 1 },
    (_, i) => CURRENT_YEAR - i
  );

  const [{ orders, inventory, affiliates }, analytics] = await Promise.all([
    fetchData(season),
    fetchAnalyticsSummary().catch(() => EMPTY_ANALYTICS),
  ]);

  const paid = orders.filter((o) => o.payment_status === "paid");
  const pending = orders.filter((o) => o.payment_status === "pending");
  const failed = orders.filter((o) => o.payment_status === "failed");

  // `orders.amount` est le prix UNITAIRE tarif (140€). Le total facial d'une
  // commande = amount × quantity (migration 0018). On retire `discount_amount`
  // pour avoir le CA réellement encaissé via Stripe (après codes promo et
  // parrainage). Pas de division par 100 — la conversion cents↔euros se
  // fait côté Stripe.
  const revenueEuros = paid.reduce(
    (sum, o) =>
      sum + (o.amount * (o.quantity ?? 1) - (o.discount_amount ?? 0)),
    0
  );
  const aov = paid.length > 0 ? revenueEuros / paid.length : 0;
  const conversion = orders.length > 0 ? (paid.length / orders.length) * 100 : 0;

  const byMethod = {
    stripe: orders.filter((o) => o.payment_method === "stripe").length,
    paypal: orders.filter((o) => o.payment_method === "paypal").length,
    virement: orders.filter((o) => o.payment_method === "virement").length,
  };
  const byIntention = {
    pour_moi: orders.filter((o) => o.intention === "pour_moi").length,
    famille: orders.filter((o) => o.intention === "famille").length,
    sadaqa: orders.filter((o) => o.intention === "sadaqa").length,
  };

  const remaining = inventory
    ? inventory.total_slots - inventory.reserved_slots
    : STATS.sacrificesCompleted > 0
    ? null
    : null;
  const totalSlots = inventory?.total_slots ?? 200;
  const reservedSlots = inventory?.reserved_slots ?? 0;
  const remainingDisplay = remaining ?? totalSlots - reservedSlots;

  const fmtEuros = (n: number) =>
    n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-black uppercase text-text-primary">
          Tableau de bord <span className="text-gold">Qurbaniya</span>
        </h1>
        <p className="text-text-muted text-sm mt-1">
          Vue d&apos;ensemble des ventes · Aïd al-Adha {season}
        </p>
        {seasons.length > 1 && (
          <div className="flex items-center gap-2 mt-3 text-xs">
            <span className="text-text-muted-light">Édition :</span>
            {seasons.map((s) => (
              <Link
                key={s}
                href={s === CURRENT_YEAR ? "/admin" : `/admin?saison=${s}`}
                className={
                  s === season
                    ? "px-2.5 py-1 rounded-full bg-gold text-white font-bold"
                    : "px-2.5 py-1 rounded-full border border-gray-200 text-text-muted hover:text-text-primary"
                }
              >
                {s}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* KPIs principaux */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <KpiCard
          label="Commandes payées"
          value={paid.length}
          hint={`${orders.length} commandes totales`}
          icon={CheckCircle2}
          tone="emerald"
        />
        <KpiCard
          label="Chiffre d'affaires"
          value={fmtEuros(revenueEuros)}
          hint={`Panier moyen : ${fmtEuros(aov)}`}
          icon={Euro}
          tone="gold"
        />
        <KpiCard
          label="Stock restant"
          value={`${remainingDisplay} / ${totalSlots}`}
          hint={`${reservedSlots} réservés`}
          icon={Package}
          tone={remainingDisplay < 20 ? "urgency" : "neutral"}
        />
        <KpiCard
          label="Taux de conversion"
          value={`${conversion.toFixed(1)}%`}
          hint={`${pending.length} en attente · ${failed.length} échecs`}
          icon={TrendingUp}
          tone="neutral"
        />
      </div>

      {/* KPIs secondaires : répartitions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <KpiCard
          label="CB (Stripe)"
          value={byMethod.stripe}
          hint={`${orders.length > 0 ? ((byMethod.stripe / orders.length) * 100).toFixed(0) : 0}% des commandes`}
          icon={CreditCard}
          tone="neutral"
        />
        <KpiCard
          label="Virement"
          value={byMethod.virement}
          hint={`${orders.length > 0 ? ((byMethod.virement / orders.length) * 100).toFixed(0) : 0}% des commandes`}
          icon={CreditCard}
          tone="neutral"
        />
        <KpiCard
          label="En attente"
          value={pending.length}
          hint={`${fmtEuros((pending.length * PRICE_AMOUNT))} potentiel`}
          icon={Clock}
          tone={pending.length > 0 ? "urgency" : "neutral"}
        />
        <KpiCard
          label="Pour la famille"
          value={byIntention.famille + byIntention.sadaqa}
          hint={`${byIntention.pour_moi} pour soi · ${byIntention.sadaqa} sadaqa`}
          icon={Heart}
          tone="neutral"
        />
      </div>

      <EmailFailuresPanel orders={orders} />

      <ReferralBroadcastButton
        remaining={
          paid.filter(
            (o) => o.referral_code && !o.referral_broadcast_sent_at
          ).length
        }
      />

      <WhatsAppBroadcastButton
        remaining={
          paid.filter(
            (o) =>
              o.referral_code &&
              o.telephone &&
              !o.whatsapp_broadcast_sent_at
          ).length
        }
      />

      <CleanupStalePendingButton pendingCount={pending.length} />

      <AffiliatesPanel affiliates={affiliates} />

      <ReferralLookup />

      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
          <ShoppingBag size={18} className="text-gold" />
          Toutes les commandes
        </h2>
        <a
          href="/api/admin/labels"
          className="inline-flex items-center gap-2 rounded-lg bg-primary text-white text-sm font-semibold px-3 py-2 hover:bg-primary/90 transition-colors"
        >
          <Printer size={16} />
          Télécharger les étiquettes PDF ({paid.reduce((s, o) => s + (o.quantity ?? 1), 0)})
        </a>
      </div>

      <OrdersTable orders={orders} />

      <AnalyticsSection data={analytics} />
    </div>
  );
}
