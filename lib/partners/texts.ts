import { PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import type { PartnerKind } from "./link";

const INTRO = `Assalamou alaykoum,

Nous sommes Qurbaniya, une entreprise qui fait accomplir le sacrifice de l'Aïd à Madagascar.

Pour ${PRICE_AMOUNT} € tout compris, un mouton est sacrifié au nom indiqué lors de la commande. Toute la viande est donnée à des familles sur place, et le client reçoit la vidéo par email.`;

const NO_ENDORSEMENT = "Nous ne vous demandons ni argent, ni recommandation.";

/** Premier message à copier, selon le type de partenaire. */
export function partnerMessage(kind: PartnerKind, url: string): string {
  const ask: Record<PartnerKind, string> = {
    mosquee: `Accepteriez-vous une affiche à la mosquée, pour les personnes qui souhaitent déléguer leur sacrifice ? ${NO_ENDORSEMENT}`,
    association: `Accepteriez-vous une affiche dans vos locaux, pour les personnes qui souhaitent déléguer leur sacrifice ? ${NO_ENDORSEMENT}`,
    commerce: `Accepteriez-vous une affiche dans votre commerce, pour les clients qui vous posent la question du mouton de l'Aïd ? ${NO_ENDORSEMENT}`,
    createur: `Nous aimerions vous montrer comment cela se passe, de la commande à la vidéo, pour savoir si le sujet peut intéresser ceux qui vous suivent. Vous gardez votre liberté de dire ce que vous en pensez. Si nous travaillons ensemble, la publication devra porter la mention « Collaboration commerciale ».`,
  };
  return `${INTRO}

${ask[kind]}

Tout est expliqué ici : ${url}

Merci pour votre réponse,
L'équipe Qurbaniya`;
}

/** Réponses aux questions qui reviennent, à garder sous la main. */
export const PARTNER_ANSWERS: [string, string][] = [
  ["Est-ce que je reçois la viande ?", "Non. Toute la viande est donnée à des familles à Madagascar."],
  ["Comment être sûr que c'est mon mouton ?", "Chaque mouton porte un numéro lié à la commande. Le nom donné par le client est prononcé, et la vidéo lui est envoyée."],
  ["Combien ça coûte ?", `${PRICE_AMOUNT} € tout compris, pour un mouton d'un an ou plus.`],
  ["Et si je change d'avis ?", "Remboursement intégral tant que le sacrifice n'a pas eu lieu."],
  ["Et si je ne reçois pas la vidéo ?", `Sans vidéo ${VIDEO_GUARANTEE_DAYS} jours après l'Aïd, le mouton concerné est remboursé intégralement.`],
  ["Est-ce un don ? Ai-je un reçu fiscal ?", "Non. Qurbaniya est une entreprise : c'est un achat, sans reçu fiscal."],
  ["Est-ce valable religieusement ?", "Nous ne tranchons pas à la place d'un savant. Invitez la personne à poser la question à son imam."],
];
