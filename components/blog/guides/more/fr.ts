import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { eidDates, EID_SUNRISES, fatwa as fatwaIn, RAMADAN_SUNSETS, ramadanDates, SRC } from "../shared";
import { FIQH_SOURCES } from "@/lib/fiqh-sources";
import type { Guide } from "../types";

const fatwa = (id: number) => fatwaIn("fr", id);
const DAR = `[Dar al-Ifta d'Égypte](${FIQH_SOURCES.dateLimite.url})`;
const DATE = "2027-01-01";

/**
 * Pages de dates en français. Traductions : les mêmes faits, dans les fichiers
 * voisins (en, es, ar, tr). Modifier les cinq ensemble.
 */
export function guides(): Guide[] {
  const d = eidDates("fr-FR");
  const r = ramadanDates("fr-FR");
  return [
    {
      slug: "date-ramadan",
      title: `Ramadan ${AID_YEAR} : dates de début et de l'Aïd el-Fitr`,
      description: `Ramadan ${AID_YEAR} commence le ${r.start()} en France et l'Aïd el-Fitr tombe le ${r.fitr()}, selon le CFCM. Calendrier, coucher du soleil et nuit du 27.`,
      breadcrumb: `Ramadan ${AID_YEAR}`,
      category: "Dates",
      h1: [`Ramadan ${AID_YEAR} :`, `du ${r.start(0, "short")} au ${r.fitr(-1, "short")}`],
      brief: [
        `**Premier jour de jeûne : ${r.start()}**, selon l'annonce du CFCM.`,
        `**Aïd el-Fitr : ${r.fitr()}**, après ${r.length} jours de jeûne.`,
        "**Votre mosquée peut suivre une autre méthode** : vérifiez auprès d'elle.",
      ],
      sections: [
        {
          id: "calendrier",
          h2: `Le calendrier du Ramadan ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Date", "Ce qui se passe"],
                rows: [
                  [`${r.start(-1)} au soir`, "Début du mois au coucher du soleil, premières prières de tarawih"],
                  [r.start(), "Premier jour de jeûne"],
                  [`${r.start(25)} au soir`, "Nuit du 27 du Ramadan"],
                  [r.fitr(-1), "Dernier jour de jeûne"],
                  [r.fitr(), "Aïd el-Fitr, fête de la rupture du jeûne"],
                ],
              },
            },
            "Le jour musulman commence au coucher du soleil. C'est pourquoi la nuit du 27 tombe la veille au soir du 27e jour.",
          ],
        },
        {
          id: "confirmation",
          h2: "Ces dates sont-elles définitives ?",
          blocks: [
            `Le Conseil français du culte musulman (CFCM) les a annoncées le 16 décembre 2026. Il s'appuie sur le calcul astronomique ([SaphirNews](${SRC.ramadanCfcm})). Le calendrier saoudien, lui aussi calculé à l'avance, donne les mêmes jours ([calendrier Umm al-Qura](${SRC.ummAlQura})).`,
            "D'autres mosquées et d'autres pays attendent de voir le croissant, la veille au soir. Un écart d'un jour reste donc possible selon l'avis suivi.",
          ],
        },
        {
          id: "horaires",
          h2: "À quelle heure rompre le jeûne ?",
          blocks: [
            "On rompt le jeûne au coucher du soleil (Maghrib). Voici l'heure le premier et le dernier jour, calculée à quelques minutes près :",
            { table: { head: ["Ville", r.start(0, "short"), r.fitr(-1, "short")], rows: RAMADAN_SUNSETS } },
            "L'heure de l'aube (Fajr), où le jeûne commence, varie selon la méthode de calcul. Suivez les horaires de votre mosquée.",
          ],
        },
        {
          id: "zakat",
          h2: "La zakat al-fitr avant la prière de l'Aïd",
          blocks: [
            `Cette aumône de fin de Ramadan se donne avant la prière de l'Aïd el-Fitr. On peut la donner un jour ou deux avant (${fatwa(49014)}). Votre mosquée en annonce le montant chaque année.`,
          ],
        },
        {
          id: "suite",
          h2: "Et l'Aïd al-Adha ?",
          blocks: [
            `La fête du sacrifice vient un peu plus de deux mois plus tard. Elle est prévue le **${d.eidLong}**. Voir [le calendrier de l'Aïd al-Adha](/blog/date-aid-al-adha).`,
          ],
        },
        "booking",
        {
          id: "prochaines",
          h2: "Les prochaines dates du Ramadan",
          blocks: [
            {
              table: {
                head: ["Année", "Début du jeûne", "Aïd el-Fitr"],
                rows: [
                  ["2027", "lundi 8 février", "mardi 9 mars"],
                  ["2028", "vendredi 28 janvier", "samedi 26 février"],
                  ["2029", "mardi 16 janvier", "mercredi 14 février"],
                ],
              },
            },
            `Pour 2028 et 2029, ce sont des prévisions d'après le [calendrier Umm al-Qura](${SRC.ummAlQura}), à un jour près.`,
          ],
        },
      ],
      faq: [
        { q: `Quand commence le Ramadan ${AID_YEAR} en France ?`, a: `Le ${r.start(0, "long")}, selon le CFCM. Les prières de tarawih commencent la veille au soir.` },
        { q: `Quand est l'Aïd el-Fitr ${AID_YEAR} ?`, a: `Le ${r.fitr(0, "long")}, selon le CFCM. Une mosquée qui attend de voir le croissant peut fêter l'Aïd un jour plus tard.` },
        { q: "L'Aïd el-Fitr est-il férié en France ?", a: "Non. Si vous travaillez ou si votre enfant a école, demandez une autorisation d'absence à l'avance." },
        { q: "Quelle différence entre l'Aïd el-Fitr et l'Aïd al-Adha ?", a: "L'Aïd el-Fitr marque la fin du Ramadan. L'Aïd al-Adha, ou Aïd el-Kébir, est la fête du sacrifice : c'est à cette occasion que l'on sacrifie un mouton." },
      ],
      related: ["date-aid-al-adha", "premiers-jours-dhoul-hijja", "jour-arafat", "un-mouton-par-famille"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "premiers-jours-dhoul-hijja",
      title: `10 premiers jours de Dhoul Hijja ${AID_YEAR} : dates et actes`,
      description: `Les dix premiers jours de Dhoul Hijja ${AID_YEAR} sont prévus du ${d.day(-9)} au ${d.eid}. Jeûne, takbir, jour d'Arafat et hadiths à connaître.`,
      breadcrumb: "Dix jours de Dhoul Hijja",
      category: "Guide religieux",
      h1: ["Les dix premiers jours de Dhoul Hijja :", "dates et bonnes actions"],
      brief: [
        `**Du ${d.day(-9)} au ${d.eid}**, dates à confirmer.`,
        "**Jeûner les neuf premiers jours est recommandé**, surtout le 9, jour d'Arafat.",
        "**Le dixième jour est l'Aïd** : on ne jeûne pas ce jour-là.",
      ],
      sections: [
        {
          id: "dates",
          h2: `Les dates en ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Date prévue", "Jour"],
                rows: [
                  [`${d.day(-10)} au soir`, "Début du mois, au coucher du soleil"],
                  [d.day(-9), "1er Dhoul Hijja"],
                  [d.day(-2), "8 Dhoul Hijja, début des rites du Hajj"],
                  [d.arafah, "9 Dhoul Hijja, jour d'Arafat"],
                  [d.eid, "10 Dhoul Hijja, Aïd al-Adha"],
                ],
              },
            },
            "Le début du mois est annoncé une dizaine de jours avant l'Aïd. S'il est décalé d'un jour, toutes ces dates le sont aussi.",
          ],
        },
        {
          id: "merite",
          h2: "Pourquoi ces jours comptent",
          blocks: [
            { quote: "Le Prophète ﷺ a enseigné qu'il n'y a pas de jours où les bonnes actions sont plus aimées d'Allah que ces dix jours.", source: "Boukhari (n° 969), d'après Ibn Abbas" },
            `Sont-ils meilleurs que la fin du Ramadan ? Une réponse souvent donnée est que ces dix jours sont les meilleurs jours, et que les dix dernières nuits du Ramadan sont les meilleures nuits, car elles contiennent la nuit du Destin (${fatwa(49042)}).`,
          ],
        },
        {
          id: "jeune",
          h2: "Faut-il jeûner les neuf jours ?",
          blocks: [
            `C'est recommandé, pas obligatoire (${fatwa(41633)}). Si vous ne pouvez en jeûner qu'un, choisissez [le jour d'Arafat](/blog/jour-arafat).`,
            `Vous lirez peut-être que chaque jour jeûné vaut une année de jeûne. Les spécialistes jugent ce hadith faible (${fatwa(145046)}).`,
          ],
        },
        {
          id: "actes",
          h2: "Que faire pendant ces dix jours ?",
          blocks: [
            {
              ul: [
                "**Le takbir**, à tout moment : Allahou akbar, Allahou akbar, la ilaha illa Allah, Allahou akbar, Allahou akbar, wa lillahi-l-hamd. Il existe d'autres formules.",
                "**Les bonnes actions** : prière, lecture du Coran, aumône, invocations, liens avec la famille.",
                "**Le repentir**, pour commencer ces jours du bon pied.",
                "**Cheveux et ongles** : si vous faites un sacrifice, lisez [ce qui change pour vous](/blog/cheveux-ongles-aid).",
              ],
            },
            `À partir de l'aube du jour d'Arafat, on ajoute le takbir après chaque prière obligatoire, jusqu'au coucher du soleil du 13 (${fatwa(36627)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: `Quand commence Dhoul Hijja en ${AID_YEAR} ?`, a: `Le ${d.day(-9)}, à confirmer. Le mois commence la veille, au coucher du soleil.` },
        { q: "Peut-on jeûner seulement quelques jours ?", a: "Oui. Ce jeûne est recommandé, pas obligatoire : vous jeûnez les jours que vous pouvez." },
        { q: "Pourquoi parle-t-on de dix jours si l'on n'en jeûne que neuf ?", a: "Parce que le dixième jour est l'Aïd al-Adha. Il fait partie des dix jours, mais il est interdit de le jeûner." },
        { q: "Et si je ne peux pas jeûner ?", a: "Le takbir, les invocations, le Coran et l'aumône restent possibles en cas de maladie, de voyage, de règles ou d'allaitement." },
      ],
      related: ["jour-arafat", "cheveux-ongles-aid", "date-aid-al-adha", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "jours-sacrifice-aid",
      title: `Jusqu'à quel jour sacrifier pour l'Aïd ${AID_YEAR} ?`,
      description: `Le sacrifice commence après la prière de l'Aïd, le ${d.eid}. Il se termine le ${d.day(2)} ou le ${d.day(3)} selon les écoles. Jours de tachriq.`,
      breadcrumb: "Jours du sacrifice",
      category: "Guide religieux",
      h1: ["Jusqu'à quel jour", "peut-on sacrifier à l'Aïd ?"],
      brief: [
        `**Début : ${d.eid}**, après la prière de l'Aïd. Date à confirmer.`,
        `**Fin pour la majorité des savants : ${d.day(2)}** (12 Dhoul Hijja), au coucher du soleil.`,
        `**Fin pour l'école chaféite et d'autres savants : ${d.day(3)}** (13 Dhoul Hijja), au coucher du soleil.`,
      ],
      sections: [
        {
          id: "ecoles",
          h2: "Le dernier jour selon les écoles",
          blocks: [
            {
              table: {
                head: ["École", "Dernier jour", "Date prévue"],
                rows: [
                  ["Hanafite", "12 Dhoul Hijja", d.day(2)],
                  ["Malikite", "12 Dhoul Hijja", d.day(2)],
                  ["Hanbalite", "12 Dhoul Hijja. Ibn Taymiyya et d'autres : le 13", `${d.day(2)} ou ${d.day(3)}`],
                  ["Chaféite", "13 Dhoul Hijja", d.day(3)],
                ],
              },
            },
            `Le 13 a aussi pour lui l'avis d'Ibn Outhaymine et de la Commission permanente saoudienne (${fatwa(36651)}). Dar al-Ifta d'Égypte le retient également, mais conseille de sacrifier avant le coucher du soleil du 12, pour sortir de la divergence (${DAR}).`,
          ],
        },
        {
          id: "debut",
          h2: "Pourquoi attendre la prière ?",
          blocks: [
            "Un animal égorgé avant la prière de l'Aïd ne compte pas comme sacrifice. Le Prophète ﷺ a demandé à celui qui l'avait fait de recommencer (Boukhari et Muslim).",
            `Le mieux est de sacrifier tôt : le premier jour vaut mieux que le deuxième, et ainsi de suite. Sacrifier de nuit est permis selon Ibn Outhaymine, mais il préfère le jour (${fatwa(36651)}).`,
          ],
        },
        {
          id: "tachriq",
          h2: "Que sont les jours de tachriq ?",
          blocks: [
            `Ce sont les trois jours qui suivent l'Aïd : les 11, 12 et 13 Dhoul Hijja, soit du ${d.day(1)} au ${d.day(3)}.`,
            {
              ul: [
                "**On ne jeûne pas.** Le Prophète ﷺ les a décrits comme des jours où l'on mange, boit et se rappelle Allah (Muslim, n° 1141). Seuls certains pèlerins font exception.",
                "**On répète le takbir**, surtout après les prières obligatoires, jusqu'au coucher du soleil du 13.",
              ],
            },
            `Sources : ${fatwa(42106)} et ${fatwa(36627)}.`,
          ],
        },
        {
          id: "delegue",
          h2: "Et si vous déléguez votre sacrifice ?",
          blocks: [
            "Demandez quels jours les sacrifices ont lieu, et après quelle prière. Si vous suivez l'avis qui s'arrête au 12, dites-le avant de payer. Chez Qurbaniya, [écrivez-nous](/faq) avant de commander.",
            "Si le pays du sacrifice ne fête pas l'Aïd le même jour que vous, lisez [ce que disent les savants](/blog/sacrifice-aid-etranger).",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Peut-on sacrifier le deuxième ou le troisième jour de l'Aïd ?", a: "Oui. Toutes les écoles acceptent le 10, le 11 et le 12 Dhoul Hijja. Le 13 est discuté." },
        { q: "Peut-on sacrifier avant la prière de l'Aïd ?", a: "Non. Il faut attendre la fin de la prière, sinon le sacrifice est à refaire." },
        { q: "Et si l'animal n'a pas été sacrifié à temps ?", a: "Après le 13 Dhoul Hijja, ce n'est en principe plus un sacrifice de l'Aïd. Des savants font une exception en cas d'empêchement sans négligence. Demandez à votre imam." },
        { q: "Peut-on jeûner les jours de tachriq ?", a: "Non, sauf certains pèlerins qui n'ont pas de bête à sacrifier." },
      ],
      related: ["date-aid-al-adha", "priere-aid-al-adha", "sacrifice-aid-etranger", "age-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "priere-aid-al-adha",
      title: `Prière de l'Aïd al-Adha ${AID_YEAR} : heure et déroulement`,
      description: `La prière de l'Aïd al-Adha ${AID_YEAR} est prévue le matin du ${d.eid}. Heure selon votre ville, nombre de takbirs, sermon et ce qu'il faut faire avant.`,
      breadcrumb: "Prière de l'Aïd",
      category: "Guide religieux",
      h1: [`Prière de l'Aïd al-Adha ${AID_YEAR} :`, "heure et déroulement"],
      brief: [
        `**Quand ?** Le matin du ${d.eid}, date à confirmer, après le lever du soleil et avant midi.`,
        "**Comment ?** Deux rak'as avec des takbirs en plus, puis un sermon.",
        "**Ensuite seulement** vient le sacrifice.",
      ],
      sections: [
        {
          id: "heure",
          h2: "À quelle heure est la prière ?",
          blocks: [
            "Il n'y a pas d'heure nationale. Chaque mosquée fixe la sienne, et certaines organisent plusieurs prières. Elle ne peut pas commencer avant le lever du soleil, prévu ce jour-là vers :",
            { table: { head: ["Ville", "Lever du soleil"], rows: EID_SUNRISES } },
            "Ce n'est pas l'heure de la prière, qui a lieu un peu plus tard. Votre mosquée l'annonce dans les jours qui précèdent.",
          ],
        },
        {
          id: "deroulement",
          h2: "Comment se déroule-t-elle ?",
          blocks: [
            {
              ul: [
                "**Première rak'a** : le takbir d'entrée, des takbirs supplémentaires, puis la Fatiha et une sourate.",
                "**Deuxième rak'a** : de nouveau des takbirs supplémentaires, la Fatiha et une sourate.",
                "**Après la prière** : le sermon de l'imam.",
              ],
            },
            "Le nombre de takbirs supplémentaires dépend des écoles :",
            {
              table: {
                head: ["École", "1re rak'a", "2e rak'a"],
                rows: [
                  ["Malikite et hanbalite", "6", "5"],
                  ["Chaféite", "7", "5"],
                  ["Hanafite", "3", "3, après la récitation"],
                ],
              },
            },
            `Ces nombres ne comptent ni le takbir d'entrée, ni celui pour se relever (${fatwa(224032)}). Suivez simplement votre imam, même s'il fait autrement que vous.`,
          ],
        },
        {
          id: "statut",
          h2: "Est-elle obligatoire ?",
          blocks: [
            `Les avis diffèrent (${fatwa(48983)}) :`,
            {
              ul: [
                "**Malikites et chaféites** : elle est fortement recommandée.",
                "**Hanbalites** : c'est une obligation collective. Si assez de gens la font, les autres en sont dispensés.",
                "**Hanafites** : c'est une obligation pour chaque homme concerné.",
              ],
            },
            "Les femmes y sont invitées elles aussi. Le Prophète ﷺ a demandé qu'elles sortent ce jour-là, y compris celles qui ont leurs règles : elles assistent sans prier (Boukhari, n° 324, et Muslim, n° 890).",
          ],
        },
        {
          id: "avant",
          h2: "Avant de partir à la mosquée",
          blocks: [
            {
              ul: [
                "Faites les grandes ablutions (ghusl).",
                "Répétez le takbir en chemin.",
                "Mangez après la prière, et non avant. Si vous sacrifiez vous-même, l'usage est de commencer par la viande de votre sacrifice.",
              ],
            },
            `À l'Aïd el-Fitr, c'est l'inverse : on mange quelques dattes avant de sortir (${fatwa(36442)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "À quelle heure est la prière de l'Aïd al-Adha ?", a: "Le matin, après le lever du soleil et avant midi. Chaque mosquée fixe son horaire : demandez à la vôtre." },
        { q: "Combien de rak'as compte la prière de l'Aïd ?", a: "Deux, avec des takbirs supplémentaires. Leur nombre varie selon les écoles." },
        { q: "Les femmes peuvent-elles y aller ?", a: "Oui. Le Prophète ﷺ a encouragé leur présence. Celles qui ont leurs règles y assistent sans prier." },
        { q: "Peut-on sacrifier avant la prière ?", a: "Non. Le sacrifice se fait après la prière." },
      ],
      related: ["date-aid-al-adha", "jours-sacrifice-aid", "jour-arafat", "premiers-jours-dhoul-hijja"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "don-association-sacrifice-aid",
      title: "Aïd : don à une association ou sacrifice délégué ?",
      description: "Association ou entreprise, don ou commande, reçu fiscal, vidéo : ce qui change pour le sacrifice de l'Aïd et les questions à poser avant de payer.",
      breadcrumb: "Don ou sacrifice délégué",
      category: "Guide pratique",
      h1: ["Pour l'Aïd, faire un don", "ou déléguer son sacrifice ?"],
      brief: [
        "**Donner de l'argent et faire un sacrifice sont deux actes différents.** L'un ne remplace pas l'autre.",
        "**Une association ou une entreprise peut sacrifier en votre nom.** Ce qui compte, c'est ce que l'organisme s'engage à faire.",
        "**En France, un don à un organisme éligible peut réduire votre impôt.** Commander à une entreprise n'y donne pas droit.",
      ],
      sections: [
        {
          id: "difference",
          h2: "Don ou sacrifice : quelle différence ?",
          blocks: [
            "Avec un **don**, vous aidez une cause. L'organisme décide de l'usage de l'argent, selon ce qu'il a annoncé.",
            `Avec un **sacrifice délégué**, vous chargez quelqu'un de sacrifier un animal pour vous, pendant les jours de l'Aïd. Dar al-Ifta d'Égypte confirme qu'un organisme peut recevoir ce mandat ([Dar al-Ifta, fatwa 958](${FIQH_SOURCES.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "argent",
          h2: "Peut-on donner l'argent au lieu de sacrifier ?",
          blocks: [
            `Selon Ibn Outhaymine, sacrifier vaut mieux que donner le prix de l'animal en aumône, car c'est ce que faisait le Prophète ﷺ (${fatwa(36645)}).`,
            `Selon une réponse hanafite, donner de l'argent ne remplace pas le sacrifice. Si vous avez laissé passer les jours de l'Aïd, elle permet de donner le montant aux pauvres ([Mathabah, en anglais](${FIQH_SOURCES.donHanafite.url})).`,
            "Rien n'empêche de faire les deux. Si votre budget est serré, demandez conseil à votre imam.",
          ],
        },
        {
          id: "impots",
          h2: "Peut-on avoir un reçu fiscal ?",
          blocks: [
            `En France, un don peut réduire l'impôt s'il va à un organisme éligible : sans but lucratif, géré de façon désintéressée et non réservé à un cercle restreint. Vous ne devez pas recevoir de contrepartie, sauf de faible valeur ([Service-Public.fr](${FIQH_SOURCES.donImpot.url})).`,
            {
              ul: [
                "**66 %** du don, dans la limite de 20 % du revenu imposable, dans le cas général.",
                "**75 %** jusqu'à 2 000 € de dons à des organismes d'aide aux personnes en difficulté, puis 66 % au-delà.",
              ],
            },
            "Toutes les associations n'y donnent pas droit. Demandez à la vôtre si elle délivre un reçu fiscal pour cette opération précise. Une facture ou un reçu de paiement n'est pas un reçu fiscal.",
          ],
        },
        {
          id: "questions",
          h2: "Que demander avant de payer ?",
          blocks: [
            "Posez les mêmes questions à une association et à une entreprise :",
            {
              table: {
                head: ["Sujet", "Question à poser"],
                rows: [
                  ["Mandat", "Le sacrifice est-il fait à mon nom ? Si l'argent est mis en commun, comment m'en assurer ?"],
                  ["Animal", "Quelle espèce, quel âge ? Un animal entier ou une part ?"],
                  ["Dates", "Le sacrifice a-t-il lieu pendant les jours de l'Aïd, et dans quel pays ?"],
                  ["Viande", "Qui la reçoit ?"],
                  ["Preuve", "Vais-je recevoir une vidéo ou une photo, et à mon nom ?"],
                  ["Prix", "Qu'est-ce qui est compris ? Y a-t-il des frais en plus ?"],
                  ["Annulation", "Puis-je être remboursé, et jusqu'à quand ?"],
                ],
              },
            },
            "Demandez une réponse écrite sur les points qui comptent pour vous.",
          ],
        },
        "booking",
        {
          id: "qurbaniya",
          h2: "Et Qurbaniya ?",
          blocks: [
            `Qurbaniya est une **entreprise**, pas une association. Vous achetez un service : un mouton sacrifié en votre nom à Madagascar, la viande donnée à des familles sur place, et la vidéo à votre nom par email. Le prix est de ${PRICE_AMOUNT} € tout compris.`,
            "**Votre paiement n'est pas un don : il ne donne pas droit à un reçu fiscal.** Si la réduction d'impôt compte pour vous, demandez à une association si elle délivre un reçu fiscal pour ce don.",
            "Voir [qui nous sommes](/qui-sommes-nous) et [ce que disent les écoles du sacrifice à l'étranger](/blog/sacrifice-aid-etranger).",
          ],
        },
      ],
      faq: [
        { q: "Le sacrifice de l'Aïd est-il déductible des impôts ?", a: "Pas le sacrifice lui-même. En France, un don à un organisme éligible peut ouvrir droit à une réduction d'impôt, si vous ne recevez rien en échange, sauf de faible valeur. Demandez à l'association si elle délivre un reçu fiscal." },
        { q: "Une association peut-elle sacrifier à mon nom ?", a: "Oui, si elle le propose. Si l'argent est mis en commun, demandez comment elle relie un sacrifice à votre nom." },
        { q: "Quelle différence entre un reçu de paiement et un reçu fiscal ?", a: "Le reçu de paiement prouve que vous avez payé. Le reçu fiscal est délivré par un organisme éligible et sert à justifier une réduction d'impôt." },
        { q: "Qurbaniya est-elle une association ?", a: "Non, c'est une entreprise française. Vous achetez une prestation, et votre paiement ne donne pas droit à un reçu fiscal." },
      ],
      related: ["sacrifice-aid-etranger", "sacrifice-aid-en-ligne-comment-ca-marche", "prix-mouton-aid", "sacrifice-aid-defunt"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
  ];
}
