import {
  AID_DATE_FULL,
  AID_YEAR,
  aidDateFr,
  BOOKING_START_LABEL,
  MAX_QUANTITY_PER_ORDER,
  NEXT_AID_YEAR,
  ORDER_CUTOFF_LABEL,
  PRICE_AMOUNT,
  TASHRIQ_DAYS_LABEL,
  VIDEO_GUARANTEE_DAYS,
} from "@/lib/constants";

// Source unique de la FAQ : affichage (sections/FAQ) et données structurées
// (FAQPageJsonLd). Google exige que les deux soient identiques.
// Version anglaise : lib/faq-en.ts, à modifier en même temps.
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Le sacrifice est-il vraiment conforme à la Sunnah ?",
    a: "Oui. Le sacrifice est effectué par un cheikh diplômé, selon les règles islamiques strictes : animal éligible, orientation vers la Qibla, mention du nom d'Allah, et respect de l'animal.",
  },
  {
    q: "Quel âge ont vos moutons ?",
    a: "Tous nos moutons ont plus d'un an. Ils remplissent ainsi la condition d'âge des quatre écoles : un an révolu pour les malikites et les chaféites, six mois pour les hanbalites, et pour les hanafites si l'animal paraît avoir un an.",
  },
  {
    q: "Où a lieu le sacrifice, et vais-je recevoir la viande ?",
    a: "Le sacrifice a lieu à Madagascar. Vous ne recevez pas de viande : elle est entièrement distribuée sur place, à des familles dans le besoin. Vous recevez la vidéo nominative de votre sacrifice par email.",
  },
  {
    q: "Comment reçois-je la preuve vidéo ?",
    a: "Vous recevez votre vidéo nominative par email une fois le sacrifice accompli, et sur WhatsApp quand c'est possible — nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone et les imprévus sur place. La vidéo montre le sacrifice de votre mouton spécifiquement. Vérifiez bien votre adresse email lors de la commande, et pensez à regarder dans vos courriers indésirables. Vous pouvez aussi retrouver votre vidéo sur la page « Ma vidéo ».",
  },
  {
    q: "Et si je ne reçois pas ma vidéo ?",
    a: `Nous vous remboursons intégralement. Si votre vidéo n'est toujours pas disponible le ${aidDateFr(VIDEO_GUARANTEE_DAYS)}, soit ${VIDEO_GUARANTEE_DAYS} jours après l'Aïd, écrivez-nous à support@qurbaniya.fr. Pour une commande de plusieurs moutons, nous remboursons chaque mouton dont la vidéo manque. Pensez d'abord à regarder vos courriers indésirables et la page « Ma vidéo ».`,
  },
  {
    q: "Puis-je commander pour quelqu'un d'autre ?",
    a: "Absolument. Lors de la commande, vous indiquez le nom de la personne pour laquelle le sacrifice est effectué (niyyah). Vous pouvez commander pour vous-même, votre famille, ou en sadaqa.",
  },
  {
    q: "Quels sont les moyens de paiement acceptés ?",
    a: "Carte bancaire (Visa, Mastercard), Apple Pay ou Google Pay. Le paiement est sécurisé par Stripe.",
  },
  {
    q: "Que devient la viande après le sacrifice ?",
    a: "La viande est distribuée aux familles nécessiteuses sur place, conformément à la tradition islamique. Chaque mouton permet de nourrir jusqu'à 30 personnes, soit environ 5 familles.",
  },
  {
    q: "Puis-je annuler ma commande ?",
    a: "Oui, tant que le sacrifice n'a pas encore été effectué. Contactez-nous au plus vite par email à support@qurbaniya.fr ou WhatsApp et nous procédons au remboursement intégral. Une fois le mouton sacrifié le jour de l'Aïd, l'annulation n'est plus possible.",
  },
  {
    q: "Et si je change d'avis ?",
    a: `Pas de souci. Tant que le sacrifice n'a pas eu lieu, contactez-nous à support@qurbaniya.fr et nous trouvons une solution (modification d'intention/de niyyah, remboursement, report sur ${NEXT_AID_YEAR}).`,
  },
  {
    q: "Comment être sûr que mon sacrifice est bien fait ?",
    a: "Le sacrifice est effectué par un cheikh diplômé en sciences islamiques, selon les règles strictes de la Sunnah. Vous recevez une vidéo nominative montrant l'intégralité du processus.",
  },
  {
    q: "Dois-je éviter de me raser ou couper mes ongles avant le sacrifice ?",
    a: "Selon le hadith rapporté par Muslim (d'Oumm Salama), celui qui souhaite faire un sacrifice doit s'abstenir de couper ses cheveux et ses ongles à partir du 1er Dhul Hijjah, jusqu'à ce que son sacrifice soit effectué. Concrètement : dès que vous recevez votre vidéo nominative (signe que le sacrifice a été accompli en votre nom), vous pouvez vous raser/couper en toute tranquillité. Cette abstention est fortement recommandée (mustahabb) selon les écoles malikite/hanafite/shafi'ite, et obligatoire selon l'école hanbalite. Pour une réponse selon votre madhhab spécifique, nous vous invitons à consulter un cheikh de référence.",
  },
  {
    q: "Mon mouton sur la vidéo ressemble à une chèvre, est-ce normal ?",
    a: "Oui, c'est tout à fait normal. Nos sacrifices sont effectués à Madagascar par notre cheikh, où la race ovine locale est une race tropicale à pelage très court — contrairement aux moutons européens type Mérinos avec leur grosse toison de laine. Cette race tropicale (présente également en Afrique de l'Ouest, au Maghreb pour le Mouloud) peut visuellement ressembler à une chèvre pour un œil habitué aux moutons à laine épaisse. Mais ce sont bien des ovins : queue qui pend vers le bas, absence de barbiche caractéristique, morphologie ovine confirmée. Religieusement, votre sacrifice est conforme à la Sunnah — toutes les écoles islamiques reconnaissent les ovins de toutes races comme animal valide pour le qurbani.",
  },
  {
    q: "Quand vais-je recevoir ma vidéo ?",
    a: "Nous faisons notre maximum pour que votre sacrifice et votre vidéo nominative soient réalisés le jour de l'Aïd. Selon la zone du village où nous intervenons et les imprévus rencontrés sur place, cela peut toutefois prendre jusqu'aux 3 jours de l'Aïd (les jours de Tashriq), période durant laquelle le sacrifice reste pleinement valide. Dès que vous recevez votre vidéo, c'est le signe que votre sacrifice a bien été accompli en votre nom.",
  },
  {
    q: "Puis-je commander pour plusieurs personnes ?",
    a: `Oui. Une seule commande peut contenir jusqu'à ${MAX_QUANTITY_PER_ORDER} moutons, chacun au nom de la personne de votre choix. Chaque sacrifice est filmé individuellement.`,
  },
  {
    q: `Quand réserver pour l'Aïd ${AID_YEAR} ?`,
    a: `Ouverture des réservations : le ${BOOKING_START_LABEL}. Clôture : ${ORDER_CUTOFF_LABEL}, dans la limite des moutons disponibles.`,
  },
  {
    q: `Quelle est la date de l'Aïd al-Adha ${AID_YEAR} ?`,
    a: `L'Aïd al-Adha ${AID_YEAR} est prévu le ${AID_DATE_FULL}, une date à confirmer selon l'observation de la lune. Il est suivi de 3 jours de tachriq, les ${TASHRIQ_DAYS_LABEL}.`,
  },
  {
    q: "Quel est le prix d'un sacrifice en ligne ?",
    a: `${PRICE_AMOUNT} € par mouton. Ce prix comprend le mouton, le sacrifice, la vidéo nominative et la distribution de la viande.`,
  },
  {
    q: "Est-ce obligatoire de sacrifier pour l'Aïd ?",
    a: "Selon l'école hanafite, c'est obligatoire (wajib) pour celui qui en a les moyens. Selon les écoles malikite, chafiite et hanbalite, c'est une sunna fortement recommandée (sunnah mu'akkadah).",
  },
];
