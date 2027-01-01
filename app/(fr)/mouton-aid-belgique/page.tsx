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

const COUNTRY: Country = {
  slug: "belgique",
  name: "Belgique",
  at: "en Belgique",
  from: "depuis la Belgique",
  places: "Bruxelles, Wallonie, Flandre",
  title: `Mouton Aïd ${AID_YEAR} en Belgique : sacrifice à Madagascar, ${PRICE_AMOUNT} €`,
  description: `Aïd ${AID_YEAR} en Belgique : les règles à Bruxelles, en Wallonie et en Flandre, les prix, et le sacrifice délégué à Madagascar avec vidéo nominative. ${PRICE_AMOUNT} €.`,
  areaServed: { "@type": "Country", name: "Belgique" },
};

// Règles et prix vérifiés à cette date. À relire chaque année, avec les sources.
const CHECKED_ON = "1er janvier 2027";
const LOCAL_PRICE = "240 à 380 €";

export const metadata = countryMetadata(COUNTRY);

const REGIONS: RuleGroup[] = [
  {
    name: "Bruxelles",
    rules: [
      "Le mouton doit être abattu dans un abattoir ou un établissement agréé. L'abattage chez soi est interdit.",
      "L'abattage sans étourdissement y reste autorisé, en abattoir. C'est la seule région dans ce cas.",
      "Pour l'Aïd 2026, l'abattoir d'Anderlecht n'acceptait pas les moutons vivants apportés par des particuliers. Il fallait commander auprès d'un boucher du Foodmet.",
    ],
    sources: [
      { label: "Commune d'Etterbeek, mai 2026", url: "https://etterbeek.brussels/fr/actualites/festivites/2026-05-22/information-pour-la-fete-du-sacrifice-2026" },
      { label: "Abattoir d'Anderlecht, 2026", url: "https://abattoir.be/en/node/15798" },
      { label: "La DH, février 2026", url: "https://www.dhnet.be/regions/bruxelles/2026/02/28/retour-du-debat-sur-labattage-rituel-a-bruxelles-bientot-sans-abattoir-ZEXWEMBY25DWPHYEICJOUSKZSM/" },
    ],
  },
  {
    name: "Wallonie",
    rules: [
      "L'étourdissement est obligatoire, à l'abattoir comme à domicile, même pour un motif religieux. Pour un abattage rituel, il doit être réversible : il ne tue pas l'animal.",
      "L'abattage d'un mouton à domicile reste possible avec étourdissement, s'il est déclaré à la commune au moins 2 jours avant. La viande est réservée au ménage.",
      "Une commune peut l'interdire sur son territoire pour des raisons d'ordre public, et la Région a annoncé vouloir l'interdire partout.",
    ],
    sources: [
      { label: "Union des Villes et Communes de Wallonie, mars 2026", url: "https://www.uvcw.be/police-administrative/articles/art-9987" },
      { label: "Ville de Mons", url: "https://www.mons.be/fr/vivre-a-mons/environnement-transition-ecologique/bien-etre-animal/recommandations-autres/abattages-prives" },
      { label: "La DH, février 2025", url: "https://www.dhnet.be/dernieres-depeches/2025/02/21/la-wallonie-va-interdire-labattage-a-domicile-de-porcs-chevres-et-moutons-CZPAMAAJ5RCBPPJLLY724Y7R6Q/" },
    ],
  },
  {
    name: "Flandre",
    rules: [
      "L'abattage à domicile des moutons est interdit depuis le 1er janvier 2025, sauf rares exceptions.",
      "Le sacrifice se fait dans un abattoir agréé ou un lieu temporaire agréé, avec étourdissement. Pour un lieu temporaire, il faut d'abord faire une déclaration à la commune.",
    ],
    sources: [
      { label: "Autorité flamande, en néerlandais, 2026", url: "https://www.vlaanderen.be/landbouw-en-visserij/landbouwdieren/slachten-van-dieren/offerfeest-praktische-organisatie" },
    ],
  },
];

const PRICE_SOURCE = "https://allomouton.com/mag/prix-mouton-belgique/";
const FINE_SOURCE =
  "https://www.dhnet.be/dernieres-depeches/2026/05/22/tc-anvers-une-amende-de-1600-euros-pour-un-abattage-rituel-sans-etourdissement-a-willebroek-4WNBPOP2HRGQRIENENPTC5TNYQ/";

// Source unique : la FAQ affichée et les données structurées sont identiques.
const FAQS: LandingFaq[] = [
  {
    q: "Puis-je commander depuis la Belgique ?",
    a: `Oui. Tout se fait en ligne, au même prix qu'en France : ${PRICE_AMOUNT} € tout compris. Vous payez en euros par carte bancaire, et vous recevez la confirmation et la vidéo par email.`,
  },
  {
    q: "Vais-je recevoir la viande en Belgique ?",
    a: "Non. Le sacrifice a lieu à Madagascar et la viande y est distribuée aux familles dans le besoin. Vous recevez par email la vidéo nominative de votre sacrifice.",
  },
  {
    q: "Peut-on égorger un mouton chez soi en Belgique ?",
    a: "À Bruxelles, non. En Flandre, non, sauf rares exceptions. En Wallonie, c'est possible seulement avec étourdissement, après une déclaration à la commune au moins 2 jours avant, et si la commune ne l'a pas interdit.",
  },
  {
    q: "Quelle amende pour un abattage illégal en Belgique ?",
    a: "Les sanctions dépendent de la région et de l'infraction. Un exemple : en mai 2026, le tribunal correctionnel d'Anvers a prononcé une amende de 1 600 € pour un abattage rituel clandestin sans étourdissement. Le parquet demandait six mois de prison ou 8 000 € d'amende.",
  },
  {
    q: "Combien coûte un mouton pour l'Aïd en Belgique ?",
    a: `Nous n'avons pas trouvé de prix officiel. Un vendeur spécialisé indique ${LOCAL_PRICE} dans les annonces entre particuliers, sans le transport ni l'abattage. Avec Qurbaniya, le sacrifice à Madagascar coûte ${PRICE_AMOUNT} € tout compris, mais vous ne recevez pas la viande.`,
  },
  ...commonFaqs(COUNTRY),
];

export default function MoutonAidBelgique() {
  return (
    <CountryLanding country={COUNTRY} faqs={FAQS}>
      <CountrySection title="Abattage du mouton en Belgique : les règles par région">
        <p className={`${countryP} mb-4`}>
          Si vous souhaitez garder la viande, vérifiez d&apos;abord la règle de votre région. Elles ne sont pas les mêmes à Bruxelles, en Wallonie et en Flandre.
        </p>
        <RuleCards groups={REGIONS} />
        <p className={`${countryP} text-sm mt-4`}>
          Règles vérifiées le {CHECKED_ON}. Elles peuvent changer avant l&apos;Aïd {AID_YEAR} : confirmez auprès de votre commune ou de l&apos;AFSCA.
        </p>
      </CountrySection>

      <CountrySection title="Quelle amende en cas d'abattage illégal ?">
        <p className={countryP}>
          Les sanctions dépendent de la région et de l&apos;infraction. Un exemple : en mai 2026, le tribunal correctionnel d&apos;Anvers a prononcé une amende de 1 600 € pour un abattage rituel clandestin sans étourdissement. Le parquet demandait six mois de prison ou 8 000 € d&apos;amende (<SourceLink url={FINE_SOURCE}>La DH</SourceLink>).
        </p>
      </CountrySection>

      <CountrySection title="Prix du mouton de l'Aïd en Belgique">
        <DelegationComparison
          country="en Belgique"
          localPrice={`${LOCAL_PRICE} entre particuliers, sans transport ni abattage (ordre de grandeur)`}
        />
        <p className={`${countryP} text-sm mt-4`}>
          Nous n&apos;avons pas trouvé de prix officiel. Cette fourchette vient d&apos;
          <SourceLink url={PRICE_SOURCE}>un vendeur spécialisé</SourceLink>, consulté le {CHECKED_ON}. Demandez toujours si l&apos;abattage et la découpe sont compris.
        </p>
      </CountrySection>
    </CountryLanding>
  );
}
