import DelegationComparison from "@/components/blog/DelegationComparison";
import type { LandingFaq } from "@/components/sections/CityLanding";
import CountryLanding, {
  commonFaqs,
  countryMetadata,
  countryP,
  CountrySection,
  RuleCards,
  SourceLink,
  type Country,
  type RuleGroup,
} from "@/components/sections/CountryLanding";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { priceInCurrency } from "@/lib/local-currency";

const COUNTRY: Country = {
  slug: "quebec",
  name: "Québec",
  at: "au Québec",
  from: "depuis le Québec",
  places: "Montréal, Laval, Québec, Gatineau",
  title: `Mouton Aïd ${AID_YEAR} au Québec : sacrifice à Madagascar, ${PRICE_AMOUNT} €`,
  description: `Aïd ${AID_YEAR} à Montréal et au Québec : les règles d'abattage, le prix d'un agneau, et le sacrifice délégué à Madagascar avec vidéo nominative. ${PRICE_AMOUNT} €.`,
  otherTimeZone: true,
  areaServed: { "@type": "AdministrativeArea", name: "Québec" },
};

// Règles et prix vérifiés à cette date. À relire chaque année, avec les sources.
const CHECKED_ON = "1er janvier 2027";
const LOCAL_PRICE = "700 $ l'agneau de 100 lb et plus";

const QUEBEC_GUIDE =
  "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/animaux-ferme-elevage/fete-mouton-consommateurs";
const FEDERAL_GUIDE =
  "https://inspection.canada.ca/fr/exigences-documents-dorientation-relatives-c/produits-viande-animaux-alimentation-hu/exigences-relatives-labattage-rituel-animau";
const PRICE_SOURCE = "https://abattoircouture.com/fete-aid-reserver-votre-agneau/";

export const metadata = countryMetadata(COUNTRY);

const RULES: RuleGroup[] = [
  {
    name: "À l'abattoir : la solution conseillée",
    rules: [
      "Le gouvernement du Québec recommande de passer par un abattoir pour l'Aïd, et de le contacter plusieurs semaines à l'avance.",
      "Plusieurs abattoirs peuvent respecter l'abattage rituel. Il est alors fait par une personne musulmane qui a le savoir-faire nécessaire.",
      "Les photos et les vidéos peuvent être interdites sur place. Demandez-le avant de vous déplacer.",
    ],
    sources: [{ label: "Gouvernement du Québec, décembre 2026", url: QUEBEC_GUIDE }],
  },
  {
    name: "Abattre soi-même : permis, mais encadré",
    rules: [
      "Une personne peut abattre elle-même un animal pour sa consommation personnelle.",
      "Elle doit respecter les lois sur le bien-être animal, la santé, l'environnement et la traçabilité. Chaque municipalité peut aussi avoir son propre règlement.",
    ],
    sources: [{ label: "Gouvernement du Québec, décembre 2026", url: QUEBEC_GUIDE }],
  },
  {
    name: "Étourdissement : une exception religieuse existe",
    rules: [
      "Dans les abattoirs sous réglementation fédérale, l'abattage halal sans étourdissement préalable est permis, sous conditions.",
      "Pour un abattoir sous permis du Québec, demandez directement comment l'abattage se déroule.",
    ],
    sources: [{ label: "Agence canadienne d'inspection des aliments", url: FEDERAL_GUIDE }],
  },
];

// Source unique : la FAQ affichée et les données structurées sont identiques.
const FAQS: LandingFaq[] = [
  {
    q: "Puis-je commander depuis le Québec ?",
    a: `Oui. Tout se fait en ligne, au même prix qu'en France : ${PRICE_AMOUNT} € tout compris. Au moment de payer par carte, vous pouvez régler en dollars canadiens ou en euros. Vous recevez la confirmation et la vidéo par email.`,
  },
  {
    q: "Vais-je recevoir la viande au Québec ?",
    a: "Non. Le sacrifice a lieu à Madagascar et la viande y est distribuée aux familles dans le besoin. Vous recevez par email la vidéo nominative de votre sacrifice.",
  },
  {
    q: "Peut-on abattre un mouton chez soi au Québec ?",
    a: "Une personne peut abattre elle-même un animal pour sa consommation personnelle, en respectant plusieurs lois et le règlement de sa municipalité. Le gouvernement du Québec recommande plutôt de passer par un abattoir. Renseignez-vous auprès de votre municipalité et du ministère de l'Agriculture (MAPAQ).",
  },
  {
    q: "Combien coûte un mouton pour l'Aïd à Montréal et au Québec ?",
    a: `Nous n'avons pas trouvé de prix officiel. Un abattoir de Beauce affiche ${LOCAL_PRICE}, sans préciser l'année. Avec Qurbaniya, le sacrifice à Madagascar coûte ${PRICE_AMOUNT} € tout compris, mais vous ne recevez pas la viande.`,
  },
  ...commonFaqs(COUNTRY),
];

export default async function MoutonAidQuebec() {
  const price = await priceInCurrency("CAD");
  return (
    <CountryLanding country={COUNTRY} faqs={FAQS} localPrice={price}>
      <CountrySection title="Abattage du mouton au Québec : les règles">
        <p className={`${countryP} mb-4`}>
          Si vous souhaitez garder la viande, voici ce que disent les sites officiels.
        </p>
        <RuleCards groups={RULES} />
        <p className={`${countryP} text-sm mt-4`}>
          Règles vérifiées le {CHECKED_ON}. Elles peuvent changer avant l&apos;Aïd {AID_YEAR} : confirmez auprès de l&apos;abattoir ou du ministère de l&apos;Agriculture (MAPAQ).
        </p>
      </CountrySection>

      <CountrySection title="Prix du mouton de l'Aïd au Québec">
        <DelegationComparison
          equivalent={price}
          country="au Québec"
          localPrice={`${LOCAL_PRICE} dans un abattoir de Beauce (un seul prix trouvé)`}
        />
        <p className={`${countryP} text-sm mt-4`}>
          Nous n&apos;avons pas trouvé de prix officiel. Ce prix est affiché par <SourceLink url={PRICE_SOURCE}>un abattoir de Beauce</SourceLink>, page consultée le {CHECKED_ON}, sans année indiquée. Demandez toujours si l&apos;abattage et la découpe sont compris.
        </p>
      </CountrySection>
    </CountryLanding>
  );
}
