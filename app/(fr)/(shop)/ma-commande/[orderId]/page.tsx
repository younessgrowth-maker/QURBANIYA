import type { Metadata } from "next";
import OrderTracking from "@/components/orders/OrderTracking";
import { AID_YEAR } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Suivi de mon sacrifice",
  description:
    `Suivez l'avancement de votre sacrifice pour l'Aïd al-Adha ${AID_YEAR} : paiement, sourcing de l'animal, sacrifice, vidéo nominative.`,
  robots: { index: false, follow: false }, // page privée par commande
};

export default async function OrderTrackingPage({ params }: { params: Promise<{ orderId: string }> }) {
  return <OrderTracking orderId={(await params).orderId} />;
}
