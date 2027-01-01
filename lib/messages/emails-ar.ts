import type { EmailKey } from "./emails";

// Emails en arabe. Mêmes clés que lib/messages/emails-en.ts : une clé manquante
// ou en trop est une erreur de compilation.
export const EMAILS_AR: Record<EmailKey, string> = {
  // ─── Gabarit ─────────────────────────────────────────────────────────
  "Sacrifice de l'Aïd al-Adha": "أضحية عيد الأضحى",
  "Votre sacrifice conforme à la Sunnah": "أضحيتك وفق السنة",
  "Vous recevez cet email suite à votre commande sur qurbaniya.fr": "وصلتك هذه الرسالة لأنك حجزت على Qurbaniya",
  "Se désinscrire des emails promotionnels": "إلغاء الاشتراك في الرسائل الترويجية",
  "L'équipe Qurbaniya": "فريق Qurbaniya",
  "L'équipe Qurbaniya.": "فريق Qurbaniya.",

  // ─── Éléments communs ────────────────────────────────────────────────
  "Pour vous-même": "عن نفسك",
  "Pour votre famille": "عن عائلتك",
  "En sadaqa": "صدقة",
  "Récapitulatif": "ملخص الحجز",
  "Commande": "رقم الحجز",
  "Nombre de moutons": "عدد الخراف",
  "Sous-total": "المجموع قبل الخصم",
  "Avoir": "الرصيد",
  "Intention": "النيّة",
  "Niyyah": "الأضحية عن",
  "{nth} sacrifice": "الأضحية {nth}",
  "{nth} sacrifice — au nom de": "الأضحية {nth} — باسم",
  "Cheikh Chamsouddin": "الشيخ شمس الدين",
  "Où recevrez-vous votre vidéo ?": "أين يصلك الفيديو؟",
  "Vidéo nominative": "فيديو باسمك",
  "Vidéos nominatives": "فيديو لكل أضحية",
  "Qu'Allah accepte vos sacrifices.": "تقبّل الله أضاحيك.",
  "Qu'Allah accepte votre sacrifice.": "تقبّل الله أضحيتك.",
  "Qu'Allah accepte de vous et de nous — L'équipe Qurbaniya.": "تقبّل الله منا ومنك — فريق Qurbaniya.",
  "Taqabbal Allahou minna wa minkoum": "تقبّل الله منا ومنكم",
  "Salam aleykoum {name},": "السلام عليكم {name}،",
  "Salam alaykoum {name},": "السلام عليكم {name}،",
  "Salam alaykoum,": "السلام عليكم،",

  // ─── Confirmation ────────────────────────────────────────────────────
  "✅ Vos {n} sacrifices Aïd {year} sont confirmés — Qurbaniya":
    "✅ تأكد حجزك لعيد {year} (عدد الأضاحي: {n}) — Qurbaniya",
  "✅ Votre sacrifice Aïd {year} est confirmé — Qurbaniya": "✅ تأكد حجز أضحيتك لعيد {year} — Qurbaniya",
  "Barakallah fikoum, {name} !": "بارك الله فيك، {name}!",
  "Votre sacrifice a bien été enregistré.": "تم تأكيد حجزك.",
  "Qu'Allah l'accepte de vous.": "تقبّل الله منك.",
  "Montant payé": "المبلغ المدفوع",
  "Offert à": "هدية إلى",
  "Votre sacrifice supervisé par": "يشرف على أضحيتك",
  "Conformité Sunnah garantie": "ذبح وفق السنة",
  "Ce qui se passe ensuite": "الخطوات التالية",
  "Vous n'avez plus rien à faire. Voici le déroulé :": "لم يبق عليك شيء. هذا ما سيحدث:",
  "Rappel à J-7": "تذكير قبل العيد بسبعة أيام",
  "Un email pour vous rappeler la date du sacrifice et vérifier vos coordonnées.":
    "رسالة تذكّرك بموعد الذبح لتراجع بيانات الاتصال بك.",
  "Jour de l'Aïd": "يوم العيد",
  "Le sacrifice est effectué en votre nom par le cheikh, dans le respect total de la Sunnah.":
    "يذبح الشيخ أضحيتك باسمك وفق السنة.",
  "Vous recevez la preuve vidéo par email une fois le sacrifice accompli — le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone et les imprévus sur place.":
    "نرسل إليك الفيديو عبر البريد الإلكتروني بعد الذبح: يوم العيد، أو خلال الأيام الثلاثة التالية على أبعد تقدير، بحسب المنطقة والظروف هناك.",
  "À cette adresse email, et aussi sur WhatsApp quand c'est possible. Pensez à regarder dans vos courriers indésirables.":
    "على هذا البريد الإلكتروني، وعبر واتساب أيضًا عندما يكون ذلك ممكنًا. تحقّق كذلك من مجلد الرسائل غير المرغوب فيها.",
  "SUIVRE MON SACRIFICE": "متابعة أضحيتي",
  "Conservez ce lien : il permet de suivre l'avancement de votre sacrifice (paiement, sourcing, jour de l'Aïd, vidéo) à tout moment.":
    "احتفظ بهذا الرابط: يمكنك به متابعة حالة أضحيتك في أي وقت (الدفع، يوم العيد، الفيديو).",
  "Une question ? Écrivez à": "لديك سؤال؟ راسلنا على",
  "ou contactez-nous sur": "أو تواصل معنا عبر",

  // ─── Cadeau ──────────────────────────────────────────────────────────
  "🎁 {name} vous offre un sacrifice Aïd {year}": "🎁 هدية من {name}: أضحية لعيد {year}",
  "Un cadeau pour vous, {name}": "هدية لك، {name}",
  "{buyer} vous a offert un sacrifice de l'Aïd al-Adha {year} via Qurbaniya — qu'Allah récompense cette générosité.":
    "وصلتك هدية من {buyer}: أضحية لعيد الأضحى {year} عبر Qurbaniya. جزى الله صاحب الهدية خيرًا.",
  "Mot personnel": "رسالة شخصية",
  "Le sacrifice est programmé pour le <strong>{date}</strong>, jour de l'Aïd. Vous recevrez la vidéo nominative à cette adresse une fois le sacrifice accompli, au plus tard durant les 3 jours de l'Aïd selon la zone.":
    "موعد الذبح المتوقع هو <strong>{date}</strong>، يوم العيد. يصلك الفيديو على هذا البريد الإلكتروني بعد الذبح، خلال الأيام الثلاثة التالية للعيد على أبعد تقدير، بحسب المنطقة.",
  "Qu'Allah accepte ce sacrifice de {name}.": "تقبّل الله هذه الأضحية من {name}.",
  "Les {n} sacrifices que {buyer} vous a offerts pour l'Aïd al-Adha {year} ont été accomplis.":
    "ذُبحت الأضاحي المهداة إليك من {buyer} لعيد الأضحى {year} (العدد: {n}).",
  "Le sacrifice que {buyer} vous a offert pour l'Aïd al-Adha {year} a été accompli.":
    "ذُبحت الأضحية المهداة إليك من {buyer} لعيد الأضحى {year}.",
  "Ces liens restent valables 90 jours : pensez à télécharger les vidéos pour les conserver.":
    "تعمل هذه الروابط لمدة 90 يومًا: نزّل مقاطع الفيديو للاحتفاظ بها.",
  "Ce lien reste valable 90 jours : pensez à télécharger la vidéo pour la conserver.":
    "يعمل هذا الرابط لمدة 90 يومًا: نزّل الفيديو للاحتفاظ به.",
  "Vous recevez cet email car {name} vous a offert un sacrifice sur qurbaniya.fr":
    "وصلتك هذه الرسالة لأن أضحية أُهديت إليك من {name} على Qurbaniya",
  "📹 Les vidéos des sacrifices offerts par {name} sont prêtes": "📹 فيديو الأضاحي المهداة من {name} جاهز",
  "📹 La vidéo du sacrifice offert par {name} est prête": "📹 فيديو الأضحية المهداة من {name} جاهز",

  // ─── Commande non payée ──────────────────────────────────────────────
  "{name}, votre sacrifice Aïd {year} vous attend": "{name}، أضحيتك لعيد {year} في انتظارك",
  "Vous y étiez presque, {name}": "بقيت خطوة واحدة، {name}",
  "Votre commande pour un sacrifice pour vous-même au nom de {name} est en attente de paiement.":
    "حجزك لأضحية عن نفسك، باسم {name}، في انتظار الدفع.",
  "Votre commande pour un sacrifice pour votre famille au nom de {name} est en attente de paiement.":
    "حجزك لأضحية عن عائلتك، باسم {name}، في انتظار الدفع.",
  "Votre commande pour un sacrifice en sadaqa au nom de {name} est en attente de paiement.":
    "حجزك لأضحية صدقةً، باسم {name}، في انتظار الدفع.",
  "Votre commande pour <strong>{n} sacrifices</strong> est en attente de paiement.":
    "حجزك في انتظار الدفع. <strong>عدد الأضاحي: {n}</strong>.",
  "L'Aïd al-Adha {year} est prévu le {date}. Vous pouvez annuler et être remboursé intégralement tant que le sacrifice n'a pas eu lieu.":
    "عيد الأضحى {year} متوقع يوم {date}. ويمكنك الإلغاء واسترداد المبلغ كاملًا ما دامت الأضحية لم تُذبح.",
  "Récap de votre commande": "ملخص حجزك",
  "{n} sacrifices mouton — Aïd {year}": "عدد الخراف: {n} — عيد {year}",
  "Sacrifice mouton — Aïd {year}": "أضحية: خروف واحد — عيد {year}",
  "Total à payer": "المبلغ المطلوب",
  "FINALISER MA COMMANDE": "إتمام الحجز",
  "Ce lien expire moins de 24 h après le début de votre commande.": "ينتهي هذا الرابط قبل مرور 24 ساعة على بدء حجزك.",
  "Au-delà, il vous faudra recommencer le tunnel de réservation.": "بعد ذلك، عليك أن تبدأ الحجز من جديد.",
  "Une question, un doute ?": "لديك سؤال؟",
  "Répondez à cet email ou écrivez-nous sur": "أجب عن هذه الرسالة أو راسلنا عبر",
  "On vous répond dans la journée.": "نجيبك في اليوم نفسه.",
  "Qu'Allah vous facilite — toute l'équipe Qurbaniya.": "يسّر الله أمرك — فريق Qurbaniya.",

  // ─── Vidéo ───────────────────────────────────────────────────────────
  "VOIR CETTE VIDÉO": "مشاهدة هذا الفيديو",
  "VOIR MA VIDÉO": "مشاهدة الفيديو",
  "Vos {n} sacrifices ont été accomplis dans le respect total de la Sunnah. Voici les preuves vidéos nominatives que nous vous avions promises.":
    "ذُبحت أضاحيك وفق السنة (العدد: {n}). هذه مقاطع الفيديو التي وعدناك بها، لكل أضحية فيديو باسم صاحبها.",
  "Votre sacrifice au nom de {name} a été accompli dans le respect total de la Sunnah. Voici la preuve vidéo nominative que nous vous avions promise.":
    "ذُبحت أضحيتك باسم {name} وفق السنة. هذا هو الفيديو الذي وعدناك به.",
  "Vos vidéos sont prêtes, {name}": "مقاطع الفيديو جاهزة، {name}",
  "Votre vidéo est prête, {name}": "الفيديو جاهز، {name}",
  "Ces liens restent valables 90 jours": "تعمل هذه الروابط لمدة 90 يومًا",
  "Ce lien reste valable 90 jours": "يعمل هذا الرابط لمدة 90 يومًا",
  "Pensez à télécharger les vidéos sur votre téléphone ou ordinateur pour les conserver durablement.":
    "نزّل مقاطع الفيديو على هاتفك أو حاسوبك للاحتفاظ بها.",
  "Pensez à télécharger la vidéo sur votre téléphone ou ordinateur pour la conserver durablement.":
    "نزّل الفيديو على هاتفك أو حاسوبك للاحتفاظ به.",
  "Aïd Moubarak de toute l'équipe Qurbaniya.": "عيد مبارك من فريق Qurbaniya.",
  "📹 Vos {n} vidéos de sacrifice sont prêtes — Qurbaniya": "📹 فيديو أضاحيك جاهز (العدد: {n}) — Qurbaniya",
  "📹 Votre vidéo de sacrifice est prête — Qurbaniya": "📹 فيديو أضحيتك جاهز — Qurbaniya",

  // ─── Remboursement ───────────────────────────────────────────────────
  "le bénéficiaire": "من أُهديت إليه الأضحية",
  "Votre commande est remboursée": "أُعيد إليك المبلغ",
  "Votre commande {ref} est remboursée": "أُعيد إليك مبلغ الحجز {ref}",
  "Votre commande est annulée et intégralement remboursée. Les sacrifices prévus ne seront donc pas accomplis.":
    "أُلغي حجزك وأُعيد إليك المبلغ كاملًا. لن تُذبح الأضاحي المحجوزة.",
  "Votre commande est annulée et intégralement remboursée. Le sacrifice prévu ne sera donc pas accompli.":
    "أُلغي حجزك وأُعيد إليك المبلغ كاملًا. لن تُذبح الأضحية المحجوزة.",
  "Votre commande est intégralement remboursée.": "أُعيد إليك المبلغ كاملًا.",
  "Montant remboursé": "المبلغ المُعاد",
  "Le remboursement est effectué sur le moyen de paiement utilisé lors de la commande. Il apparaît en général sur votre compte sous 5 à 10 jours ouvrés, selon votre banque.":
    "يُعاد المبلغ إلى وسيلة الدفع التي استعملتها عند الحجز. يظهر عادة في حسابك خلال 5 إلى 10 أيام عمل، بحسب بنكك.",
  "Nous n'avons pas informé {name} de cette annulation : nous vous laissons le soin de le faire.":
    "لم نُعلم {name} بهذا الإلغاء، ونترك لك ذلك.",
  "Si vous n'êtes pas à l'origine de cette demande ou si vous avez une question, écrivez-nous à":
    "إذا لم تطلب ذلك أو كان لديك سؤال، فراسلنا على",
  "ou sur": "أو عبر",

  // ─── Avis ────────────────────────────────────────────────────────────
  "⭐ Un retour rapide sur votre Aïd {year} ? — Qurbaniya": "⭐ ما رأيك في أضحيتك لعيد {year}؟ — Qurbaniya",
  "Comment s'est passée votre expérience, {name} ?": "كيف كانت تجربتك، {name}؟",
  "Quelques jours après votre Aïd al-Adha, nous serions très reconnaissants si vous pouviez partager votre ressenti sur Google. Cela aide d'autres familles à trouver un service de confiance — et nous aide énormément à progresser.":
    "بعد انقضاء عيد الأضحى، نكون شاكرين لو كتبت رأيك على Google. فذلك يساعد عائلات أخرى على إيجاد خدمة موثوقة، ويساعدنا على التحسن.",
  "⭐ LAISSER UN AVIS GOOGLE": "⭐ اكتب تقييمًا على Google",
  "2 minutes suffisent.": "تكفي دقيقتان.",
  "Que vous ayez quelque chose à dire de positif ou une critique constructive, votre avis compte.":
    "سواء كان رأيك إيجابيًا أو نقدًا، فهو يهمنا.",
  "Pas le temps pour Google ? Répondez simplement à cet email avec quelques mots — ça nous touche aussi.":
    "لا وقت لديك؟ أجب عن هذه الرسالة ببضع كلمات، فذلك يسعدنا أيضًا.",
  "Encore merci pour votre confiance.": "شكرًا لثقتك مرة أخرى.",

  // ─── Rappel avant l'Aïd ──────────────────────────────────────────────
  "🐑 {name}, vos {n} sacrifices du {date} approchent": "🐑 {name}، اقترب موعد أضاحيك: {date} (العدد: {n})",
  "🐑 {name}, votre sacrifice du {date} approche": "🐑 {name}، اقترب موعد أضحيتك: {date}",
  "{name}, vos sacrifices approchent": "{name}، اقترب موعد أضاحيك",
  "{name}, votre sacrifice approche": "{name}، اقترب موعد أضحيتك",
  "L'Aïd al-Adha sera célébré le {date}, in sha Allah.": "عيد الأضحى يوم {date} إن شاء الله.",
  "Votre sacrifice <strong>pour vous-même</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "أضحيتك <strong>عن نفسك</strong>، باسم {name}، مؤكدة. رقم الحجز: <strong>{ref}</strong>.",
  "Votre sacrifice <strong>pour votre famille</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "أضحيتك <strong>عن عائلتك</strong>، باسم {name}، مؤكدة. رقم الحجز: <strong>{ref}</strong>.",
  "Votre sacrifice <strong>en sadaqa</strong> au nom de {name} est confirmé — référence <strong>{ref}</strong>.":
    "أضحيتك <strong>صدقةً</strong>، باسم {name}، مؤكدة. رقم الحجز: <strong>{ref}</strong>.",
  "Vos <strong>{n} sacrifices</strong> sont confirmés — référence <strong>{ref}</strong>.":
    "أضاحيك مؤكدة. <strong>العدد: {n}</strong>. رقم الحجز: <strong>{ref}</strong>.",
  "Niyyah&nbsp;:": "الأضحية عن:",
  "{nth} sacrifice&nbsp;:": "الأضحية {nth}:",
  "Offert à&nbsp;:": "هدية إلى:",
  "Référence&nbsp;:": "رقم الحجز:",
  "Nombre de moutons&nbsp;:": "عدد الخراف:",
  "Date du sacrifice&nbsp;:": "موعد الذبح:",
  "La vidéo nominative de votre sacrifice vous sera envoyée à cette adresse email une fois le sacrifice accompli — nous visons le {date} (jour de l'Aïd), et au plus tard durant les 3 jours de l'Aïd selon la zone. Pensez à regarder dans vos courriers indésirables.":
    "نرسل إليك فيديو أضحيتك على هذا البريد الإلكتروني بعد الذبح. نحرص على أن يصلك في {date} (يوم العيد)، أو خلال الأيام الثلاثة التالية على أبعد تقدير، بحسب المنطقة. تحقّق أيضًا من مجلد الرسائل غير المرغوب فيها.",
  "Quand c'est possible, nous l'envoyons aussi sur WhatsApp à ce numéro&nbsp;:":
    "وعندما يكون ذلك ممكنًا، نرسله أيضًا عبر واتساب إلى هذا الرقم:",
  "Si ce numéro est incorrect ou si vous préférez un autre, répondez simplement à cet email avec le bon numéro.":
    "إذا كان الرقم خاطئًا أو كنت تفضّل رقمًا آخر، فأجب عن هذه الرسالة بالرقم الصحيح.",
  "Jour de l'Aïd — {date}": "يوم العيد — {date}",
  "Le cheikh effectue vos {n} sacrifices en votre nom, dans le respect total de la Sunnah.":
    "يذبح الشيخ أضاحيك وفق السنة (العدد: {n})، كل واحدة بالاسم الذي كتبته.",
  "Le cheikh effectue le sacrifice en votre nom, dans le respect total de la Sunnah.":
    "يذبح الشيخ أضحيتك باسمك وفق السنة.",
  "Vous recevez vos {n} vidéos par email une fois les sacrifices accomplis — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté.":
    "تصلك مقاطع الفيديو عبر البريد الإلكتروني بعد الذبح (العدد: {n}): يوم العيد، أو خلال الأيام الثلاثة التالية بحسب المنطقة. لا شيء مطلوب منك.",
  "Vous la recevez par email une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone. Aucune action à faire de votre côté.":
    "يصلك عبر البريد الإلكتروني بعد الذبح: يوم العيد، أو خلال الأيام الثلاثة التالية بحسب المنطقة. لا شيء مطلوب منك.",
  "Pour toute question&nbsp;:": "لأي سؤال:",

  // ─── Annonces de l'édition ───────────────────────────────────────────
  "Vous nous aviez demandé de vous prévenir pour le sacrifice de l'Aïd al-Adha.":
    "طلبت منا أن نُعلمك بشأن أضحية عيد الأضحى.",
  "Vous nous avez confié votre sacrifice lors d'une précédente édition.": "سبق أن وكّلتنا بأضحيتك في سنة سابقة.",
  "Les réservations pour l'Aïd al-Adha {year} sont ouvertes": "فُتح الحجز لعيد الأضحى {year}",
  "Vous nous aviez demandé de vous prévenir à l'ouverture des réservations pour l'Aïd al-Adha {year}. Elles sont ouvertes.":
    "طلبت منا أن نُعلمك عند فتح الحجز لعيد الأضحى {year}. الحجز مفتوح الآن.",
  "Vous nous avez confié votre sacrifice lors d'une précédente édition. Nous vous informons que les réservations pour l'Aïd al-Adha {year} sont ouvertes.":
    "سبق أن وكّلتنا بأضحيتك في سنة سابقة. نُعلمك أن الحجز لعيد الأضحى {year} مفتوح الآن.",
  "L'Aïd al-Adha est prévu le {date} : votre sacrifice": "عيد الأضحى متوقع في {date}: أضحيتك",
  "L'Aïd al-Adha {year} approche": "اقترب عيد الأضحى {year}",
  "L'Aïd al-Adha est prévu le {date}, et vous pouvez dès maintenant réserver votre sacrifice.":
    "عيد الأضحى متوقع في {date}، ويمكنك حجز أضحيتك من الآن.",
  "Aïd al-Adha {year} : pensez à votre sacrifice": "عيد الأضحى {year}: تذكير بأضحيتك",
  "L'Aïd al-Adha est dans quelques jours": "عيد الأضحى بعد أيام قليلة",
  "Si vous souhaitez nous le confier cette année, les réservations sont ouvertes jusqu'à {cutoff}, dans la limite des moutons disponibles.":
    "إذا أردت أن توكّلنا بأضحيتك هذه السنة، فآخر موعد للحجز هو {cutoff}، ما دامت الخراف متوفرة.",
  "Aïd al-Adha {year} : dernier rappel pour votre sacrifice": "عيد الأضحى {year}: آخر تذكير بأضحيتك",
  "Les réservations se terminent bientôt": "يُغلق الحجز قريبًا",
  "Les réservations se terminent {cutoff}, dans la limite des moutons disponibles. Ceci est notre dernier rappel pour cette édition.":
    "آخر موعد للحجز هو {cutoff}، ما دامت الخراف متوفرة. هذا آخر تذكير منا لهذه السنة.",
  "Vous recevez cet email car vous vous êtes inscrit(e) sur la liste d'attente de qurbaniya.fr":
    "وصلتك هذه الرسالة لأنك سجّلت في قائمة انتظار Qurbaniya",
  "Vous recevez cet email car vous avez commandé sur qurbaniya.fr": "وصلتك هذه الرسالة لأنك حجزت على Qurbaniya",
  "Date prévue, à confirmer": "الموعد المتوقع، غير مؤكد بعد",
  "Date du sacrifice": "موعد الذبح",
  "Prix par mouton": "سعر الخروف",
  "{price}€ tout inclus": "{price} € شاملة كل شيء",
  "Moutons proposés cette année": "عدد الخراف هذه السنة",
  "Comme chaque année, le sacrifice est accompli en votre nom à Madagascar, vous recevez une vidéo nominative et la viande est distribuée aux familles dans le besoin.":
    "كما في كل سنة، تُذبح الأضحية باسمك في مدغشقر، ويصلك فيديو باسمك، ويوزَّع اللحم على العائلات المحتاجة.",
  "Vous pouvez réserver jusqu'à {max} moutons en une seule commande, chacun au nom de la personne de votre choix.":
    "يمكنك حجز حتى {max} خراف دفعة واحدة، كل خروف باسم الشخص الذي تختاره.",
  "Réserver mon sacrifice": "احجز أضحيتي",

  // ─── Liste d'attente ─────────────────────────────────────────────────
  "Liste d'attente Aïd al-Adha {year} : votre inscription est enregistrée":
    "قائمة انتظار عيد الأضحى {year}: تم تسجيلك",
  "Votre inscription est enregistrée": "تم تسجيلك",
  "Vous êtes sur la liste d'attente pour l'Aïd al-Adha {year}. Nous vous écrirons à cette adresse dès que vous pourrez réserver. L'inscription est gratuite et ne vous engage à rien.":
    "أنت على قائمة انتظار عيد الأضحى {year}. سنراسلك على هذا العنوان فور إمكان الحجز. التسجيل مجاني ولا يُلزمك بشيء.",
  "Ouverture des réservations": "فتح الحجز",
  "Aïd al-Adha, date à confirmer": "عيد الأضحى، موعد غير مؤكد بعد",
  "Pour être sûr de recevoir notre message, ajoutez noreply@qurbaniya.fr à vos contacts. Une question ? Répondez simplement à cet email.":
    "لتصلك رسالتنا، أضف noreply@qurbaniya.fr إلى جهات الاتصال لديك. لديك سؤال؟ أجب عن هذه الرسالة.",
  "Vous n'êtes pas à l'origine de cette inscription ? Utilisez le lien de désinscription ci-dessous, nous ne vous écrirons plus.":
    "لم تسجّل بنفسك؟ استعمل رابط إلغاء الاشتراك أدناه ولن نراسلك بعد ذلك.",
  "Vous recevez cet email car cette adresse a été inscrite sur la liste d'attente de qurbaniya.fr":
    "وصلتك هذه الرسالة لأن هذا العنوان سُجّل في قائمة انتظار Qurbaniya",
  "Pour votre proche": "عن قريبك",
  "Votre commande pour un sacrifice au nom de {name} est en attente de paiement.": "حجزك لأضحية باسم {name} في انتظار الدفع.",
  "Votre sacrifice au nom de {name} est confirmé — référence <strong>{ref}</strong>.": "أضحيتك باسم {name} مؤكدة. رقم الحجز: <strong>{ref}</strong>.",

  // ─── Messages de suivi (/admin/messages) ─────────────────────────────
  "{name}, vérifiez les noms de vos sacrifices":
    "{name}، تحقّق من أسماء أضاحيك",
  "{name}, vérifiez le nom de votre sacrifice":
    "{name}، تحقّق من اسم أضحيتك",
  "Les noms sont-ils bien écrits ?":
    "هل الأسماء مكتوبة بشكل صحيح؟",
  "Le nom est-il bien écrit ?":
    "هل الاسم مكتوب بشكل صحيح؟",
  "Voici les noms enregistrés pour votre commande. Ce sont eux que le cheikh prononcera au moment de chaque sacrifice.":
    "هذه هي الأسماء المسجّلة في حجزك، وهي التي سينطق بها الشيخ عند ذبح كل أضحية.",
  "Voici le nom enregistré pour votre commande. C'est lui que le cheikh prononcera au moment du sacrifice.":
    "هذا هو الاسم المسجّل في حجزك، وهو الذي سينطق به الشيخ عند الذبح.",
  "Si tout est juste, vous n'avez rien à faire.":
    "إذا كان كل شيء صحيحًا، فلا حاجة إلى أي إجراء منك.",
  "Une erreur ? Répondez à cet email dès que possible, avec la bonne orthographe.":
    "هل يوجد خطأ؟ أجب عن هذه الرسالة في أقرب وقت بالكتابة الصحيحة.",
  "La date de l'Aïd al-Adha est confirmée : {date}":
    "تأكّد موعد عيد الأضحى: {date}",
  "La date est confirmée":
    "تأكّد الموعد",
  "L'Aïd al-Adha aura lieu le {date}, in sha Allah.":
    "عيد الأضحى يوم {date} إن شاء الله.",
  "Votre commande est bien enregistrée. Vous n'avez rien à faire d'ici là.":
    "حجزك مسجّل، ولا حاجة إلى أي إجراء منك حتى ذلك اليوم.",
  "Vous recevrez votre vidéo à cette adresse une fois le sacrifice accompli. Nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone.":
    "سيصلك الفيديو على هذا البريد بعد إتمام الذبح. نسعى إلى أن يكون ذلك يوم العيد، وفي أقصى حد خلال أيام العيد الثلاثة بحسب المنطقة.",
  "Les sacrifices ont commencé à Madagascar":
    "بدأ ذبح الأضاحي في مدغشقر",
  "Les sacrifices ont commencé":
    "بدأ ذبح الأضاحي",
  "Aïd Moubarak, {name}. Notre équipe a commencé les sacrifices à Madagascar.":
    "عيد مبارك {name}. بدأ فريقنا ذبح الأضاحي في مدغشقر.",
  "Ils se font l'un après l'autre, chacun avec son nom : les vôtres sont peut-être encore à venir.":
    "يتم الذبح أضحية تلو الأخرى، وكل أضحية باسم صاحبها، وقد يأتي دور أضاحيك لاحقًا.",
  "Ils se font l'un après l'autre, chacun avec son nom : le vôtre est peut-être encore à venir.":
    "يتم الذبح أضحية تلو الأخرى، وكل أضحية باسم صاحبها، وقد يأتي دور أضحيتك لاحقًا.",
  "Votre vidéo n'est pas encore partie : où en sommes-nous":
    "لم يُرسَل الفيديو الخاص بك بعد: آخر المستجدات",
  "Votre vidéo n'est pas encore partie":
    "لم يُرسَل الفيديو الخاص بك بعد",
  "Nous ne vous avons pas encore envoyé la vidéo de votre commande. Notre équipe s'en occupe, et vous la recevrez à cette adresse.":
    "لم نرسل إليك بعد فيديو حجزك. فريقنا يعمل على ذلك، وسيصلك على هذا البريد.",
  "Si une vidéo manque toujours le {date}, écrivez-nous : nous vous remboursons intégralement le mouton concerné.":
    "إذا لم يصلك أحد مقاطع الفيديو حتى {date}، فراسلنا: نعيد إليك ثمن الخروف المعني كاملًا.",
  "Sacrifice au nom de":
    "أضحية باسم",
  "Nom à vérifier":
    "مراجعة الاسم",
  "Vidéo":
    "الفيديو",
  "Suivre ma commande":
    "متابعة حجزي",
  "À cette adresse email. Pensez à regarder dans vos courriers indésirables.":
    "على هذا البريد الإلكتروني. تحقّق أيضًا من مجلد الرسائل غير المرغوب فيها.",
};
