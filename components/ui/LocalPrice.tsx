"use client";

import { useEffect, useState } from "react";
import { useLocale, useUi } from "@/components/providers/LocaleProvider";
import { PRICE_AMOUNT } from "@/lib/constants";
import { localAmountLabel, type LocalRate } from "@/lib/local-currency";

// Un seul appel par visite, partagé par tous les prix de la page.
let pending: Promise<LocalRate | null> | null = null;

function loadRate(): Promise<LocalRate | null> {
  pending ??= fetch("/api/local-rate")
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { local: LocalRate | null } | null) => data?.local ?? null)
    .catch(() => null);
  return pending;
}

/**
 * « Environ £121 » à côté d'un prix en euros, pour un visiteur hors zone euro.
 * N'affiche rien en zone euro, ou si le taux est indisponible.
 */
export default function LocalPrice({
  euros = PRICE_AMOUNT,
  className,
}: {
  euros?: number;
  className?: string;
}) {
  const locale = useLocale();
  const ui = useUi();
  const [rate, setRate] = useState<LocalRate | null>(null);

  useEffect(() => {
    let active = true;
    loadRate().then((value) => {
      if (active) setRate(value);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!rate) return null;
  return <p className={className}>{ui.localPrice(localAmountLabel(euros, rate, locale))}</p>;
}
