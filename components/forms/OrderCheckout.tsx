"use client";

import { useState } from "react";
import OrderForm from "@/components/forms/OrderForm";
import OrderSummary from "@/components/forms/OrderSummary";

/** Formulaire et récapitulatif côte à côte : le second suit la quantité choisie. */
export default function OrderCheckout() {
  const [cart, setCart] = useState({ quantity: 1, discount: 0 });
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
      <div className="bg-white border border-gray-100/80 rounded-card p-6 md:p-8 shadow-soft">
        <OrderForm onCartChange={setCart} />
      </div>
      <OrderSummary {...cart} />
    </div>
  );
}
