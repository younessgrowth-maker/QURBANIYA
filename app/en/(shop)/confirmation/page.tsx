import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order confirmation",
  robots: { index: false, follow: false }, // page privée par commande
};

export { default } from "@/components/orders/Confirmation";
