import type { Intention } from "@/types";

const LABELS = {
  pour_moi: "Pour vous-même",
  famille: "Pour votre famille",
  sadaqa: "En sadaqa",
} as const satisfies Record<Intention, string>;

/** Libellé à passer dans `t()`. Un cadeau n'est jamais « pour vous-même ». */
export function intentionLabel(intention: Intention, isGift = false) {
  return isGift && intention === "pour_moi" ? ("Pour votre proche" as const) : LABELS[intention];
}
