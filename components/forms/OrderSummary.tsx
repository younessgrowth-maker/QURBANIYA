"use client";

import { Check, CreditCard, Shield } from "lucide-react";
import { useLocale, useT } from "@/components/providers/LocaleProvider";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { minusSign } from "@/lib/money";

const inclusions = [
  "Une vidéo par sacrifice",
  "Sacrifice nominatif",
  "Conforme à la Sunnah",
] as const;

export default function OrderSummary({ quantity, discount }: { quantity: number; discount: number }) {
  const t = useT();
  const locale = useLocale();
  const euros = (price: number) => t("{price}€", { price });
  return (
    <div className="bg-white border border-gray-100/80 rounded-card p-6 md:p-8 shadow-soft sticky top-[88px]">
      <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-6">
        {t("Votre commande")}
      </h3>

      <div className="border-t border-gray-200 py-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-text-primary font-medium text-[15px]">
              {quantity > 1 ? t("{n} moutons", { n: quantity }) : t("Mouton")}
            </p>
            <p className="text-text-muted-light text-xs">{t("Aïd el-Kébir {date}", { date: AID_YEAR })}</p>
          </div>
          <span className="text-text-primary font-semibold">{euros(quantity * PRICE_AMOUNT)}</span>
        </div>
        {quantity > 1 && (
          <p className="text-text-muted-light text-xs mt-1">{quantity} × {euros(PRICE_AMOUNT)}</p>
        )}
        {discount > 0 && (
          <>
            <div className="flex items-center justify-between mt-3 text-sm text-emerald">
              <span>{t("Avoir")}</span>
              <span>{minusSign(locale)}{euros(discount)}</span>
            </div>
            <div className="flex items-center justify-between mt-3 font-bold text-text-primary">
              <span>{t("Total")}</span>
              <span>{euros(quantity * PRICE_AMOUNT - discount)}</span>
            </div>
          </>
        )}
      </div>

      {/* Inclusions */}
      <div className="border-t border-gray-200 pt-5 space-y-3">
        {inclusions.map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <Check size={14} className="text-emerald flex-shrink-0" strokeWidth={3} />
            <span className="text-text-muted text-sm">{t(item)}</span>
          </div>
        ))}
      </div>

      {/* Payment icons */}
      <div className="mt-6 pt-5 border-t border-gray-200">
        <div className="flex items-center justify-center gap-3 text-text-muted-light/50">
          <Shield size={14} className="text-emerald/50" />
          <CreditCard size={16} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Visa</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Mastercard</span>
          <span className="text-text-muted-light/30">|</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Stripe</span>
        </div>
      </div>
    </div>
  );
}
