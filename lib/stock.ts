// ─── Niveau de stock affiché au public ─────────────────────────────────────
// Source unique des messages de rareté. Chaque libellé est une affirmation
// vérifiable à partir du stock réel (table `inventory`) : on n'affiche
// « dernières places » que lorsqu'il en reste vraiment peu. Aucun composant
// ne doit écrire son propre message de stock.

export type StockLevel = "soldout" | "critical" | "low" | "half" | "open";

export interface StockStatus {
  level: StockLevel;
  /** Part du stock réellement réservée, de 0 à 100. */
  reservedPct: number;
  /** Message court (à passer dans `t()`), ou null quand il n'y a rien de vrai à signaler. */
  label:
    | "Complet"
    | "Dernières places disponibles"
    | "Plus des trois quarts des places sont réservées"
    | "Plus de la moitié des places sont réservées"
    | null;
}

export function getStockStatus(remaining: number, total: number): StockStatus {
  if (total <= 0 || remaining <= 0) {
    return { level: "soldout", reservedPct: 100, label: "Complet" };
  }
  const left = Math.min(remaining, total);
  const remainingShare = left / total;
  // Plafonné à 99 : la jauge n'affiche 100 % que lorsque c'est complet.
  const reservedPct = Math.min(99, Math.round((1 - remainingShare) * 100));

  if (remainingShare <= 0.1) {
    return { level: "critical", reservedPct, label: "Dernières places disponibles" };
  }
  if (remainingShare < 0.25) {
    return { level: "low", reservedPct, label: "Plus des trois quarts des places sont réservées" };
  }
  if (remainingShare < 0.5) {
    return { level: "half", reservedPct, label: "Plus de la moitié des places sont réservées" };
  }
  return { level: "open", reservedPct, label: null };
}
