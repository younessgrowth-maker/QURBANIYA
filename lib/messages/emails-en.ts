// Emails en anglais (lib/resend.ts) et messages WhatsApp (lib/whatsapp.ts).
// Même principe que lib/messages/en.ts : la clé est le texte français exact.
// Fichier à part, car ces textes ne servent qu'au serveur.
export const EMAILS_EN = {
  // ─── Gabarit ─────────────────────────────────────────────────────────
  "Sacrifice de l'Aïd al-Adha": "Eid al-Adha qurbani",
  "Votre sacrifice conforme à la Sunnah": "Your qurbani, in line with the Sunnah",
  "Vous recevez cet email suite à votre commande sur qurbaniya.fr":
    "You are receiving this email because of your order on Qurbaniya",
  "Se désinscrire des emails promotionnels": "Unsubscribe from promotional emails",
  "L'équipe Qurbaniya": "The Qurbaniya team",
  "L'équipe Qurbaniya.": "The Qurbaniya team.",

  // ─── Éléments communs ────────────────────────────────────────────────
  "Pour vous-même": "For yourself",
  "Pour votre famille": "For your family",
  "En sadaqa": "As sadaqah",
  "Récapitulatif": "Summary",
  "Commande": "Order number",
  "Nombre de moutons": "Number of sheep",
  "Sous-total": "Subtotal",
  "Avoir": "Credit",
  "Intention": "Intention",
  "Niyyah": "Niyyah",
  "{nth} sacrifice": "{nth} sacrifice",
  "{nth} sacrifice — au nom de": "{nth} sacrifice — in the name of",
  "Cheikh Chamsouddin": "Sheikh Chamsouddin",
  "Où recevrez-vous votre vidéo ?": "Where will you receive your video?",
  "Vidéo nominative": "Your video",
  "Vidéos nominatives": "Your videos",
  "Qu'Allah accepte vos sacrifices.": "May Allah accept your sacrifices.",
  "Qu'Allah accepte votre sacrifice.": "May Allah accept your sacrifice.",
  "Qu'Allah accepte de vous et de nous — L'équipe Qurbaniya.":
    "May Allah accept from you and from us — The Qurbaniya team.",
  "Taqabbal Allahou minna wa minkoum": "Taqabbal Allahu minna wa minkum",
  "Salam aleykoum {name},": "Assalamu alaikum {name},",
  "Salam alaykoum {name},": "Assalamu alaikum {name},",
  "Salam alaykoum,": "Assalamu alaikum,",

  // ─── Confirmation ────────────────────────────────────────────────────
  "✅ Vos {n} sacrifices Aïd {year} sont confirmés — Qurbaniya":
    "✅ Your order for {n} sacrifices for Eid {year} is confirmed — Qurbaniya",
  "✅ Votre sacrifice Aïd {year} est confirmé — Qurbaniya":
    "✅ Your qurbani for Eid {year} is confirmed — Qurbaniya",
  "Barakallah fikoum, {name} !": "Barakallahu feekum, {name}!",
  "Votre sacrifice a bien été enregistré.": "Your order is confirmed.",
  "Qu'Allah l'accepte de vous.": "May Allah accept it from you.",
  "Montant payé": "Amount paid",
  "Offert à": "Gift for",
  "Votre sacrifice supervisé par": "Your sacrifice is supervised by",
  "Conformité Sunnah garantie": "Done in line with the Sunnah",
  "Ce qui se passe ensuite": "What happens next",
  "Vous n'avez plus rien à faire. Voici le déroulé :": "There is nothing more for you to do. Here are the next steps:",
  "Rappel à J-7": "Reminder 7 days before",
  "Un email pour vous rappeler la date du sacrifice et vérifier vos coordonnées.":
    "An email with the date of the sacrifice, so you can check your contact details.",
  "Jour de l'Aïd": "Eid day",
  "Le sacrifice est effectué en votre nom par le cheikh, dans le respect total de la Sunnah.":
    "The sheikh performs the sacrifice in your name, in line with the Sunnah.",
  "Vous recevez la preuve vidéo par email une fois le sacrifice accompli — le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone et les imprévus sur place.":
    "We email you the video proof once the sacrifice is done: on Eid day, or at the latest during the 3 days of Eid, depending on the area and on what happens on site.",
  "À cette adresse email, et aussi sur WhatsApp quand c'est possible. Pensez à regarder dans vos courriers indésirables.":
    "At this email address, and on WhatsApp too when possible. Please check your spam folder as well.",
  "SUIVRE MON SACRIFICE": "TRACK MY QURBANI",
  "Conservez ce lien : il permet de suivre l'avancement de votre sacrifice (paiement, sourcing, jour de l'Aïd, vidéo) à tout moment.":
    "Keep this link. You can use it at any time to see where your qurbani is (payment, Eid day, video).",
  "Une question ? Écrivez à": "Any questions? Write to",
  "ou contactez-nous sur": "or contact us on",

  // ─── Cadeau ──────────────────────────────────────────────────────────
  "🎁 {name} vous offre un sacrifice Aïd {year}": "🎁 {name} is giving you a qurbani for Eid {year}",
  "Un cadeau pour vous, {name}": "A gift for you, {name}",
  "{buyer} vous a offert un sacrifice de l'Aïd al-Adha {year} via Qurbaniya — qu'Allah récompense cette générosité.":
    "{buyer} has given you an Eid al-Adha {year} qurbani through Qurbaniya. May Allah reward this generosity.",
  "Mot personnel": "Personal message",
  "Le sacrifice est programmé pour le <strong>{date}</strong>, jour de l'Aïd. Vous recevrez la vidéo nominative à cette adresse une fois le sacrifice accompli, au plus tard durant les 3 jours de l'Aïd selon la zone.":
    "The sacrifice is planned for <strong>{date}</strong>, Eid day. You will receive the video at this address once the sacrifice is done, at the latest during the 3 days of Eid depending on the area.",
  "Qu'Allah accepte ce sacrifice de {name}.": "May Allah accept this sacrifice from {name}.",
  "Les {n} sacrifices que {buyer} vous a offerts pour l'Aïd al-Adha {year} ont été accomplis.":
    "The {n} sacrifices {buyer} gave you for Eid al-Adha {year} have been done.",
  "Le sacrifice que {buyer} vous a offert pour l'Aïd al-Adha {year} a été accompli.":
    "The sacrifice {buyer} gave you for Eid al-Adha {year} has been done.",
  "Ces liens restent valables 90 jours : pensez à télécharger les vidéos pour les conserver.":
    "These links work for 90 days. Download the videos to keep them.",
  "Ce lien reste valable 90 jours : pensez à télécharger la vidéo pour la conserver.":
    "This link works for 90 days. Download the video to keep it.",
  "Vous recevez cet email car {name} vous a offert un sacrifice sur qurbaniya.fr":
    "You are receiving this email because {name} gave you a qurbani on Qurbaniya",
  "📹 Les vidéos des sacrifices offerts par {name} sont prêtes": "📹 The videos of the sacrifices {name} gave you are ready",
  "📹 La vidéo du sacrifice offert par {name} est prête": "📹 The video of the sacrifice {name} gave you is ready",

  // ─── Commande non payée ──────────────────────────────────────────────
  "{name}, votre sacrifice Aïd {year} vous attend": "{name}, your Eid {year} qurbani is waiting for you",
  "Vous y étiez presque, {name}": "You were almost there, {name}",
  "Votre commande pour un sacrifice pour vous-même au nom de {name} est en attente de paiement.":
    "Your order for a sacrifice for yourself, in the name of {name}, is waiting for payment.",
  "Votre commande pour un sacrifice pour votre famille au nom de {name} est en attente de paiement.":
    "Your order for a sacrifice for your family, in the name of {name}, is waiting for payment.",
  "Votre commande pour un sacrifice en sadaqa au nom de {name} est en attente de paiement.":
    "Your order for a sacrifice as sadaqah, in the name of {name}, is waiting for payment.",
  "Votre commande pour <strong>{n} sacrifices</strong> est en attente de paiement.":
    "Your order for <strong>{n} sacrifices</strong> is waiting for payment.",
  "L'Aïd al-Adha {year} est prévu le {date}. Vous pouvez annuler et être remboursé intégralement tant que le sacrifice n'a pas eu lieu.":
    "Eid al-Adha {year} is expected on {date}. You can cancel and get a full refund as long as the sacrifice has not taken place.",
  "Récap de votre commande": "Your order",
  "{n} sacrifices mouton — Aïd {year}": "Qurbani, {n} sheep — Eid {year}",
  "Sacrifice mouton — Aïd {year}": "Qurbani, 1 sheep — Eid {year}",
  "Total à payer": "Total to pay",
  "FINALISER MA COMMANDE": "COMPLETE MY ORDER",
  "Ce lien expire moins de 24 h après le début de votre commande.":
    "This link expires less than 24 hours after you started your order.",
  "Au-delà, il vous faudra recommencer le tunnel de réservation.": "After that, you will need to place your order again.",
  "Une question, un doute ?": "Any questions or doubts?",
  "Répondez à cet email ou écrivez-nous sur": "Reply to this email or message us on",
  "On vous répond dans la journée.": "We reply the same day.",
  "Qu'Allah vous facilite — toute l'équipe Qurbaniya.": "May Allah make it easy for you — The Qurbaniya team.",

  // ─── Vidéo ───────────────────────────────────────────────────────────
  "VOIR CETTE VIDÉO": "WATCH THIS VIDEO",
  "VOIR MA VIDÉO": "WATCH MY VIDEO",
  "Vos {n} sacrifices ont été accomplis dans le respect total de la Sunnah. Voici les preuves vidéos nominatives que nous vous avions promises.":
    "Your {n} sacrifices have been done in line with the Sunnah. Here are the videos we promised you, each with its name.",
  "Votre sacrifice au nom de {name} a été accompli dans le respect total de la Sunnah. Voici la preuve vidéo nominative que nous vous avions promise.":
    "Your sacrifice in the name of {name} has been done in line with the Sunnah. Here is the video we promised you.",
  "Vos vidéos sont prêtes, {name}": "Your videos are ready, {name}",
  "Votre vidéo est prête, {name}": "Your video is ready, {name}",
  "Ces liens restent valables 90 jours": "These links work for 90 days",
  "Ce lien reste valable 90 jours": "This link works for 90 days",
  "Pensez à télécharger les vidéos sur votre téléphone ou ordinateur pour les conserver durablement.":
    "Download the videos to your phone or computer to keep them.",
  "Pensez à télécharger la vidéo sur votre téléphone ou ordinateur pour la conserver durablement.":
    "Download the video to your phone or computer to keep it.",
  "Aïd Moubarak de toute l'équipe Qurbaniya.": "Eid Mubarak from the whole Qurbaniya team.",
  "📹 Vos {n} vidéos de sacrifice sont prêtes — Qurbaniya": "📹 Your {n} qurbani videos are ready — Qurbaniya",
  "📹 Votre vidéo de sacrifice est prête — Qurbaniya": "📹 Your qurbani video is ready — Qurbaniya",

  // ─── Remboursement ───────────────────────────────────────────────────
  "le bénéficiaire": "the recipient",
  "Votre commande est remboursée": "Your order has been refunded",
  "Votre commande {ref} est remboursée": "Your order {ref} has been refunded",
  "Votre commande est annulée et intégralement remboursée. Les sacrifices prévus ne seront donc pas accomplis.":
    "Your order has been cancelled and refunded in full. The planned sacrifices will not take place.",
  "Votre commande est annulée et intégralement remboursée. Le sacrifice prévu ne sera donc pas accompli.":
    "Your order has been cancelled and refunded in full. The planned sacrifice will not take place.",
  "Votre commande est intégralement remboursée.": "Your order has been refunded in full.",
  "Montant remboursé": "Amount refunded",
  "Le remboursement est effectué sur le moyen de paiement utilisé lors de la commande. Il apparaît en général sur votre compte sous 5 à 10 jours ouvrés, selon votre banque.":
    "The refund goes to the card or account you paid with. It usually shows within 5 to 10 working days, depending on your bank.",
  "Nous n'avons pas informé {name} de cette annulation : nous vous laissons le soin de le faire.":
    "We have not told {name} about this cancellation. We leave that to you.",
  "Si vous n'êtes pas à l'origine de cette demande ou si vous avez une question, écrivez-nous à":
    "If you did not ask for this refund, or if you have a question, write to us at",
  "ou sur": "or on",

  // ─── Avis ────────────────────────────────────────────────────────────
  "⭐ Un retour rapide sur votre Aïd {year} ? — Qurbaniya": "⭐ How was your Eid {year} qurbani? — Qurbaniya",
  "Comment s'est passée votre expérience, {name} ?": "How did it go, {name}?",
  "Quelques jours après votre Aïd al-Adha, nous serions très reconnaissants si vous pouviez partager votre ressenti sur Google. Cela aide d'autres familles à trouver un service de confiance — et nous aide énormément à progresser.":
    "Now that Eid al-Adha is over, we would be very grateful if you could share your experience on Google. It helps other families find a service they can trust, and it helps us improve.",
  "⭐ LAISSER UN AVIS GOOGLE": "⭐ LEAVE A GOOGLE REVIEW",
  "2 minutes suffisent.": "It takes 2 minutes.",
  "Que vous ayez quelque chose à dire de positif ou une critique constructive, votre avis compte.":
    "Good or bad, your opinion matters to us.",
  "Pas le temps pour Google ? Répondez simplement à cet email avec quelques mots — ça nous touche aussi.":
    "No time for Google? Just reply to this email with a few words. We read them all.",
  "Encore merci pour votre confiance.": "Thank you again for your trust.",

  // ─── Rappel avant l'Aïd ──────────────────────────────────────────────
  "🐑 {name}, vos {n} sacrifices du {date} approchent": "🐑 {name}, your {n} sacrifices on {date} are coming up",
  "🐑 {name}, votre sacrifice du {date} approche": "🐑 {name}, your sacrifice on {date} is coming up",
  "{name}, vos sacrifices approchent": "{name}, your sacrifices are coming up",
  "{name}, votre sacrifice approche": "{name}, your sacrifice is coming up",
  "L'Aïd al-Adha sera célébré le {date}, in sha Allah.": "Eid al-Adha will be on {date}, in sha Allah.",
  "Votre sacrifice <strong>pour vous-même</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "Your sacrifice <strong>for yourself</strong>, in the name of {name}, is confirmed. Order number: <strong>{ref}</strong>.",
  "Votre sacrifice <strong>pour votre famille</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "Your sacrifice <strong>for your family</strong>, in the name of {name}, is confirmed. Order number: <strong>{ref}</strong>.",
  "Votre sacrifice <strong>en sadaqa</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "Your sacrifice <strong>as sadaqah</strong>, in the name of {name}, is confirmed. Order number: <strong>{ref}</strong>.",
  "Vos <strong>{n} sacrifices</strong> sont confirmés — référence <strong>{ref}</strong>.":
    "Your <strong>{n} sacrifices</strong> are confirmed. Order number: <strong>{ref}</strong>.",
  "Niyyah&nbsp;:": "Niyyah:",
  "{nth} sacrifice&nbsp;:": "{nth} sacrifice:",
  "Offert à&nbsp;:": "Gift for:",
  "Référence&nbsp;:": "Order number:",
  "Nombre de moutons&nbsp;:": "Number of sheep:",
  "Date du sacrifice&nbsp;:": "Date of the sacrifice:",
  "La vidéo nominative de votre sacrifice vous sera envoyée à cette adresse email une fois le sacrifice accompli — nous visons le {date} (jour de l'Aïd), et au plus tard durant les 3 jours de l'Aïd selon la zone. Pensez à regarder dans vos courriers indésirables.":
    "We will send the video of your sacrifice to this email address once the sacrifice is done. We aim for {date} (Eid day), or at the latest during the 3 days of Eid depending on the area. Please check your spam folder as well.",
  "Quand c'est possible, nous l'envoyons aussi sur WhatsApp à ce numéro&nbsp;:":
    "When possible, we also send it on WhatsApp to this number:",
  "Si ce numéro est incorrect ou si vous préférez un autre, répondez simplement à cet email avec le bon numéro.":
    "If this number is wrong, or if you prefer another one, just reply to this email with the right number.",
  "Jour de l'Aïd — {date}": "Eid day — {date}",
  "Le cheikh effectue vos {n} sacrifices en votre nom, dans le respect total de la Sunnah.":
    "The sheikh performs your {n} sacrifices, each in the name you gave, in line with the Sunnah.",
  "Le cheikh effectue le sacrifice en votre nom, dans le respect total de la Sunnah.":
    "The sheikh performs the sacrifice in your name, in line with the Sunnah.",
  "Vous recevez vos {n} vidéos par email une fois les sacrifices accomplis — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté.":
    "We email you your {n} videos once the sacrifices are done: on Eid day, or during the 3 days of Eid depending on the area. There is nothing for you to do.",
  "Vous la recevez par email une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté.":
    "We email it to you once the sacrifice is done: on Eid day, or during the 3 days of Eid depending on the area. There is nothing for you to do.",
  "Pour toute question&nbsp;:": "Any questions?",

  // ─── Annonces de l'édition ───────────────────────────────────────────
  "Vous nous aviez demandé de vous prévenir pour le sacrifice de l'Aïd al-Adha.":
    "You asked us to let you know about the Eid al-Adha qurbani.",
  "Vous nous avez confié votre sacrifice lors d'une précédente édition.":
    "You trusted us with your qurbani in a past year.",
  "Les réservations pour l'Aïd al-Adha {year} sont ouvertes": "Orders for Eid al-Adha {year} are open",
  "Vous nous aviez demandé de vous prévenir à l'ouverture des réservations pour l'Aïd al-Adha {year}. Elles sont ouvertes.":
    "You asked us to let you know when orders for Eid al-Adha {year} open. They are open now.",
  "Vous nous avez confié votre sacrifice lors d'une précédente édition. Nous vous informons que les réservations pour l'Aïd al-Adha {year} sont ouvertes.":
    "You trusted us with your qurbani in a past year. Orders for Eid al-Adha {year} are now open.",
  "L'Aïd al-Adha est prévu le {date} : votre sacrifice": "Eid al-Adha is expected on {date}: your qurbani",
  "L'Aïd al-Adha {year} approche": "Eid al-Adha {year} is coming up",
  "L'Aïd al-Adha est prévu le {date}, et vous pouvez dès maintenant réserver votre sacrifice.":
    "Eid al-Adha is expected on {date}, and you can order your qurbani now.",
  "Aïd al-Adha {year} : pensez à votre sacrifice": "Eid al-Adha {year}: remember your qurbani",
  "L'Aïd al-Adha est dans quelques jours": "Eid al-Adha is a few days away",
  "Si vous souhaitez nous le confier cette année, les réservations sont ouvertes jusqu'à {cutoff}, dans la limite des moutons disponibles.":
    "If you would like to trust us with it this year, you can order until {cutoff}, as long as sheep are available.",
  "Aïd al-Adha {year} : dernier rappel pour votre sacrifice": "Eid al-Adha {year}: last reminder for your qurbani",
  "Les réservations se terminent bientôt": "Orders close soon",
  "Les réservations se terminent {cutoff}, dans la limite des moutons disponibles. Ceci est notre dernier rappel pour cette édition.":
    "Orders close on {cutoff}, or earlier if no sheep are left. This is our last reminder for this year.",
  "Vous recevez cet email car vous vous êtes inscrit(e) sur la liste d'attente de qurbaniya.fr":
    "You are receiving this email because you joined the waiting list on Qurbaniya",
  "Vous recevez cet email car vous avez commandé sur qurbaniya.fr":
    "You are receiving this email because you ordered on Qurbaniya",
  "Date prévue, à confirmer": "Expected date, to be confirmed",
  "Date du sacrifice": "Date of the sacrifice",
  "Prix par mouton": "Price per sheep",
  "{price}€ tout inclus": "€{price} all included",
  "Moutons proposés cette année": "Sheep available this year",
  "Comme chaque année, le sacrifice est accompli en votre nom à Madagascar, vous recevez une vidéo nominative et la viande est distribuée aux familles dans le besoin.":
    "As every year, the sacrifice is done in your name in Madagascar, you receive a video with your name, and the meat is given to families in need.",
  "Vous pouvez réserver jusqu'à {max} moutons en une seule commande, chacun au nom de la personne de votre choix.":
    "You can order up to {max} sheep at once, each in the name of the person you choose.",
  "Réserver mon sacrifice": "Order my qurbani",

  // ─── Liste d'attente ─────────────────────────────────────────────────
  "Liste d'attente Aïd al-Adha {year} : votre inscription est enregistrée":
    "Eid al-Adha {year} waiting list: you are signed up",
  "Votre inscription est enregistrée": "You are signed up",
  "Vous êtes sur la liste d'attente pour l'Aïd al-Adha {year}. Nous vous écrirons à cette adresse dès que vous pourrez réserver. L'inscription est gratuite et ne vous engage à rien.":
    "You are on the waiting list for Eid al-Adha {year}. We will write to you at this address as soon as you can order. It is free and you are not committing to anything.",
  "Ouverture des réservations": "Orders open",
  "Aïd al-Adha, date à confirmer": "Eid al-Adha, date to be confirmed",
  "Pour être sûr de recevoir notre message, ajoutez noreply@qurbaniya.fr à vos contacts. Une question ? Répondez simplement à cet email.":
    "To make sure you get our message, add noreply@qurbaniya.fr to your contacts. Any questions? Just reply to this email.",
  "Vous n'êtes pas à l'origine de cette inscription ? Utilisez le lien de désinscription ci-dessous, nous ne vous écrirons plus.":
    "Didn't sign up yourself? Use the unsubscribe link below and we won't write to you again.",
  "Vous recevez cet email car cette adresse a été inscrite sur la liste d'attente de qurbaniya.fr":
    "You are receiving this email because this address was added to the waiting list on Qurbaniya",
  "Pour votre proche": "For your loved one",
  "Votre commande pour un sacrifice au nom de {name} est en attente de paiement.": "Your order for a sacrifice in the name of {name} is waiting for payment.",
  "Votre sacrifice au nom de {name} est confirmé — référence <strong>{ref}</strong>.": "Your sacrifice in the name of {name} is confirmed. Order number: <strong>{ref}</strong>.",

  // ─── Messages de suivi (/admin/messages) ─────────────────────────────
  "{name}, vérifiez les noms de vos sacrifices":
    "{name}, please check the names for your sacrifices",
  "{name}, vérifiez le nom de votre sacrifice":
    "{name}, please check the name for your sacrifice",
  "Les noms sont-ils bien écrits ?":
    "Are the names spelled correctly?",
  "Le nom est-il bien écrit ?":
    "Is the name spelled correctly?",
  "Voici les noms enregistrés pour votre commande. Ce sont eux que le cheikh prononcera au moment de chaque sacrifice.":
    "Here are the names saved for your order. The sheikh will say them at the time of each sacrifice.",
  "Voici le nom enregistré pour votre commande. C'est lui que le cheikh prononcera au moment du sacrifice.":
    "Here is the name saved for your order. The sheikh will say it at the time of the sacrifice.",
  "Si tout est juste, vous n'avez rien à faire.":
    "If everything is correct, there is nothing you need to do.",
  "Une erreur ? Répondez à cet email dès que possible, avec la bonne orthographe.":
    "A mistake? Reply to this email as soon as you can, with the correct spelling.",
  "La date de l'Aïd al-Adha est confirmée : {date}":
    "The date of Eid al-Adha is confirmed: {date}",
  "La date est confirmée":
    "The date is confirmed",
  "L'Aïd al-Adha aura lieu le {date}, in sha Allah.":
    "Eid al-Adha will be on {date}, in sha Allah.",
  "Votre commande est bien enregistrée. Vous n'avez rien à faire d'ici là.":
    "Your order is in place. There is nothing you need to do until then.",
  "Vous recevrez votre vidéo à cette adresse une fois le sacrifice accompli. Nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone.":
    "You will receive your video at this address once the sacrifice is done. We aim for Eid day, or within the 3 days of Eid at the latest, depending on the area.",
  "Les sacrifices ont commencé à Madagascar":
    "The sacrifices have started in Madagascar",
  "Les sacrifices ont commencé":
    "The sacrifices have started",
  "Aïd Moubarak, {name}. Notre équipe a commencé les sacrifices à Madagascar.":
    "Eid Mubarak, {name}. Our team has started the sacrifices in Madagascar.",
  "Ils se font l'un après l'autre, chacun avec son nom : les vôtres sont peut-être encore à venir.":
    "They are carried out one after the other, each with its own name: yours may still be to come.",
  "Ils se font l'un après l'autre, chacun avec son nom : le vôtre est peut-être encore à venir.":
    "They are carried out one after the other, each with its own name: yours may still be to come.",
  "Votre vidéo n'est pas encore partie : où en sommes-nous":
    "Your video has not been sent yet: where things stand",
  "Votre vidéo n'est pas encore partie":
    "Your video has not been sent yet",
  "Nous ne vous avons pas encore envoyé la vidéo de votre commande. Notre équipe s'en occupe, et vous la recevrez à cette adresse.":
    "We have not sent you the video for your order yet. Our team is working on it, and you will receive it at this address.",
  "Si une vidéo manque toujours le {date}, écrivez-nous : nous vous remboursons intégralement le mouton concerné.":
    "If a video is still missing on {date}, write to us: we refund that sheep in full.",
  "Sacrifice au nom de":
    "Sacrifice in the name of",
  "Nom à vérifier":
    "Name to check",
  "Vidéo":
    "Video",
  "Suivre ma commande":
    "Track my order",
  "À cette adresse email. Pensez à regarder dans vos courriers indésirables.":
    "To this email address. Remember to check your spam folder.",
} as const;
