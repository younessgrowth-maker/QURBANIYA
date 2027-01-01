// Textes anglais du parcours client : accueil, commande, confirmation, suivi.
// Clé = texte français exact, tel qu'écrit dans le composant. Changer un texte
// français oblige à changer sa clé ici : la compilation le signale.
// Emails : lib/messages/emails-en.ts. FAQ : lib/faq-en.ts.
export const EN = {
  // ─── Communs ─────────────────────────────────────────────────────────
  "Fermer": "Close",
  "{price}€": "€{price}",
  "Aïd {year}": "Eid {year}",
  "Aïd {year} :": "Eid {year}:",
  "Aïd al-Adha {year}": "Eid al-Adha {year}",
  "Paiement sécurisé": "Secure payment",
  "Vidéo garantie": "Video guaranteed",
  "Vidéo reçue ou commande remboursée": "Video received or your money back",
  "Liste d'attente": "Waiting list",
  "Liste d'attente {year}": "{year} waiting list",
  "Liste d'attente Aïd {year}": "Eid {year} waiting list",
  "Réserver": "Order",
  "Réserver mon sacrifice — {price}€": "Order my qurbani — €{price}",
  "Cheikh Chamsouddin": "Sheikh Chamsouddin",
  "Ambassadeur Qurbaniya": "Qurbaniya ambassador",
  "{rating} sur 5 étoiles": "{rating} out of 5 stars",

  // ─── Données structurées (Google) ────────────────────────────────────
  "Sacrifice Aïd {year}": "Eid {year} qurbani",
  "Sacrifice Aïd al-Adha {year} — Mouton avec vidéo nominative":
    "Eid al-Adha {year} qurbani: sheep with a video in your name",
  "Mouton sacrifié en votre nom lors de l'Aïd al-Adha {year}, conforme à la Sounnah. Vidéo nominative envoyée par email. Viande distribuée aux nécessiteux.":
    "A sheep sacrificed in your name for Eid al-Adha {year}, in line with the Sunnah. Video with your name sent by email. Meat given to families in need.",
  "Guides de l'Aïd al-Adha": "Eid al-Adha guides",
  "Voir tous les guides": "See all guides",

  // ─── Date de l'Aïd, ouverture, stock ─────────────────────────────────
  "Ouverture le {date}": "Opens on {date}",
  "Ouverture prochaine": "Opening soon",
  "{opening} des réservations pour l'Aïd al-Adha {year}. Inscrivez-vous sur la liste d'attente pour être prévenu(e) dès l'ouverture.":
    "Orders for Eid al-Adha {year}: {opening}. Join the waiting list and we will email you as soon as orders open.",
  "Réservations clôturées": "Orders closed",
  "Les réservations pour l'Aïd al-Adha sont clôturées. Inscrivez-vous pour être averti de l'ouverture de l'édition suivante.":
    "Orders for Eid al-Adha are closed. Leave your email to hear when the next edition opens.",
  "Dernières heures pour réserver": "Last hours to order",
  "Dernière ligne droite · {days}j": "Final days · {days}d left",
  "Les dernières réservations ferment dans les prochains jours — ne tardez pas pour accomplir votre sacrifice en toute sérénité.":
    "Orders close in the next few days. Order now to have your sacrifice done with peace of mind.",
  "Moins de 2 semaines · {days}j": "Under 2 weeks · {days}d left",
  "Il vous reste moins de deux semaines pour réserver — sécurisez votre sacrifice avant la clôture.":
    "You have less than two weeks left to order. Secure your sacrifice before orders close.",
  "Plus que {days} jours avant l'Aïd": "Only {days} days until Eid",
  "L'Aïd approche : réservez dès maintenant pour garantir votre sacrifice et recevoir votre preuve vidéo.":
    "Eid is near: order now to secure your sacrifice and receive your video proof.",
  "Aïd dans {days} jours · Réservez": "Eid in {days} days · Order now",
  "L'Aïd approche et le nombre de moutons est limité. Anticipez votre sacrifice pour éviter la dernière minute.":
    "Eid is near and the number of sheep is limited. Plan ahead and avoid the last-minute rush.",
  "Aïd al-Adha · {date}": "Eid al-Adha · {date}",
  "Anticipez votre sacrifice de l'Aïd al-Adha {year} : réservez dès maintenant et confiez-nous l'essentiel en toute sérénité.":
    "Plan ahead for Eid al-Adha {year}: order now and leave the rest to us, with peace of mind.",
  "Complet": "Sold out",
  "Dernières places disponibles": "Last places available",
  "Plus des trois quarts des places sont réservées": "More than three quarters of the places are taken",
  "Plus de la moitié des places sont réservées": "More than half of the places are taken",
  "Réservations ouvertes": "Orders are open",
  "Stock épuisé": "Sold out",
  "AUJOURD'HUI": "TODAY",
  "Avant l'Aïd": "Until Eid",
  "{days}j {hours}h": "{days}d {hours}h",
  "Aïd aujourd'hui": "Eid is today",
  "Aïd dans {hours}h": "Eid in {hours}h",
  "Aïd dans {days}j {hours}h": "Eid in {days}d {hours}h",
  "Aïd dans {days} jours": "Eid in {days} days",
  "Aïd dans {days} jour": "Eid in {days} day",
  "j": "d",
  "avant l'Aïd": "until Eid",
  "jours": "days",
  "heures": "hours",
  "min": "min",
  "sec": "sec",
  "Nombre de moutons limité · commandes ouvertes jusqu'au jour de l'Aïd":
    "Limited number of sheep · orders open until Eid day",
  "Temps restant avant l'Aïd al-Adha": "Time left until Eid al-Adha",

  // ─── Accueil : accroche ──────────────────────────────────────────────
  "Familles de Madagascar avec leur part de viande, distribution de l'Aïd 2026":
    "Families in Madagascar with their share of meat, Eid 2026 distribution",
  "Aïd el-Kébir {date}": "Eid al-Adha {date}",
  "Déléguez votre": "Entrust your",
  "sacrifice": "qurbani",
  "en toute confiance": "with complete trust",
  "Confiez votre qurban à notre cheikh diplômé. Sacrifice conforme à la Sunnah, filmé et envoyé en preuve vidéo par email. {price}\u00a0€ tout compris, viande distribuée aux familles.":
    "Wherever you live, our qualified sheikh performs your qurbani in Madagascar, in line with the Sunnah. It is filmed and the video is emailed to you. €{price} all included, meat given to families in need.",
  "Conforme à la Sunnah": "In line with the Sunnah",
  "Preuve vidéo par email": "Video proof by email",
  "Cheikh diplômé": "Qualified sheikh",
  "LISTE D'ATTENTE {year}": "{year} WAITING LIST",
  "RÉSERVER MON SACRIFICE — {price}€": "ORDER MY QURBANI — €{price}",
  "Comment ça marche": "How it works",
  "Distribution de l'Aïd 2026, Madagascar": "Eid 2026 distribution, Madagascar",
  "Paiement 100% sécurisé": "100% secure payment",
  "Stripe · Données protégées": "Stripe · Protected data",
  "Vidéo nominative": "Video with your name",
  "Reçue par email, à votre nom": "Sent by email, in your name",
  "Cheikh Chamsouddin · Sunnah": "Sheikh Chamsouddin · Sunnah",
  "+{count} sacrifices par notre équipe": "{count}+ sacrifices by our team",
  "{rating}/5 sur Google ({count} avis)": "{rating}/5 on Google ({count} reviews)",
  "Sécurisez votre sacrifice": "Secure your sacrifice",

  // ─── Accueil : étapes ────────────────────────────────────────────────
  "VOUS COMMANDEZ": "YOU ORDER",
  "De 1 à {max} moutons par commande": "1 to {max} sheep per order",
  "Indiquez un nom pour chaque sacrifice": "Give a name for each sacrifice",
  "ON PRÉPARE": "WE PREPARE",
  "Votre mouton est réservé": "Your sheep is set aside",
  "Élevé en plein air": "Raised outdoors",
  "Sélectionné avec soin": "Carefully selected",
  "LE SACRIFICE": "THE SACRIFICE",
  "Sacrifice conforme à la Sunnah": "Done in line with the Sunnah",
  "Par notre cheikh diplômé": "By our qualified sheikh",
  "Filmé en votre nom": "Filmed in your name",
  "VOUS RECEVEZ": "YOU RECEIVE",
  "Au nom que vous avez indiqué": "With the name you gave us",
  "Envoyée par email": "Sent by email",
  "4 ÉTAPES, C'EST TOUT": "4 STEPS, THAT'S ALL",
  "C'EST TOUT": "THAT'S ALL",
  "Un processus simple, transparent et conforme.": "Simple, transparent and compliant.",
  "Commencer maintenant — {price}€": "Start now — €{price}",
  "Moins de 2 minutes pour réserver votre sacrifice.": "Ordering takes less than 2 minutes.",

  // ─── Accueil : Madagascar et avis ────────────────────────────────────
  "Preuve terrain": "On the ground",
  "Nos moutons,": "Our sheep,",
  "à Madagascar": "in Madagascar",
  "Notre collaborateur sur place, au milieu du troupeau préparé pour l'Aïd 2026. Chaque animal est nominatif — votre commande = votre mouton.":
    "Our colleague on site, among the flock prepared for Eid 2026. Each animal is assigned to one name: your order is your sheep.",
  "Tananarive, Madagascar": "Antananarivo, Madagascar",
  "Lancer la vidéo : nos moutons à Madagascar": "Play the video: our sheep in Madagascar",
  "Notre collaborateur au milieu du troupeau de moutons à Madagascar":
    "Our colleague among the flock of sheep in Madagascar",
  "Vidéo prise sur place — durée 55 secondes": "Filmed on site — 55 seconds",
  "AVIS GOOGLE DE NOS CLIENTS": "GOOGLE REVIEWS FROM OUR CUSTOMERS",
  "Toutes les voix de la communauté qui nous a fait confiance":
    "From the community that has trusted us. Reviews are shown in French, as they were written.",
  "{count} avis Google": "{count} Google reviews",
  "Avis Google": "Google reviews",
  "Une sélection d'avis publiés sur notre fiche Google publique, reproduits sans modification. Tous les avis sont consultables sur Google.":
    "A selection of reviews from our public Google page, reproduced unchanged. All reviews can be read on Google.",
  "Voir tous nos avis Google": "See all our Google reviews",
  "Laisser un avis": "Leave a review",

  // ─── Accueil : offre ─────────────────────────────────────────────────
  "Mouton de plus d'un an, conforme aux critères islamiques": "A sheep over one year old that meets the Islamic criteria",
  "Sacrifice effectué par notre cheikh pendant les jours de l'Aïd":
    "Sacrifice performed by our sheikh during the days of Eid",
  "Preuve vidéo nominative envoyée par email": "Video proof with your name, sent by email",
  "Distribution de la viande aux familles dans le besoin": "Meat distributed to families in need",
  "Reçu numérique de votre sacrifice": "Digital receipt for your sacrifice",
  "VOTRE SACRIFICE COMPLET": "YOUR COMPLETE QURBANI",
  "COMPLET": "COMPLETE",
  "Tout est inclus. Aucune surprise.": "Everything is included. No surprises.",
  "Offre Aïd el-Kébir {year}": "Eid al-Adha {year}",
  "Par mouton · Tout inclus · TVA incluse": "Per sheep · All included · VAT included",
  "Jusqu'à {max} moutons par commande, chacun à son nom et avec sa vidéo":
    "Up to {max} sheep per order, each with its own name and its own video",
  "S'INSCRIRE À LA LISTE D'ATTENTE {year}": "JOIN THE {year} WAITING LIST",
  "RÉSERVER MON SACRIFICE MAINTENANT": "ORDER MY QURBANI NOW",

  // ─── Accueil : cheikh ────────────────────────────────────────────────
  "Cheikh Chamsouddin, ambassadeur Qurbaniya": "Sheikh Chamsouddin, Qurbaniya ambassador",
  "Notre ambassadeur": "Our ambassador",
  "CHEIKH CHAMSOUDDIN, <b>VOTRE GARANT</b> DE CONFIANCE":
    "SHEIKH CHAMSOUDDIN, <b>YOUR GUARANTOR</b> OF TRUST",
  "Cheikh Chamsouddin accompagne Qurbaniya en tant qu'ambassadeur. Fort de sa formation en sciences islamiques, il veille à ce que chaque sacrifice soit nominatif, accompli selon les conditions de la Sunnah, et filmé pour que vous receviez la preuve vidéo.":
    "Sheikh Chamsouddin supports Qurbaniya as its ambassador. Trained in Islamic sciences, he makes sure that each sacrifice is done in the customer's name, meets the conditions of the Sunnah, and is filmed so that you receive the video proof.",
  "Formation Charia": "Sharia training",
  "Sacrifice nominatif": "Sacrifice in your name",
  "Je recommande Qurbaniya à la communauté musulmane de France : un sacrifice conforme à la Sunnah, transparent, et accompli comme si vous étiez présent.":
    "I recommend Qurbaniya to the Muslim community in France: a sacrifice in line with the Sunnah, transparent, and done as if you were there.",
  "Confier mon sacrifice au cheikh — {price}€": "Entrust my qurbani to the sheikh — €{price}",
  "Message audio": "Audio message",
  "Écoutez": "Listen to",
  "1 minute 42 — notre ambassadeur explique le service en quelques mots":
    "1 minute 42, in French with English subtitles: our ambassador explains the service",
  "Ambassadeur · Conformité Sounnah": "Ambassador · Sunnah compliance",
  "« Je m'assure personnellement que chaque sacrifice est accompli avec votre intention, dans le respect total de la Sounnah… »":
    "“I personally make sure that each sacrifice is done with your intention, in full respect of the Sunnah…”",
  "Pause": "Pause",
  "Lecture": "Play",
  "Progression audio": "Audio progress",
  "Activer le son": "Unmute",
  "Couper le son": "Mute",
  "Message enregistré pour la communauté musulmane francophone":
    "Recorded in French for the French-speaking Muslim community",

  // ─── Accueil : FAQ et fin de page ────────────────────────────────────
  "QUESTIONS FRÉQUENTES": "FREQUENTLY ASKED QUESTIONS",
  "FRÉQUENTES": "QUESTIONS",
  "Tout ce que vous devez savoir avant de commander.": "Everything you need to know before you order.",
  "Une autre question ? Écrivez-nous sur WhatsApp →": "Another question? Message us on WhatsApp →",
  "Ne manquez pas": "Don't miss",
  "votre sacrifice": "your qurbani",
  "soyez prévenu de l'ouverture": "hear when orders open",
  "Les réservations ouvrent le {date}, à {price} € tout inclus. Laissez votre email : nous vous prévenons dès l'ouverture.":
    "Orders open on {date}, at €{price} all included. Leave your email and we will write to you when they open.",
  "Le nombre de moutons est limité. Laissez votre email : nous vous prévenons dès l'ouverture des réservations.":
    "The number of sheep is limited. Leave your email and we will write to you when orders open.",
  "Le nombre de moutons est limité. Réservez maintenant pour être sûr d'avoir le vôtre le jour J.":
    "The number of sheep is limited. Order now to be sure of yours on the day.",

  // ─── Éléments flottants ──────────────────────────────────────────────
  "Complet pour {year}": "Sold out for {year}",
  "Aïd {year} : clos": "Eid {year}: closed",
  "Bientôt ouvert": "Opening soon",
  "Dernières places": "Last places",
  "Sacrifice à": "Qurbani for",
  "M'inscrire →": "Join →",
  "Réserver →": "Order →",
  "Une question ?": "Any questions?",
  "blog": "blog",
  "FAQ": "FAQ",
  "Une question ? Écrivez-nous sur WhatsApp": "Any questions? Message us on WhatsApp",
  "Contacter sur WhatsApp": "Contact us on WhatsApp",
  "Ne partez pas sans votre sacrifice": "Don't leave without your qurbani",
  "Réserver maintenant →": "Order now →",
  "Service en activité depuis {year} · Vidéo nominative garantie":
    "In service since {year} · Video with your name guaranteed",
  "Chaque sacrifice est filmé et envoyé par email": "Every sacrifice is filmed and sent by email",
  "Sacrifice conforme à la Sunnah, effectué par un cheikh diplômé":
    "Done in line with the Sunnah by a qualified sheikh",
  "Confiez votre sacrifice, concentrez-vous sur la spiritualité":
    "Entrust your sacrifice, focus on your worship",
  "il y a {n} min": "{n} min ago",
  "il y a {n}h": "{n}h ago",
  "vient de réserver son sacrifice": "has just ordered a qurbani",

  // ─── Commande : page et liste d'attente ──────────────────────────────
  "Commander": "Order",
  "Commander mon sacrifice": "Order my qurbani",
  "RÉSERVATIONS <b>AÏD {year} COMPLÈTES</b>": "EID {year} ORDERS: <b>SOLD OUT</b>",
  "COMMANDER MON MOUTON <b>POUR L'AÏD {year}</b>": "ORDER MY QURBANI <b>FOR EID {year}</b>",
  "RÉSERVATIONS <b>AÏD {year} CLOSES</b>": "EID {year} ORDERS: <b>CLOSED</b>",
  "Toutes les places sont prises. Une réservation peut se libérer — inscrivez-vous sur la liste d'attente ci-dessous.":
    "All places are taken. One may become free: join the waiting list below.",
  "Aïd prévu le <b>{date}</b>. Vidéo nominative par email, viande aux nécessiteux. <b>{price}€ tout inclus.</b>":
    "Eid is expected on <b>{date}</b>. Video with your name by email, meat given to families in need. <b>€{price} all included.</b>",
  "L'Aïd al-Adha {year} est passé. Les commandes pour l'édition {next} ouvriront en début d'année prochaine.":
    "Eid al-Adha {year} is over. Orders for {next} will open early next year.",
  "Avis de nos clients": "Customer reviews",
  "Ils nous ont fait confiance": "They trusted us",
  "Ils nous ont fait confiance pour leur sacrifice": "They trusted us with their sacrifice (reviews in French)",
  "Complet — liste d'attente": "Sold out — waiting list",
  "Réservations complètes pour l'Aïd al-Adha {year}": "Sold out for Eid al-Adha {year}",
  "Inscrivez-vous sur la liste d'attente — une place peut se libérer":
    "Join the waiting list: a place may become free",
  "Clôture des commandes : {date}": "Orders close: {date}",
  "Vous êtes inscrit(e) pour l’Aïd {year}": "You are on the list for Eid {year}",
  "Vous êtes sur la liste d’attente": "You are on the waiting list",
  "Nous vous écrivons <b>dès que les réservations Aïd {year} ouvriront</b>, en priorité aux personnes inscrites.":
    "We will write to you <b>as soon as orders for Eid {year} open</b>. People on the list come first.",
  "D'ici là, gardez un œil sur votre boîte mail. Aucune relance entre temps.":
    "Until then, keep an eye on your inbox. We won't send you anything else in the meantime.",
  "Nous vous écrivons par email <b>dès qu'une place se libère</b>. Notre fournisseur peut débloquer du stock supplémentaire jusqu'à la veille de l'Aïd.":
    "We will email you <b>as soon as a place becomes free</b>. Our supplier may release more sheep up to the day before Eid.",
  "Pour augmenter vos chances, contactez-nous aussi sur WhatsApp — la priorité va aux personnes que nous avons en direct.":
    "To improve your chances, message us on WhatsApp too: people we can reach directly come first.",
  "Salam, je suis sur la liste d'attente Aïd {year}, prévenez-moi en priorité si une place se libère 🙏":
    "Salam, I am on the Eid {year} waiting list. Please let me know first if a place becomes free 🙏",
  "Me prévenir sur WhatsApp": "Tell me on WhatsApp",
  "Les réservations Aïd {year} sont closes": "Orders for Eid {year} are closed",
  "Réservations complètes pour l’Aïd {year}": "Sold out for Eid {year}",
  "L'Aïd al-Adha {year} est passé. Les commandes pour l'<b>édition {next}</b> ouvriront en début d'année prochaine. Inscrivez-vous ci-dessous pour être prévenu(e) en priorité dès l'ouverture.":
    "Eid al-Adha {year} is over. Orders for <b>{next}</b> will open early next year. Sign up below to be among the first to know.",
  "Tous les moutons disponibles ont été réservés. <b>Une place peut se libérer</b> (annulation, stock supplémentaire débloqué par notre fournisseur). Inscrivez-vous sur la liste d'attente, nous vous écrivons dès qu'une réservation est de nouveau possible.":
    "All available sheep have been ordered. <b>A place may become free</b> (a cancellation, or more sheep from our supplier). Join the waiting list and we will write to you as soon as you can order again.",
  "Prénom": "First name",
  "Email": "Email",
  "vous@email.com": "you@email.com",
  "Téléphone": "Phone",
  "(optionnel — WhatsApp pour priorité)": "(optional, WhatsApp gives you priority)",
  "(optionnel)": "(optional)",
  "06 12 34 56 78": "+44 7700 900123",
  "Inscription…": "Signing up…",
  "M'inscrire sur la liste d'attente": "Join the waiting list",
  "Une question ? Contactez-nous directement :": "Any questions? Contact us directly:",
  "Salam, je voudrais des nouvelles concernant la liste d'attente Aïd {year}":
    "Salam, I have a question about the Eid {year} waiting list",
  "Prénom et email obligatoires.": "Please enter your first name and email.",
  "Vérifiez votre prénom et votre email.": "Please check your first name and email.",
  "Trop de tentatives. Réessayez dans quelques minutes.": "Too many attempts. Please try again in a few minutes.",
  "Erreur d'enregistrement. Réessayez dans quelques instants.": "We could not save this. Please try again in a moment.",
  "Erreur d'enregistrement. Réessayez.": "We could not save this. Please try again.",
  "Erreur serveur.": "Something went wrong on our side. Please try again.",
  "Erreur réseau. Réessayez dans quelques instants.": "Network error. Please try again in a moment.",

  // ─── Commande : formulaire ───────────────────────────────────────────
  "Famille {name}": "{name} family",
  "Votre paiement n'a pas été effectué": "Your payment did not go through",
  "Rien n'a été débité. Vérifiez vos informations ci-dessous, puis reprenez quand vous le souhaitez. Si votre carte a été refusée, vérifiez son plafond de paiement auprès de votre banque ou essayez une autre carte.":
    "You have not been charged. Check your details below and try again whenever you like. If your card was declined, check its limit with your bank or try another card.",
  "Vos informations": "Your details",
  "Nom": "Last name",
  "Mohamed": "Mohamed",
  "Ben Ali": "Ben Ali",
  "Votre vidéo sera envoyée à cette adresse": "We will send your video to this address",
  "votre@email.com": "you@email.com",
  "Pour vous joindre si besoin au sujet de votre commande":
    "In case we need to reach you about your order",
  "Où voulez-vous recevoir votre vidéo ?":
    "Where would you like to receive your video?",
  "Par email et sur WhatsApp":
    "By email and on WhatsApp",
  "Par email seulement":
    "By email only",
  "WhatsApp : au numéro ci-dessus, si possible, et uniquement pour cette commande.":
    "WhatsApp: to the number above, if possible, and for this order only.",
  "Envoyez-moi aussi ma vidéo sur WhatsApp, à ce numéro, si possible":
    "Also send me my video on WhatsApp, to this number, if possible",
  "Facultatif. Uniquement pour cette commande, jamais de publicité.":
    "Optional. For this order only, never for advertising.",
  "+33 6 12 34 56 78": "+44 7700 900123",
  "Nombre de sacrifices": "Number of sacrifices",
  "Chaque sacrifice a sa propre intention, son nom et sa vidéo.":
    "Each sacrifice has its own intention, its own name and its own video.",
  "Un sacrifice": "One sacrifice",
  "Pour vous ou un proche": "For you or a loved one",
  "Deux sacrifices": "Two sacrifices",
  "Vous et un proche": "You and a loved one",
  "Trois sacrifices": "Three sacrifices",
  "Vous et deux proches": "You and two loved ones",
  "Cinq sacrifices": "Five sacrifices",
  "Autre quantité (notamment 4 sacrifices)": "Another number (such as 4 sacrifices)",
  "{n} sacrifices": "{n} sacrifices",
  "{n} sacrifice": "{n} sacrifice",
  "Au-delà de 5,": "For more than 5,",
  "Bonjour, je souhaite réserver plus de 5 sacrifices": "Hello, I would like to order more than 5 sacrifices",
  "contactez-nous sur WhatsApp": "message us on WhatsApp",
  "Votre {nth} sacrifice": "Your {nth} sacrifice",
  "Votre sacrifice": "Your sacrifice",
  "Intention": "Intention",
  "Pour moi": "For myself",
  "Ma famille": "My family",
  "En sadaqa": "As sadaqah",
  "Nom prononcé lors du sacrifice": "Name said at the sacrifice",
  "Nom prononcé pour votre famille": "Name said for your family",
  "Prénom du proche, vivant ou défunt": "Name of your loved one, living or deceased",
  "Prénom prononcé lors du sacrifice": "First name said at the sacrifice",
  "Le sacrifice est accompli à ce nom.": "The sacrifice is done in this name.",
  "Le sacrifice est accompli à ce nom. Modifiez-le si besoin.":
    "The sacrifice is done in this name. Change it if you need to.",
  "Ex : Fatima": "E.g. Fatima",
  "Ex : Famille Ben Ali": "E.g. Ben Ali family",
  "Prénom du proche / défunt": "Name of your loved one",
  "Votre prénom": "Your first name",
  "J'offre ce sacrifice en cadeau": "This sacrifice is a gift",
  "Ajoutez un message et prévenez votre proche par email": "Add a message and let them know by email",
  "Nom du bénéficiaire": "Recipient's name",
  "Prénom et nom du bénéficiaire": "Recipient's first and last name",
  "Message personnalisé": "Personal message",
  "Apparaîtra sur la confirmation envoyée au bénéficiaire (max. 500 caractères)":
    "Shown in the email sent to the recipient (500 characters max.)",
  "Un petit message pour accompagner le cadeau...": "A few words to go with your gift...",
  "Envoyer la confirmation et la vidéo au bénéficiaire par email":
    "Email the confirmation and the video to the recipient",
  "Email du bénéficiaire": "Recipient's email",
  "email@du.beneficiaire": "their@email.com",
  "Vous avez parrainé un proche en {year} ? Utiliser votre avoir": "Referred a friend in {year}? Use your credit",
  "Votre code de parrainage {year}": "Your {year} referral code",
  "6 caractères. Avoir de {price}€ si l'un de vos proches a commandé avec votre code en {year}, avec l'adresse email de votre commande.":
    "6 characters. €{price} credit if a friend ordered with your code in {year}. Use the email address of your own order.",
  "Avoir de {price}€ appliqué. Merci d'avoir fait connaître Qurbaniya.":
    "€{price} credit applied. Thank you for telling people about Qurbaniya.",
  "Ce code n'est pas rattaché à cette adresse email. Utilisez l'adresse de votre commande 2026.":
    "This code does not match this email address. Use the address of your 2026 order.",
  "Ce code ne donne pas droit à un avoir.": "This code does not give a credit.",
  "Votre avoir a déjà été utilisé.": "Your credit has already been used.",
  "Vérification impossible pour le moment, réessayez dans quelques minutes.":
    "We cannot check this code right now. Please try again in a few minutes.",
  "Code inconnu, vérifiez l'orthographe.": "Unknown code. Please check the spelling.",
  "Paiement": "Payment",
  "Carte bancaire": "Bank card",
  "Visa, Mastercard, Apple Pay ou Google Pay, via Stripe":
    "Visa, Mastercard, Apple Pay or Google Pay, through Stripe. You pay in euros, or in your own currency where available.",
  "Total · {n} moutons à {price}€": "Total · {n} sheep at €{price}",
  "Total": "Total",
  "avoir de {price}€": "€{price} credit",
  "Réservations complètes": "Sold out",
  "Commande non enregistrée": "Your order was not placed",
  "Rechargez la page pour vous inscrire sur la liste d'attente — nous vous prévenons dès qu'une place se libère.":
    "Reload the page to join the waiting list. We will write to you as soon as a place becomes free.",
  "Redirection en cours...": "Taking you to payment...",
  "FINALISER MA COMMANDE — {price}€": "COMPLETE MY ORDER — €{price}",
  "En validant votre commande, vous acceptez nos": "By placing your order, you accept our",
  "conditions générales de vente": "terms of sale (in French)",
  "et notre": "and our",
  "politique de confidentialité": "privacy policy (in French)",
  "Votre commande": "Your order",
  "{n} moutons": "{n} sheep",
  "Mouton": "Sheep",
  "Avoir": "Credit",
  "Une vidéo par sacrifice": "One video per sacrifice",

  // ─── Commande : validation (lib/validations.ts, via t.loose) ─────────
  "Prénom requis (min. 2 caractères)": "Please enter your first name (at least 2 characters)",
  "Prénom trop long": "This first name is too long",
  "Nom requis (min. 2 caractères)": "Please enter your last name (at least 2 characters)",
  "Nom trop long": "This name is too long",
  "Email invalide": "Please enter a valid email address",
  "Téléphone requis, pour vous joindre si besoin": "Please enter a phone number, in case we need to reach you",
  "Format invalide (chiffres, +, espaces, tirets uniquement)":
    "Invalid format (digits, +, spaces and hyphens only)",
  "Numéro invalide (au moins 9 chiffres)": "Invalid number (at least 9 digits)",
  "Au moins 1 sacrifice requis": "Choose at least 1 sacrifice",
  "Maximum 5 sacrifices par commande — contactez-nous via WhatsApp pour davantage":
    "5 sacrifices at most per order. Message us on WhatsApp for more",
  "Maximum 5 sacrifices": "5 sacrifices at most",
  "Indiquez le nom pour ce sacrifice": "Please enter the name for this sacrifice",
  "Nom trop long (max. 80 caractères)": "This name is too long (80 characters max.)",
  "Veuillez choisir une intention": "Please choose an intention",
  "Message trop long (max. 500 caractères)": "This message is too long (500 characters max.)",
  "Email destinataire invalide": "Please enter a valid email address for the recipient",
  "Code invalide (6 caractères)": "Invalid code (6 characters)",
  "Nom du bénéficiaire requis pour un cadeau": "Please enter the recipient's name",
  "Email du bénéficiaire requis pour l'envoi automatique": "Please enter the recipient's email",

  // ─── Commande : réponses de /api/orders et page Stripe ───────────────
  "Les réservations pour l'Aïd al-Adha {year} ne sont pas encore ouvertes. Inscrivez-vous sur la liste d'attente pour être prévenu(e).":
    "Orders for Eid al-Adha {year} are not open yet. Join the waiting list and we will let you know.",
  "Les réservations pour l'Aïd al-Adha {year} sont closes. La prochaine édition ouvrira début {next}.":
    "Orders for Eid al-Adha {year} are closed. The next edition will open in early {next}.",
  "Trop de tentatives en peu de temps. Réessayez dans quelques minutes ou contactez-nous sur WhatsApp.":
    "Too many attempts in a short time. Try again in a few minutes or message us on WhatsApp.",
  "Les réservations pour l'Aïd {year} sont complètes. Contactez-nous pour être inscrit sur liste d'attente.":
    "Eid {year} is sold out. Contact us to join the waiting list.",
  "Il ne reste que {left} mouton(s) disponible(s). Vous avez demandé {asked}. Ajustez votre commande ou contactez-nous via WhatsApp.":
    "Sheep still available: {left}. You asked for {asked}. Change your order or message us on WhatsApp.",
  "Impossible d'enregistrer la commande. Réessayez dans quelques instants.":
    "We could not save your order. Please try again in a moment.",
  "Erreur lors de la création de la commande.": "We could not create your order. Please check your details and try again.",
  "Impossible de créer la commande pour le moment. Réessayez dans quelques instants ou contactez-nous.":
    "We cannot create your order right now. Please try again in a moment or contact us.",
  "Erreur réseau pendant l'envoi. Vérifiez votre connexion et réessayez.":
    "Network error. Check your connection and try again.",
  "Avoir parrain {code}": "Referral credit {code}",
  "Sacrifice Mouton — Qurbaniya": "Qurbani, 1 sheep — Qurbaniya",
  "Sacrifice {n} Moutons — Qurbaniya": "Qurbani, {n} sheep — Qurbaniya",
  "Sacrifice au nom de {name} · Aïd el-Kébir {year}": "Sacrifice in the name of {name} · Eid al-Adha {year}",
  "{n} sacrifices · Aïd el-Kébir {year} · noms : {names}": "{n} sacrifices · Eid al-Adha {year} · names: {names}",

  // ─── Confirmation ────────────────────────────────────────────────────
  "Erreur lors de l'envoi. Réessayez plus tard.": "We could not send the email. Please try again later.",
  "Paiement non encore confirmé. Réessayez dans quelques secondes.":
    "Your payment is not confirmed yet. Try again in a few seconds.",
  "Email renvoyé à {email}.": "Email sent again to {email}.",
  "Erreur réseau. Réessayez plus tard.": "Network error. Please try again later.",
  "Nous n'avons pas retrouvé cette commande. Si votre paiement a été débité, contactez-nous à":
    "We could not find this order. If you have been charged, write to us at",
  "Retour à l'accueil": "Back to home",
  "Lien invalide": "Invalid link",
  "Cette page de confirmation n'a pas de référence de commande. Si votre paiement a été débité, contactez-nous à":
    "This confirmation page has no order number. If you have been charged, write to us at",
  "BARAKALLAH <b>FIKOUM</b>": "BARAKALLAHU <b>FEEKUM</b>",
  "Validation": "Validation",
  "Confirmée": "Confirmed",
  "vos {n} sacrifices ont bien été enregistrés.": "your order for {n} sacrifices is confirmed.",
  "votre sacrifice a bien été enregistré.": "your order is confirmed.",
  "Validation du paiement…": "Confirming your payment…",
  "Nous finalisons votre commande, merci de patienter quelques secondes.":
    "We are completing your order. This takes a few seconds.",
  "Validation en cours pour": "Confirming for",
  "Validation plus longue que prévu": "This is taking longer than expected",
  "Certaines banques prennent quelques minutes à valider. Si votre paiement a été débité, contactez-nous via WhatsApp, nous vérifions au plus vite.":
    "Some banks take a few minutes to confirm. If you have been charged, message us on WhatsApp and we will check as soon as possible.",
  "Sacrifice de {n} moutons": "Qurbani, {n} sheep",
  "Sacrifice Mouton": "Qurbani, 1 sheep",
  "Commande": "Order number",
  "Nombre de moutons": "Number of sheep",
  "{nth} sacrifice": "{nth} sacrifice",
  "Pour vous-même": "For yourself",
  "Pour votre famille": "For your family",
  "Année": "Year",
  "Confirmé": "Confirmed",
  "En attente de validation": "Waiting for confirmation",
  "Vos niyyah": "Your niyyahs",
  "Votre niyyah": "Your niyyah",
  "« {name} »": "“{name}”",
  "Qu'Allah les accepte de vous": "May Allah accept them from you",
  "Qu'Allah l'accepte de vous": "May Allah accept it from you",
  "à l'instant": "just now",
  "il y a {n}s": "{n}s ago",
  "Email de confirmation": "Confirmation email",
  "Envoyé à": "Sent to",
  "Pensez à vérifier vos spams — il peut mettre 1 à 2 min à arriver.":
    "Check your spam folder too. It can take 1 to 2 minutes to arrive.",
  "Envoi en cours vers": "Sending to",
  "Nous n'avons pas réussi à envoyer l'email à": "We could not send the email to",
  "Votre commande est bien enregistrée et payée. Vous pouvez relancer l'envoi ci-dessous ou conserver cette page.":
    "Your order is saved and paid. You can send the email again below, or keep this page.",
  "Renvoyer l'email": "Send the email again",
  "Je n'ai pas reçu l'email": "I did not receive the email",
  "Prochaines étapes": "What happens next",
  "Email de confirmation avec le récapitulatif de votre commande": "Confirmation email with a summary of your order",
  "Rappel 7 jours avant le sacrifice": "Reminder 7 days before the sacrifice",
  "Preuve vidéo par email — le jour de l'Aïd, jusqu'à 3 jours selon la zone":
    "Video proof by email: on Eid day, or up to 3 days later depending on the area",
  "Bonjour, mon paiement pour la commande {ref} ne semble pas confirmé. Pouvez-vous vérifier ?":
    "Hello, my payment for order {ref} does not seem to be confirmed. Could you check?",
  "inconnue": "unknown",
  "Que faire maintenant ?": "What to do now",
  "Contactez-nous sur WhatsApp en donnant votre référence, nous vérifions votre paiement manuellement au plus vite.":
    "Message us on WhatsApp with your order number and we will check your payment as soon as possible.",
  "Contacter le support WhatsApp": "Contact us on WhatsApp",
  "SUIVRE MA COMMANDE": "TRACK MY ORDER",
  "Imprimer / Sauvegarder en PDF": "Print / Save as PDF",

  // ─── Suivi et vidéo ──────────────────────────────────────────────────
  "Connexion impossible. Vérifiez votre réseau et réessayez.": "No connection. Check your network and try again.",
  "Email de la commande": "Email used for the order",
  "vous@exemple.com": "you@example.com",
  "Numéro de commande": "Order number",
  "Indiqué sur votre confirmation de commande et dans l'email reçu après paiement.":
    "Shown on your order confirmation and in the email you received after payment.",
  "Recherche…": "Searching…",
  "Voir ma vidéo": "See my video",
  "Voici votre vidéo nominative": "Here is your video",
  "Sacrifice au nom de": "Sacrifice in the name of",
  "Télécharger la vidéo": "Download the video",
  "Les liens de visionnage sont temporaires (2 h). Rechargez la page pour les régénérer si besoin.":
    "These links work for 2 hours. Search again to get new ones.",
  "Votre vidéo n'est pas encore disponible. Voici où en est votre commande":
    "Your video is not ready yet. Here is where your order is",
  "Suivi du sacrifice": "Your qurbani, step by step",
  "Vous recevrez aussi votre vidéo par email dès qu'elle sera prête.":
    "We will also email you the video as soon as it is ready.",
  "Suivi détaillé": "Full tracking",
  "Bonjour, une question sur ma commande {ref}.": "Hello, I have a question about my order {ref}.",
  "Nous écrire": "Message us",
  "Vidéo introuvable": "Order not found",
  "Bonjour, je n'arrive pas à retrouver ma vidéo de sacrifice.": "Hello, I cannot find my qurbani video.",
  "Nous écrire sur WhatsApp": "Message us on WhatsApp",
  "Aucune commande ne correspond à cet email et ce numéro. Vérifiez votre saisie ou contactez-nous sur WhatsApp.":
    "No order matches this email and order number. Check what you typed or message us on WhatsApp.",
  "Erreur technique. Réessayez plus tard.": "Something went wrong on our side. Please try again later.",
  "Erreur lors de la préparation de la vidéo.": "We could not prepare your video. Please try again later.",
  "As-salâmu ʿalaykum {name},": "As-salâmu ʿalaykum {name},",
  "Niyyah": "Niyyah",
  "Référence {ref}": "Order {ref}",
  "Bonjour": "Hello",
  "Voici l'avancement de votre sacrifice pour l'Aïd al-Adha {year}.":
    "Here is where your Eid al-Adha {year} qurbani is.",
  "Montant": "Amount",
  "Statut": "Status",
  "En attente": "Pending",
  "Payée": "Paid",
  "Non aboutie": "Not completed",
  "Remboursée": "Refunded",
  "Une question sur votre commande ?": "Any questions about your order?",
  "Bonjour, j'ai une question concernant ma commande {ref}": "Hello, I have a question about my order {ref}",
  "Consulter la FAQ": "Read the FAQ",
  "Commande reçue": "Order received",
  "Votre commande a bien été enregistrée.": "We have your order.",
  "Commande remboursée": "Order refunded",
  "Votre commande a été annulée et intégralement remboursée sur votre moyen de paiement.":
    "Your order was cancelled and refunded in full to the card you paid with.",
  "Paiement confirmé": "Payment confirmed",
  "Votre paiement a été validé par notre prestataire bancaire.": "Your payment was accepted.",
  "En attente de la confirmation de votre paiement.": "Waiting for your payment to be confirmed.",
  "Sacrifice effectué": "Sacrifice completed",
  "Votre sacrifice a été effectué en votre nom par le cheikh, conformément à la Sounnah.":
    "The sheikh performed your sacrifice in your name, in line with the Sunnah.",
  "Sacrifice prévu le {date}, jour de l'Aïd al-Adha.": "Planned for {date}, the day of Eid al-Adha.",
  "Votre vidéo vous a été envoyée par email. Vous pouvez aussi la retrouver sur la page « Ma vidéo », avec votre email et votre référence de commande.":
    "We emailed you the video. You can also find it on the “My order and video” page with your email and order number.",
  "La vidéo est prête, mise à disposition imminente.": "The video is ready and will be with you very soon.",
  "Disponible une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone et les imprévus sur place.":
    "Available once the sacrifice is done: on Eid day, or up to 3 days later depending on the area and on what happens on site.",
  "Paiement non abouti": "Payment not completed",
  "Votre paiement n'a pas abouti : aucun sacrifice n'est réservé.": "Your payment was not completed, so no sacrifice has been booked.",
  "Paiement en attente": "Payment pending",
  "Sacrifice": "Your sacrifice",
  "Il sera prévu une fois votre paiement confirmé.": "It will be planned once your payment is confirmed.",
  "Les sacrifices ont lieu pendant les jours de l'Aïd. Votre vidéo confirmera que le vôtre a été accompli.": "The sacrifices take place during the days of Eid. Your video will confirm that yours has been done.",
  "Cinq noms différents": "Five different names",
  "Ce nom sera prononcé lors du sacrifice. Pour un cadeau, c'est en général celui de votre proche.": "This name will be said at the sacrifice. For a gift, it is usually your loved one's.",
  "Utiliser « {name} »": "Use “{name}”",
  "Rien n'a été débité. Vous pouvez reprendre votre commande ci-dessous.": "You have not been charged. You can start your order again below.",
  "Cette adresse est la vôtre. Indiquez celle de votre proche, ou décochez l'envoi par email.": "This is your own address. Enter your loved one's, or untick the email option.",
  "Pour votre proche": "For your loved one",
  "Pour mon proche": "For my loved one",
  "Votre vidéo n'est pas encore disponible. Écrivez-nous : nous vérifions votre commande.": "Your video is not available yet. Message us and we will check your order.",
  "Paiement sécurisé par Stripe": "Secure payment with Stripe",
  "Garantie vidéo": "Video guarantee",
  "Sans vidéo {days} jours après l'Aïd, vous êtes remboursé intégralement.":
    "No video {days} days after Eid? We refund you in full.",
  "Remboursement intégral tant que le sacrifice n'a pas eu lieu.": "Full refund as long as the sacrifice has not taken place.",
  "Me prévenir de l'ouverture": "Notify me when orders open",
  "Me prévenir": "Notify me",
  "M'inscrire": "Sign up",
  "Inscription gratuite et sans engagement.": "Free to sign up, no commitment.",
  "Aïd prévu le {date}, sous réserve de confirmation selon l'observation de la lune.": "Eid is expected on {date}, subject to confirmation by moon sighting.",
  "Inscription gratuite et sans engagement. Aucun mouton n'est réservé à cette étape.": "Free, no commitment. No sheep is booked at this stage.",
  "Utilisation de vos données": "How we use your data",
  "MOUTON DE L'AÏD {year} <b>OUVERTURE LE {date}</b>": "EID {year} SHEEP <b>OPENS {date}</b>",
  "MOUTON DE L'AÏD {year} <b>BIENTÔT OUVERT</b>": "EID {year} SHEEP <b>OPENING SOON</b>",
  "Inscrivez-vous": "Sign up",
  "Votre prénom et votre email suffisent.": "Just your first name and email.",
  "Recevez notre email à l'ouverture": "Get our email when orders open",
  "Vous réservez alors votre mouton, {price} €.": "You then order your sheep, €{price}.",
  "Recevez la vidéo à votre nom": "Receive the video with your name",
  "Sacrifice à Madagascar. La viande est donnée aux familles sur place, vous ne la recevez pas.": "The sacrifice is in Madagascar. The meat is given to families there; you do not receive it.",
  "Vidéo de chaque sacrifice par email, à son nom.": "A video of each sacrifice by email, done in its own name.",
} as const;
