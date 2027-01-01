import type { Metadata } from "next";
import OrderTracking from "@/components/orders/OrderTracking";
import { AID_YEAR } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "متابعة أضحيتي",
  description: `تابع أضحيتك لعيد الأضحى ${AID_YEAR}: الدفع والذبح والفيديو باسمك.`,
  robots: { index: false, follow: false }, // page privée par commande
};

export default async function MyOrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  return <OrderTracking orderId={(await params).orderId} locale="ar" />;
}
