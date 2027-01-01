import type { Metadata } from "next";
import OrderTracking from "@/components/orders/OrderTracking";
import { AID_YEAR } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Track my qurbani",
  description: `Follow your Eid al-Adha ${AID_YEAR} qurbani: payment, sacrifice, video with your name.`,
  robots: { index: false, follow: false }, // page privée par commande
};

export default async function MyOrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  return <OrderTracking orderId={(await params).orderId} locale="en" />;
}
