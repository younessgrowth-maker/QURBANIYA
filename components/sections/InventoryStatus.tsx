import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { getInventory } from "@/lib/supabase/queries";
import { CURRENT_YEAR, AID_YEAR } from "@/lib/constants";
import { localeHref, type Locale } from "@/lib/i18n";
import { orderCutoffLabel } from "@/lib/locale-dates";
import { getT } from "@/lib/messages";
import { getStockStatus } from "@/lib/stock";
import { cn } from "@/lib/utils";

interface InventoryStatusProps {
  variant?: "banner" | "compact";
  showCta?: boolean;
  className?: string;
  locale?: Locale;
}

// Bandeau temps réel "X places restantes sur Y" basé sur la table inventory
// Supabase. Server component → la valeur est lue à chaque régénération de la
// page (revalidate = 60 sur la home).
//
// Comportement:
// - inventaire indisponible (Supabase down ou pas configuré) → null
// - is_open = false → null (les commandes sont fermées)
// - remaining <= 0 → bandeau "Complet → liste d'attente" pointant /commander
// - moins de la moitié du stock réservée → null (rien à signaler)
// - au-delà → bandeau dont le message dépend de la part réellement réservée
export default async function InventoryStatus({
  variant = "banner",
  showCta = true,
  className,
  locale = "fr",
}: InventoryStatusProps) {
  const t = getT(locale);
  const inv = await getInventory(CURRENT_YEAR);
  if (!inv || !inv.isOpen) return null;

  // Sold-out : on garde un bandeau visible mais on bascule sur "Complet,
  // liste d'attente" plutôt que "Plus que 0 place" qui sonnait cassé.
  // Le CTA renvoie vers /commander où SoldOutPanel prend le relais.
  if (inv.remaining <= 0) {
    if (variant === "compact") {
      return (
        <div
          className={cn(
            "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold font-inter bg-urgency/10 border-urgency/30 text-urgency",
            className
          )}
          aria-live="polite"
        >
          <Package size={12} />
          {t("Complet — liste d'attente")}
        </div>
      );
    }
    return (
      <div
        className={cn(
          "max-w-3xl mx-auto rounded-xl border-2 px-5 py-4 flex items-center justify-between gap-4 flex-wrap bg-urgency/10 border-urgency/30 text-urgency",
          className
        )}
        aria-live="polite"
      >
        <div className="flex items-center gap-3">
          <Package size={20} className="flex-shrink-0" />
          <div>
            <p className="font-bold text-sm md:text-base">
              {t("Réservations complètes pour l'Aïd al-Adha {year}", { year: AID_YEAR })}
            </p>
            <p className="text-xs opacity-80 font-inter mt-0.5">
              {t("Inscrivez-vous sur la liste d'attente — une place peut se libérer")}
            </p>
          </div>
        </div>
        {showCta && (
          <Link
            href={localeHref("/commander", locale)}
            className="inline-flex items-center gap-1.5 text-white font-bold uppercase text-xs md:text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 bg-urgency"
          >
            {t("Liste d'attente")} <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
        )}
      </div>
    );
  }

  // Bandeau affiché seulement quand le stock réel le justifie (cf. lib/stock),
  // sans chiffre exact : rien tant que moins de la moitié est réservée.
  const stock = getStockStatus(inv.remaining, inv.total);
  if (!stock.label || stock.level === "open") return null;

  const isCritical = stock.level === "critical";
  const tone = isCritical
    ? "bg-urgency/10 border-urgency/30 text-urgency"
    : "bg-gold/10 border-gold/30 text-gold";
  const ctaBg = isCritical ? "bg-urgency" : "bg-gold";

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold font-inter",
          tone,
          className
        )}
        aria-live="polite"
      >
        <Package size={12} />
        {t(stock.label)}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "max-w-3xl mx-auto rounded-xl border-2 px-5 py-4 flex items-center justify-between gap-4 flex-wrap",
        tone,
        className
      )}
      aria-live="polite"
    >
      <div className="flex items-center gap-3">
        <Package
          size={20}
          className={cn("flex-shrink-0", isCritical && "animate-pulse")}
        />
        <div>
          <p className="font-bold text-sm md:text-base">
            {t(stock.label)}
          </p>
          <p className="text-xs opacity-80 font-inter mt-0.5">
            {t("Clôture des commandes : {date}", { date: orderCutoffLabel(locale) })}
          </p>
        </div>
      </div>
      {showCta && (
        <Link
          href={localeHref("/commander", locale)}
          className={cn(
            "inline-flex items-center gap-1.5 text-white font-bold uppercase text-xs md:text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0",
            ctaBg
          )}
        >
          {t("Réserver")} <ArrowRight size={14} className="rtl:rotate-180" />
        </Link>
      )}
    </div>
  );
}
