import { MARKET_PRICE_RANGE, MARKET_PRICE_YEAR } from "@/lib/market-prices";
import { PRICE_AMOUNT } from "@/lib/constants";

const rows = (localPrice: string, equivalent?: string | null): { label: string; local: string; delegated: string }[] => [
  {
    label: "Prix",
    local: localPrice,
    delegated: `${PRICE_AMOUNT} € tout compris${equivalent ? ` (environ ${equivalent})` : ""}`,
  },
  {
    label: "Viande",
    local: "Vous la récupérez",
    delegated: "Distribuée à des familles à Madagascar : vous ne la recevez pas",
  },
  {
    label: "Organisation",
    local: "Réservation, puis retrait ou livraison selon le vendeur",
    delegated: "Commande en ligne, sans déplacement",
  },
  {
    label: "Preuve",
    local: "À demander au vendeur ou à l'abattoir",
    delegated: "Vidéo nominative par email",
  },
];

const FRENCH_PRICE = `${MARKET_PRICE_RANGE} l'animal entier, relevés pour l'Aïd ${MARKET_PRICE_YEAR}`;

/** Tableau « mouton sur place ou sacrifice délégué » (page prix, pages villes et pays). */
export default function DelegationComparison({
  country = "en France",
  localPrice = FRENCH_PRICE,
  equivalent,
}: {
  country?: string;
  localPrice?: string;
  /** Notre prix dans la monnaie du pays, hors zone euro. */
  equivalent?: string | null;
}) {
  const cell = "py-3 px-2 sm:px-3 align-top";
  return (
    <table className="w-full text-sm font-inter bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <thead>
        <tr className="border-b-2 border-gold/30 text-left text-text-primary">
          <td className={cell} />
          <th scope="col" className={`${cell} font-bold`}>Mouton acheté {country}</th>
          <th scope="col" className={`${cell} font-bold bg-gold/5`}>Sacrifice délégué avec Qurbaniya</th>
        </tr>
      </thead>
      <tbody className="text-text-muted">
        {rows(localPrice, equivalent).map((row) => (
          <tr key={row.label} className="border-b border-gray-100 last:border-0">
            <th scope="row" className={`${cell} text-left font-bold text-text-primary`}>{row.label}</th>
            <td className={cell}>{row.local}</td>
            <td className={`${cell} bg-gold/5 text-text-primary`}>{row.delegated}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
