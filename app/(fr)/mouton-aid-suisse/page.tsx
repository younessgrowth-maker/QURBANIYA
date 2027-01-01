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
  slug: "suisse",
  name: "Suisse",
  at: "en Suisse",
  from: "depuis la Suisse",
  places: "Genève, Lausanne, Neuchâtel, Fribourg",
  title: `Mouton Aïd ${AID_YEAR} en Suisse : sacrifice à Madagascar, ${PRICE_AMOUNT} €`,
  description: `Aïd ${AID_YEAR} en Suisse : ce que dit la loi sur l'abattage du mouton, et le sacrifice délégué à Madagascar avec vidéo nominative. ${PRICE_AMOUNT} € tout compris.`,
  areaServed: { "@type": "Country", name: "Suisse" },
};

// Règles vérifiées à cette date. À relire chaque année, avec les sources.
const CHECKED_ON = "1er janvier 2027";

const ANIMAL_LAW = "https://www.fedlex.admin.ch/eli/cc/2008/414/fr";
const SLAUGHTER_ORDER = "https://www.fedlex.admin.ch/eli/cc/2017/66/fr";
const ANIMAL_ORDER = "https://www.fedlex.admin.ch/eli/cc/2008/416/fr";

export const metadata = countryMetadata(COUNTRY);

const RULES: RuleGroup[] = [
  {
    name: "L'étourdissement est obligatoire",
    rules: [
      "Un mouton ne peut être abattu en Suisse que s'il est étourdi avant la saignée. La règle est la même dans tous les cantons.",
      "L'exception prévue pour l'abattage rituel ne concerne que la volaille, pas le mouton.",
    ],
    sources: [
      { label: "Loi sur la protection des animaux, art. 21", url: ANIMAL_LAW },
      { label: "Ordonnance sur la protection des animaux, art. 179b", url: ANIMAL_ORDER },
    ],
  },
  {
    name: "L'abattage se fait dans un abattoir autorisé",
    rules: [
      "Quelques exceptions existent, par exemple la mise à mort à la ferme avec une autorisation du canton.",
      "Les règles d'abattoir ne s'appliquent pas à un mouton abattu dans l'exploitation d'où il vient, pour un usage domestique privé. L'étourdissement reste obligatoire, et seule une personne compétente peut le faire.",
    ],
    sources: [
      { label: "Ordonnance sur l'abattage, art. 2 et 9", url: SLAUGHTER_ORDER },
      { label: "Ordonnance sur la protection des animaux, art. 177", url: ANIMAL_ORDER },
    ],
  },
  {
    name: "La viande halal peut être importée",
    rules: [
      "La loi prévoit l'importation de viande halal pour approvisionner la communauté musulmane. Votre boucher peut vous dire d'où vient la sienne et comment l'animal a été abattu.",
    ],
    sources: [{ label: "Loi sur la protection des animaux, art. 14", url: ANIMAL_LAW }],
  },
];

// Source unique : la FAQ affichée et les données structurées sont identiques.
const FAQS: LandingFaq[] = [
  {
    q: "Puis-je commander depuis la Suisse ?",
    a: `Oui. Tout se fait en ligne, au même prix qu'en France : ${PRICE_AMOUNT} € tout compris. Au moment de payer par carte, vous pouvez régler en francs suisses ou en euros. Vous recevez la confirmation et la vidéo par email.`,
  },
  {
    q: "Vais-je recevoir la viande en Suisse ?",
    a: "Non. Le sacrifice a lieu à Madagascar et la viande y est distribuée aux familles dans le besoin. Vous recevez par email la vidéo nominative de votre sacrifice.",
  },
  {
    q: "L'abattage halal est-il interdit en Suisse ?",
    a: "Abattre un mouton sans étourdissement est interdit, même pour un motif religieux. L'abattage avec étourdissement est autorisé. Les avis religieux sur l'étourdissement diffèrent : demandez à votre imam ce qu'il en est pour le sacrifice de l'Aïd.",
  },
  {
    q: "Peut-on égorger un mouton chez soi en Suisse ?",
    a: "Non. L'abattage se fait dans un abattoir autorisé. Les exceptions, comme un abattage privé dans l'exploitation d'où vient l'animal, ne couvrent pas un jardin ou un garage, et l'étourdissement y reste obligatoire. Pour un cas précis, demandez au service vétérinaire de votre canton.",
  },
  {
    q: "Quelle amende pour un abattage illégal en Suisse ?",
    a: "Enfreindre volontairement les règles d'abattage de la loi sur la protection des animaux est puni d'une amende pouvant aller jusqu'à 20 000 francs. Une négligence est aussi punissable.",
  },
  ...commonFaqs(COUNTRY),
];

export default async function MoutonAidSuisse() {
  const price = await priceInCurrency("CHF");
  return (
    <CountryLanding country={COUNTRY} faqs={FAQS} localPrice={price}>
      <CountrySection title="Abattage du mouton en Suisse : ce que dit la loi">
        <p className={`${countryP} mb-4`}>
          Si vous souhaitez garder la viande, voici les règles à connaître avant de réserver un mouton sur place.
        </p>
        <RuleCards groups={RULES} />
        <p className={`${countryP} text-sm mt-4`}>
          Règles vérifiées le {CHECKED_ON}. Elles peuvent changer avant l&apos;Aïd {AID_YEAR} : confirmez auprès du service vétérinaire de votre canton.
        </p>
      </CountrySection>

      <CountrySection title="Quelle amende en cas d'abattage illégal ?">
        <p className={countryP}>
          Enfreindre volontairement les règles d&apos;abattage est puni d&apos;une amende pouvant aller jusqu&apos;à 20 000 francs. Une négligence est aussi punissable (<SourceLink url={ANIMAL_LAW}>loi sur la protection des animaux, art. 28</SourceLink>).
        </p>
      </CountrySection>

      <CountrySection title="Mouton sur place ou sacrifice délégué ?">
        <DelegationComparison
          equivalent={price}
          country="en Suisse"
          localPrice="À demander à un boucher ou à un abattoir : nous n'avons pas trouvé de prix public"
        />
      </CountrySection>
    </CountryLanding>
  );
}
