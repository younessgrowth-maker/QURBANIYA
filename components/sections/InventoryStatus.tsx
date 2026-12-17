import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { getInventory } from "@/lib/supabase/queries";
import { CURRENT_YEAR, AID_YEAR } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface InventoryStatusProps {
  variant?: "banner" | "compact";
  showCta?: boolean;
  className?: string;
}

// Bandeau temps réel "X places restantes sur Y" basé sur la table inventory
// Supabase. Server component → la valeur est lue à chaque régénération de la
// page (revalidate = 60 sur la home).
//
// Comportement:
// - inventaire indisponible (Supabase down ou pas configuré) → null
// - is_open = false → null (les commandes sont fermées)
// - remaining <= 0 → bandeau "Complet → liste d'attente" pointant /commander
// - remaining > 75 places → null (pas d'urgence à afficher)
// - remaining ≤ 75 → bandeau visible, intensité visuelle selon le seuil
export default async function InventoryStatus({
  variant = "banner",
  showCta = true,
  className,
}: InventoryStatusProps) {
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
          Complet — liste d&apos;attente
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
              Réservations complètes pour l&apos;Aïd al-Adha {AID_YEAR}
            </p>
            <p className="text-xs opacity-80 font-inter mt-0.5">
              Inscrivez-vous sur la liste d&apos;attente — une place peut se libérer
            </p>
          </div>
        </div>
        {showCta && (
          <Link
            href="/commander"
            className="inline-flex items-center gap-1.5 text-white font-bold uppercase text-xs md:text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 bg-urgency"
          >
            Liste d&apos;attente <ArrowRight size={14} />
          </Link>
        )}
      </div>
    );
  }

  // Tant qu'on est en stock, on affiche le bandeau "quasi épuisé" (sans
  // chiffre exact) à partir du moment où l'Aïd approche. On utilise
  // remaining juste pour calibrer l'intensité visuelle, pas pour
  // exposer un compteur que les visiteurs vérifieraient quotidiennement.
  if (inv.remaining > 150) return null; // pas encore tendu, pas besoin

  const isCritical = inv.remaining <= 50;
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
        Stock quasi épuisé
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
            Stock quasi épuisé · Bientôt complet
          </p>
          <p className="text-xs opacity-80 font-inter mt-0.5">
            {isCritical
              ? "Dernières réservations — ne tardez plus"
              : "Les réservations se ferment dans les prochains jours"}
          </p>
        </div>
      </div>
      {showCta && (
        <Link
          href="/commander"
          className={cn(
            "inline-flex items-center gap-1.5 text-white font-bold uppercase text-xs md:text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0",
            ctaBg
          )}
        >
          Réserver <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}
