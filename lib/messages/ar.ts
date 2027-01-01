import type { MessageKey } from "@/lib/translate";

// Textes arabes du parcours client. Même ordre et mêmes clés que lib/messages/en.ts :
// une clé manquante ou en trop est une erreur de compilation.
// Nombres : tournures où le mot ne s'accorde pas (« الأيام المتبقية: 12 »), car
// l'accord arabe change selon le nombre.
export const AR: Record<MessageKey, string> = {
  // ─── Communs ─────────────────────────────────────────────────────────
  "Fermer": "إغلاق",
  "{price}€": "{price}\u00a0€",
  "Aïd {year}": "عيد {year}",
  "Aïd {year} :": "عيد {year}:",
  "Aïd al-Adha {year}": "عيد الأضحى {year}",
  "Paiement sécurisé": "دفع آمن",
  "Vidéo garantie": "فيديو مضمون",
  "Liste d'attente": "قائمة الانتظار",
  "Liste d'attente {year}": "قائمة انتظار {year}",
  "Liste d'attente Aïd {year}": "قائمة انتظار عيد {year}",
  "Réserver": "احجز",
  "Réserver mon sacrifice — {price}€": "احجز أضحيتي — {price}\u00a0€",
  "Cheikh Chamsouddin": "الشيخ شمس الدين",
  "Ambassadeur Qurbaniya": "سفير Qurbaniya",
  "{rating} sur 5 étoiles": "{rating} من 5 نجوم",

  // ─── Données structurées (Google) ────────────────────────────────────
  "Sacrifice Aïd {year}": "أضحية عيد {year}",
  "Sacrifice Aïd al-Adha {year} — Mouton avec vidéo nominative":
    "أضحية عيد الأضحى {year}: خروف مع فيديو باسمك",
  "Mouton sacrifié en votre nom lors de l'Aïd al-Adha {year}, conforme à la Sounnah. Vidéo nominative envoyée par email. Viande distribuée aux nécessiteux.":
    "خروف يُذبح باسمك في عيد الأضحى {year} وفق السنة. يصلك فيديو باسمك عبر البريد الإلكتروني، ويوزَّع اللحم على العائلات المحتاجة.",
  "Aïd al-Adha {year} — Sacrifice en ligne avec Qurbaniya": "عيد الأضحى {year}: أضحيتك عبر الإنترنت مع Qurbaniya",
  "Réservez votre sacrifice de l'Aïd al-Adha {year} en ligne. Mouton sacrifié en votre nom avec vidéo nominative.":
    "احجز أضحية عيد الأضحى {year} عبر الإنترنت. خروف يُذبح باسمك، مع فيديو.",

  // ─── Date de l'Aïd, ouverture, stock ─────────────────────────────────
  "Ouverture le {date}": "يفتح الحجز في {date}",
  "Ouverture prochaine": "يفتح الحجز قريبًا",
  "{opening} des réservations pour l'Aïd al-Adha {year}. Inscrivez-vous sur la liste d'attente pour être prévenu(e) dès l'ouverture.":
    "عيد الأضحى {year}: {opening}. سجّل في قائمة الانتظار لنُعلمك فور فتح الحجز.",
  "Réservations clôturées": "أُغلق الحجز",
  "Les réservations pour l'Aïd al-Adha sont clôturées. Inscrivez-vous pour être averti de l'ouverture de l'édition suivante.":
    "أُغلق الحجز لعيد الأضحى. اترك بريدك الإلكتروني لنُعلمك عند فتح الحجز للعيد القادم.",
  "Dernières heures pour réserver": "الساعات الأخيرة للحجز",
  "Dernière ligne droite · {days}j": "الأيام الأخيرة · المتبقي: {days}",
  "Les dernières réservations ferment dans les prochains jours — ne tardez pas pour accomplir votre sacrifice en toute sérénité.":
    "يُغلق الحجز خلال الأيام القادمة. احجز الآن لتؤدي أضحيتك وأنت مطمئن.",
  "Moins de 2 semaines · {days}j": "أقل من أسبوعين · الأيام المتبقية: {days}",
  "Il vous reste moins de deux semaines pour réserver — sécurisez votre sacrifice avant la clôture.":
    "بقي أقل من أسبوعين للحجز. اضمن أضحيتك قبل الإغلاق.",
  "Plus que {days} jours avant l'Aïd": "الأيام المتبقية على العيد: {days}",
  "L'Aïd approche : réservez dès maintenant pour garantir votre sacrifice et recevoir votre preuve vidéo.":
    "اقترب العيد: احجز الآن لتضمن أضحيتك ويصلك الفيديو.",
  "Aïd dans {days} jours · Réservez": "الأيام المتبقية على العيد: {days} · احجز",
  "L'Aïd approche et le nombre de moutons est limité. Anticipez votre sacrifice pour éviter la dernière minute.":
    "اقترب العيد وعدد الخراف محدود. احجز مبكرًا ولا تنتظر اللحظة الأخيرة.",
  "Aïd al-Adha · {date}": "عيد الأضحى · {date}",
  "Anticipez votre sacrifice de l'Aïd al-Adha {year} : réservez dès maintenant et confiez-nous l'essentiel en toute sérénité.":
    "استعد لعيد الأضحى {year}: احجز الآن واترك الباقي علينا وأنت مطمئن.",
  "Complet": "اكتمل العدد",
  "Dernières places disponibles": "آخر الخراف المتاحة",
  "Plus des trois quarts des places sont réservées": "حُجز أكثر من ثلاثة أرباع الخراف",
  "Plus de la moitié des places sont réservées": "حُجز أكثر من نصف الخراف",
  "Réservations ouvertes": "الحجز مفتوح",
  "Stock épuisé": "اكتمل العدد",
  "AUJOURD'HUI": "اليوم",
  "Avant l'Aïd": "حتى العيد",
  "{days}j {hours}h": "{days}ي {hours}س",
  "Aïd aujourd'hui": "العيد اليوم",
  "Aïd dans {hours}h": "الساعات المتبقية على العيد: {hours}",
  "Aïd dans {days}j {hours}h": "المتبقي على العيد: {days}ي {hours}س",
  "Aïd dans {days} jours": "الأيام المتبقية على العيد: {days}",
  "Aïd dans {days} jour": "الأيام المتبقية على العيد: {days}",
  "j": "ي",
  "avant l'Aïd": "حتى العيد",
  "jours": "أيام",
  "heures": "ساعات",
  "min": "دقائق",
  "sec": "ثوانٍ",
  "Nombre de moutons limité · commandes ouvertes jusqu'au jour de l'Aïd":
    "عدد الخراف محدود · الحجز مفتوح حتى يوم العيد",
  "Temps restant avant l'Aïd al-Adha": "الوقت المتبقي على عيد الأضحى",

  // ─── Accueil : accroche ──────────────────────────────────────────────
  "Familles de Madagascar avec leur part de viande, distribution de l'Aïd 2026":
    "عائلات في مدغشقر مع نصيبها من اللحم، توزيع عيد 2026",
  "Aïd el-Kébir {date}": "عيد الأضحى {date}",
  "Déléguez votre": "وكّلنا بذبح",
  "sacrifice": "أضحيتك",
  "en toute confiance": "وأنت مطمئن",
  "Confiez votre qurban à notre cheikh diplômé. Sacrifice conforme à la Sunnah, filmé et envoyé en preuve vidéo par email. {price}\u00a0€ tout compris, viande distribuée aux familles.":
    "أينما كنت، يذبح شيخنا المؤهل أضحيتك في مدغشقر وفق السنة. نصوّر الذبح ونرسل إليك الفيديو عبر البريد الإلكتروني. {price}\u00a0€ شاملة كل شيء، واللحم للعائلات المحتاجة.",
  "Conforme à la Sunnah": "وفق السنة",
  "Preuve vidéo par email": "فيديو عبر البريد الإلكتروني",
  "Cheikh diplômé": "شيخ مؤهل",
  "LISTE D'ATTENTE {year}": "قائمة انتظار {year}",
  "RÉSERVER MON SACRIFICE — {price}€": "احجز أضحيتي — {price}\u00a0€",
  "Comment ça marche": "كيف تعمل الخدمة",
  "Distribution de l'Aïd 2026, Madagascar": "توزيع عيد 2026، مدغشقر",
  "Paiement 100% sécurisé": "دفع آمن 100%",
  "Stripe · Données protégées": "عبر Stripe · بياناتك محمية",
  "Vidéo nominative": "فيديو باسمك",
  "Reçue par email, à votre nom": "يصلك عبر البريد الإلكتروني",
  "Cheikh Chamsouddin · Sunnah": "الشيخ شمس الدين · وفق السنة",
  "+{count} sacrifices · depuis {year}": "أكثر من {count} أضحية · منذ {year}",
  "{rating}/5 sur Google ({count} avis)": "{rating}/5 على Google (عدد التقييمات: {count})",
  "Sécurisez votre sacrifice": "اضمن أضحيتك",

  // ─── Accueil : étapes ────────────────────────────────────────────────
  "VOUS COMMANDEZ": "تحجز",
  "De 1 à {max} moutons par commande": "من خروف واحد إلى {max} في كل حجز",
  "Indiquez un nom pour chaque sacrifice": "تكتب اسمًا لكل أضحية",
  "ON PRÉPARE": "نُعدّ الأضحية",
  "Votre mouton est réservé": "نخصص لك خروفًا",
  "Élevé en plein air": "يُربّى في الهواء الطلق",
  "Sélectionné avec soin": "نختاره بعناية",
  "LE SACRIFICE": "الذبح",
  "Sacrifice conforme à la Sunnah": "ذبح وفق السنة",
  "Par notre cheikh diplômé": "على يد شيخنا المؤهل",
  "Filmé en votre nom": "مصوَّر باسمك",
  "VOUS RECEVEZ": "يصلك الفيديو",
  "Au nom que vous avez indiqué": "بالاسم الذي كتبته",
  "Envoyée par email": "عبر البريد الإلكتروني",
  "4 ÉTAPES, C'EST TOUT": "4 خطوات فقط",
  "C'EST TOUT": "فقط",
  "Un processus simple, transparent et conforme.": "خدمة بسيطة وواضحة ووفق السنة.",
  "Commencer maintenant — {price}€": "ابدأ الآن — {price}\u00a0€",
  "Moins de 2 minutes pour réserver votre sacrifice.": "يستغرق الحجز أقل من دقيقتين.",

  // ─── Accueil : Madagascar et avis ────────────────────────────────────
  "Preuve terrain": "من الميدان",
  "Nos moutons,": "خرافنا",
  "à Madagascar": "في مدغشقر",
  "Notre collaborateur sur place, au milieu du troupeau préparé pour l'Aïd 2026. Chaque animal est nominatif — votre commande = votre mouton.":
    "زميلنا في مدغشقر وسط القطيع المُعدّ لعيد 2026. كل خروف مخصص لاسم واحد: لكل حجز خروفه.",
  "Tananarive, Madagascar": "أنتاناناريفو، مدغشقر",
  "Lancer la vidéo : nos moutons à Madagascar": "تشغيل الفيديو: خرافنا في مدغشقر",
  "Notre collaborateur au milieu du troupeau de moutons à Madagascar": "زميلنا وسط قطيع الخراف في مدغشقر",
  "Vidéo prise sur place — durée 55 secondes": "صُوّر في المكان — 55 ثانية",
  "AVIS GOOGLE DE NOS CLIENTS": "تقييمات عملائنا على Google",
  "Toutes les voix de la communauté qui nous a fait confiance":
    "آراء من وثقوا بنا، معروضة بالفرنسية كما كتبوها.",
  "{count} avis Google": "عدد التقييمات على Google\u200f: {count}",
  "Avis Google": "تقييمات Google",
  "Une sélection d'avis publiés sur notre fiche Google publique, reproduits sans modification. Tous les avis sont consultables sur Google.":
    "مجموعة من التقييمات المنشورة على صفحتنا العامة في Google، ننقلها دون تعديل. ويمكنك قراءة كل التقييمات على Google.",
  "Voir tous nos avis Google": "كل تقييماتنا على Google",
  "Laisser un avis": "اكتب تقييمًا",

  // ─── Accueil : offre ─────────────────────────────────────────────────
  "Mouton sélectionné conforme aux critères islamiques": "خروف تتوفر فيه شروط الأضحية",
  "Sacrifice effectué par notre cheikh pendant les jours de l'Aïd": "يذبحه شيخنا في أيام العيد",
  "Preuve vidéo nominative envoyée par email": "فيديو باسمك يصلك عبر البريد الإلكتروني",
  "Distribution de la viande aux familles dans le besoin": "توزيع اللحم على العائلات المحتاجة",
  "Reçu numérique de votre sacrifice": "إيصال إلكتروني لأضحيتك",
  "VOTRE SACRIFICE COMPLET": "أضحيتك كاملة",
  "COMPLET": "كاملة",
  "Tout est inclus. Aucune surprise.": "السعر شامل كل شيء، دون مفاجآت.",
  "Places limitées": "عدد محدود",
  "Offre Aïd el-Kébir {year}": "عيد الأضحى {year}",
  "Par mouton · Tout inclus · TVA incluse": "للخروف الواحد · شامل كل شيء · شامل الضريبة",
  "Jusqu'à {max} moutons par commande, chacun à son nom et avec sa vidéo":
    "حتى {max} خراف في الحجز الواحد، لكل خروف اسمه وفيديو خاص به",
  "S'INSCRIRE À LA LISTE D'ATTENTE {year}": "التسجيل في قائمة انتظار {year}",
  "RÉSERVER MON SACRIFICE MAINTENANT": "احجز أضحيتي الآن",

  // ─── Accueil : cheikh ────────────────────────────────────────────────
  "Cheikh Chamsouddin, ambassadeur Qurbaniya": "الشيخ شمس الدين، سفير Qurbaniya",
  "Notre ambassadeur": "سفيرنا",
  "CHEIKH CHAMSOUDDIN, <b>VOTRE GARANT</b> DE CONFIANCE": "الشيخ شمس الدين، <b>ضمان ثقتك</b>",
  "Cheikh Chamsouddin accompagne Qurbaniya en tant qu'ambassadeur. Fort de sa formation en sciences islamiques, il veille à ce que chaque sacrifice soit nominatif, accompli selon les conditions de la Sunnah, et filmé pour que vous receviez la preuve vidéo.":
    "الشيخ شمس الدين سفير Qurbaniya. درس العلوم الشرعية، ويحرص على أن تُذبح كل أضحية باسم صاحبها ووفق شروط السنة، وأن تُصوَّر ليصلك الفيديو.",
  "Formation Charia": "دراسة شرعية",
  "Sacrifice nominatif": "أضحية باسمك",
  "Je recommande Qurbaniya à la communauté musulmane de France : un sacrifice conforme à la Sunnah, transparent, et accompli comme si vous étiez présent.":
    "أوصي المسلمين في فرنسا بخدمة Qurbaniya: أضحية وفق السنة، بكل شفافية، كأنك حاضر.",
  "Confier mon sacrifice au cheikh — {price}€": "أوكّل الشيخ بأضحيتي — {price}\u00a0€",
  "Message audio": "رسالة صوتية",
  "Écoutez": "استمع إلى",
  "1 minute 42 — notre ambassadeur explique le service en quelques mots":
    "دقيقة و42 ثانية، بالفرنسية مع ترجمة عربية: سفيرنا يشرح الخدمة",
  "Ambassadeur · Conformité Sounnah": "سفير · وفق السنة",
  "« Je m'assure personnellement que chaque sacrifice est accompli avec votre intention, dans le respect total de la Sounnah… »":
    "«أحرص شخصيًا على أن تُذبح كل أضحية بنيّتك، مع الالتزام التام بالسنة…»",
  "Pause": "إيقاف مؤقت",
  "Lecture": "تشغيل",
  "Progression audio": "موضع التشغيل",
  "Activer le son": "تشغيل الصوت",
  "Couper le son": "كتم الصوت",
  "Message enregistré pour la communauté musulmane francophone": "رسالة مسجّلة بالفرنسية للمسلمين الناطقين بها",

  // ─── Accueil : FAQ et fin de page ────────────────────────────────────
  "QUESTIONS FRÉQUENTES": "أسئلة شائعة",
  "FRÉQUENTES": "شائعة",
  "Tout ce que vous devez savoir avant de commander.": "كل ما تحتاج إلى معرفته قبل الحجز.",
  "Une autre question ? Écrivez-nous sur WhatsApp →": "سؤال آخر؟ راسلنا عبر واتساب ←",
  "Ne manquez pas": "لا تفوّت",
  "votre sacrifice": "أضحيتك",
  "soyez prévenu de l'ouverture": "نُعلمك عند فتح الحجز",
  "Les réservations ouvrent le {date}, à {price} € tout inclus. Laissez votre email : nous vous prévenons dès l'ouverture.":
    "يفتح الحجز في {date} بسعر {price}\u00a0€ شاملًا كل شيء. اترك بريدك الإلكتروني وسنراسلك فور فتحه.",
  "Le nombre de moutons est limité. Laissez votre email : nous vous prévenons dès l'ouverture des réservations.":
    "عدد الخراف محدود. اترك بريدك الإلكتروني وسنراسلك فور فتح الحجز.",
  "Le nombre de moutons est limité. Réservez maintenant pour être sûr d'avoir le vôtre le jour J.":
    "عدد الخراف محدود. احجز الآن لتضمن خروفك يوم العيد.",

  // ─── Éléments flottants ──────────────────────────────────────────────
  "Complet pour {year}": "اكتمل العدد لسنة {year}",
  "Aïd {year} : clos": "عيد {year}: أُغلق الحجز",
  "Bientôt ouvert": "يفتح قريبًا",
  "Dernières places": "آخر الخراف",
  "Sacrifice à": "أضحية بسعر",
  "M'inscrire →": "سجّلني ←",
  "Réserver →": "احجز ←",
  "Une question ?": "لديك سؤال؟",
  "blog": "المدونة",
  "FAQ": "أسئلة شائعة",
  "Une question ? Écrivez-nous sur WhatsApp": "لديك سؤال؟ راسلنا عبر واتساب",
  "Contacter sur WhatsApp": "تواصل معنا عبر واتساب",
  "Ne partez pas sans votre sacrifice": "لا تغادر قبل حجز أضحيتك",
  "Réserver maintenant →": "احجز الآن ←",
  "Service en activité depuis {year} · Vidéo nominative garantie": "خدمة قائمة منذ {year} · فيديو باسمك مضمون",
  "Chaque sacrifice est filmé et envoyé par email": "نصوّر كل أضحية ونرسل الفيديو عبر البريد الإلكتروني",
  "Sacrifice conforme à la Sunnah, effectué par un cheikh diplômé": "ذبح وفق السنة على يد شيخ مؤهل",
  "Confiez votre sacrifice, concentrez-vous sur la spiritualité": "وكّلنا بأضحيتك وتفرّغ لعبادتك",
  "il y a {n} min": "منذ {n} د",
  "il y a {n}h": "منذ {n} س",
  "vient de réserver son sacrifice": "حجز أضحيته للتو",

  // ─── Commande : page et liste d'attente ──────────────────────────────
  "Commander": "الحجز",
  "Commander mon sacrifice": "حجز أضحيتي",
  "RÉSERVATIONS <b>AÏD {year} COMPLÈTES</b>": "حجز عيد {year}: <b>اكتمل العدد</b>",
  "COMMANDER MON MOUTON <b>POUR L'AÏD {year}</b>": "احجز أضحيتك <b>لعيد {year}</b>",
  "RÉSERVATIONS <b>AÏD {year} : BIENTÔT</b>": "حجز عيد {year}: <b>قريبًا</b>",
  "RÉSERVATIONS <b>AÏD {year} CLOSES</b>": "حجز عيد {year}: <b>مغلق</b>",
  "Toutes les places sont prises. Une réservation peut se libérer — inscrivez-vous sur la liste d'attente ci-dessous.":
    "حُجزت كل الخراف. قد يتوفر خروف لاحقًا: سجّل في قائمة الانتظار أدناه.",
  "Sacrifice le <b>{date}</b>. Vidéo nominative par email, viande aux nécessiteux. <b>{price}€ tout inclus.</b>":
    "الذبح يوم <b>{date}</b>. فيديو باسمك عبر البريد الإلكتروني، واللحم للعائلات المحتاجة. <b>{price}\u00a0€ شاملة كل شيء.</b>",
  "Les réservations ouvrent le {date}. <b>{price}€ tout inclus.</b>":
    "يفتح الحجز في {date}. <b>{price}\u00a0€ شاملة كل شيء.</b>",
  "Les réservations ouvrent prochainement. <b>{price}€ tout inclus.</b>":
    "يفتح الحجز قريبًا. <b>{price}\u00a0€ شاملة كل شيء.</b>",
  "L'Aïd al-Adha {year} est passé. Les commandes pour l'édition {next} ouvriront en début d'année prochaine.":
    "انقضى عيد الأضحى {year}. يفتح الحجز لعيد {next} في بداية السنة القادمة.",
  "Avis de nos clients": "آراء عملائنا",
  "Ils nous ont fait confiance": "وثقوا بنا",
  "Ils nous ont fait confiance pour leur sacrifice": "وكّلونا بأضاحيهم (آراء بالفرنسية)",
  "Complet — liste d'attente": "اكتمل العدد — قائمة الانتظار",
  "Réservations complètes pour l'Aïd al-Adha {year}": "اكتمل العدد لعيد الأضحى {year}",
  "Inscrivez-vous sur la liste d'attente — une place peut se libérer":
    "سجّل في قائمة الانتظار: قد يتوفر خروف لاحقًا",
  "Clôture des commandes : {date}": "إغلاق الحجز: {date}",
  "Vous êtes inscrit(e) pour l’Aïd {year}": "تم تسجيلك لعيد {year}",
  "Vous êtes sur la liste d’attente": "أنت على قائمة الانتظار",
  "Nous vous écrivons <b>dès que les réservations Aïd {year} ouvriront</b>, en priorité aux personnes inscrites.":
    "سنراسلك <b>فور فتح الحجز لعيد {year}</b>، والأولوية للمسجلين.",
  "D'ici là, gardez un œil sur votre boîte mail. Aucune relance entre temps.":
    "تابع بريدك الإلكتروني. لن نرسل إليك شيئًا آخر قبل ذلك.",
  "Nous vous écrivons par email <b>dès qu'une place se libère</b>. Notre fournisseur peut débloquer du stock supplémentaire jusqu'à la veille de l'Aïd.":
    "سنراسلك عبر البريد الإلكتروني <b>فور توفر خروف</b>. قد يوفر لنا المورّد خرافًا إضافية حتى اليوم السابق للعيد.",
  "Pour augmenter vos chances, contactez-nous aussi sur WhatsApp — la priorité va aux personnes que nous avons en direct.":
    "لتزيد فرصتك، راسلنا أيضًا عبر واتساب: الأولوية لمن نتواصل معهم مباشرة.",
  "Salam, je suis sur la liste d'attente Aïd {year}, prévenez-moi en priorité si une place se libère 🙏":
    "السلام عليكم، أنا على قائمة انتظار عيد {year}. أرجو إعلامي إذا توفر خروف 🙏",
  "Me prévenir sur WhatsApp": "أعلموني عبر واتساب",
  "Soyez prévenu(e) de l’ouverture Aïd {year}": "نُعلمك عند فتح الحجز لعيد {year}",
  "Les réservations Aïd {year} sont closes": "أُغلق الحجز لعيد {year}",
  "Réservations complètes pour l’Aïd {year}": "اكتمل العدد لعيد {year}",
  "Laissez-nous votre email : nous vous écrivons <b>dès l'ouverture</b>, avant l'annonce aux clients des éditions précédentes. L'inscription est gratuite et ne vous engage à rien.":
    "اترك بريدك الإلكتروني وسنراسلك <b>فور فتح الحجز</b>، قبل إعلام عملاء السنوات السابقة. التسجيل مجاني ولا يُلزمك بشيء.",
  "L'Aïd al-Adha {year} est passé. Les commandes pour l'<b>édition {next}</b> ouvriront en début d'année prochaine. Inscrivez-vous ci-dessous pour être prévenu(e) en priorité dès l'ouverture.":
    "انقضى عيد الأضحى {year}. يفتح الحجز لـ<b>عيد {next}</b> في بداية السنة القادمة. سجّل أدناه لتكون من أول من نُعلمهم.",
  "Tous les moutons disponibles ont été réservés. <b>Une place peut se libérer</b> (annulation, stock supplémentaire débloqué par notre fournisseur). Inscrivez-vous sur la liste d'attente, nous vous écrivons dès qu'une réservation est de nouveau possible.":
    "حُجزت كل الخراف المتاحة. <b>قد يتوفر خروف لاحقًا</b> (إلغاء حجز، أو خراف إضافية من المورّد). سجّل في قائمة الانتظار وسنراسلك فور إمكان الحجز من جديد.",
  "Prénom": "الاسم الأول",
  "Email": "البريد الإلكتروني",
  "vous@email.com": "you@email.com",
  "Téléphone": "الهاتف",
  "(optionnel — WhatsApp pour priorité)": "(اختياري، واتساب يمنحك الأولوية)",
  "(optionnel)": "(اختياري)",
  "06 12 34 56 78": "+33 6 12 34 56 78",
  "Inscription…": "جارٍ التسجيل…",
  "M'inscrire sur la liste d'attente": "سجّلني في قائمة الانتظار",
  "Une question ? Contactez-nous directement :": "لديك سؤال؟ تواصل معنا مباشرة:",
  "Salam, je voudrais des nouvelles concernant la liste d'attente Aïd {year}":
    "السلام عليكم، لدي سؤال عن قائمة انتظار عيد {year}",
  "Prénom et email obligatoires.": "اكتب اسمك الأول وبريدك الإلكتروني.",
  "Vérifiez votre prénom et votre email.": "تحقّق من اسمك الأول وبريدك الإلكتروني.",
  "Trop de tentatives. Réessayez dans quelques minutes.": "محاولات كثيرة. حاول مرة أخرى بعد بضع دقائق.",
  "Erreur d'enregistrement. Réessayez dans quelques instants.": "تعذّر الحفظ. حاول مرة أخرى بعد قليل.",
  "Erreur d'enregistrement. Réessayez.": "تعذّر الحفظ. حاول مرة أخرى.",
  "Erreur serveur.": "حدث خطأ لدينا. حاول مرة أخرى.",
  "Erreur réseau. Réessayez dans quelques instants.": "خطأ في الاتصال. حاول مرة أخرى بعد قليل.",

  // ─── Commande : formulaire ───────────────────────────────────────────
  "Famille {name}": "عائلة {name}",
  "Votre paiement n'a pas été effectué": "لم يتم الدفع",
  "Rien n'a été débité. Vérifiez vos informations ci-dessous, puis reprenez quand vous le souhaitez. Si votre carte a été refusée, vérifiez son plafond de paiement auprès de votre banque ou essayez une autre carte.":
    "لم يُخصم أي مبلغ. راجع بياناتك أدناه ثم أكمل متى شئت. إذا رُفضت بطاقتك، فتحقّق من حدّ الدفع لدى بنكك أو جرّب بطاقة أخرى.",
  "Vos informations": "بياناتك",
  "Nom": "اسم العائلة",
  "Mohamed": "محمد",
  "Ben Ali": "بن علي",
  "Votre vidéo sera envoyée à cette adresse": "نرسل الفيديو إلى هذا العنوان",
  "votre@email.com": "you@email.com",
  "De préférence un numéro WhatsApp : nous y envoyons aussi la vidéo, quand c'est possible":
    "مع رمز البلد، ويُفضّل رقم واتساب: نرسل إليه الفيديو أيضًا عندما يكون ذلك ممكنًا",
  "+33 6 12 34 56 78": "+33 6 12 34 56 78",
  "Nombre de sacrifices": "عدد الأضاحي",
  "Chaque sacrifice a sa propre intention, son nom et sa vidéo.": "لكل أضحية نيّتها واسمها وفيديو خاص بها.",
  "Un sacrifice": "أضحية واحدة",
  "Pour vous ou un proche": "عنك أو عن أحد أقاربك",
  "Deux sacrifices": "أضحيتان",
  "Vous et un proche": "عنك وعن أحد أقاربك",
  "Trois sacrifices": "ثلاث أضاحٍ",
  "Vous et deux proches": "عنك وعن اثنين من أقاربك",
  "Cinq sacrifices": "خمس أضاحٍ",
  "Pour votre foyer": "عن أهل بيتك",
  "Le plus populaire": "الأكثر طلبًا",
  "Autre quantité (notamment 4 sacrifices)": "عدد آخر (مثل 4 أضاحٍ)",
  "{n} sacrifices": "عدد الأضاحي: {n}",
  "{n} sacrifice": "عدد الأضاحي: {n}",
  "Au-delà de 5,": "لأكثر من 5 أضاحٍ،",
  "Bonjour, je souhaite réserver plus de 5 sacrifices": "السلام عليكم، أريد حجز أكثر من 5 أضاحٍ",
  "contactez-nous sur WhatsApp": "راسلنا عبر واتساب",
  "Votre {nth} sacrifice": "أضحيتك {nth}",
  "Votre sacrifice": "أضحيتك",
  "Intention": "النيّة",
  "Pour moi": "عن نفسي",
  "Ma famille": "عن عائلتي",
  "En sadaqa": "صدقة",
  "Nom prononcé lors du sacrifice": "الاسم الذي يُذكر عند الذبح",
  "Nom prononcé pour votre famille": "الاسم الذي يُذكر عن عائلتك",
  "Prénom du proche, vivant ou défunt": "اسم قريبك، حيًّا كان أو متوفى",
  "Prénom prononcé lors du sacrifice": "الاسم الأول الذي يُذكر عند الذبح",
  "Le sacrifice est accompli à ce nom.": "تُذبح الأضحية بهذا الاسم.",
  "Le sacrifice est accompli à ce nom. Modifiez-le si besoin.": "تُذبح الأضحية بهذا الاسم. عدّله إذا لزم الأمر.",
  "Ex : Fatima": "مثال: فاطمة",
  "Ex : Famille Ben Ali": "مثال: عائلة بن علي",
  "Prénom du proche / défunt": "اسم قريبك",
  "Votre prénom": "اسمك الأول",
  "J'offre ce sacrifice en cadeau": "هذه الأضحية هدية",
  "Ajoutez un message et prévenez votre proche par email": "أضف رسالة وأعلم قريبك عبر البريد الإلكتروني",
  "Nom du bénéficiaire": "اسم من تُهدى إليه",
  "Prénom et nom du bénéficiaire": "اسمه الأول واسم عائلته",
  "Message personnalisé": "رسالة شخصية",
  "Apparaîtra sur la confirmation envoyée au bénéficiaire (max. 500 caractères)":
    "تظهر في الرسالة المرسلة إليه (500 حرف كحد أقصى)",
  "Un petit message pour accompagner le cadeau...": "كلمة ترافق هديتك...",
  "Envoyer la confirmation et la vidéo au bénéficiaire par email": "إرسال التأكيد والفيديو إليه عبر البريد الإلكتروني",
  "Email du bénéficiaire": "بريده الإلكتروني",
  "email@du.beneficiaire": "name@email.com",
  "Vous avez parrainé un proche en {year} ? Utiliser votre avoir": "دعوت أحد أقاربك في {year}؟ استعمل رصيدك",
  "Votre code de parrainage {year}": "رمز الدعوة الخاص بك لسنة {year}",
  "6 caractères. Avoir de {price}€ si l'un de vos proches a commandé avec votre code en {year}, avec l'adresse email de votre commande.":
    "6 أحرف. رصيد {price}\u00a0€ إذا حجز أحد أقاربك برمزك في {year}. استعمل البريد الإلكتروني الذي حجزت به.",
  "Avoir de {price}€ appliqué. Merci d'avoir fait connaître Qurbaniya.":
    "خُصم رصيد {price}\u00a0€. شكرًا لأنك عرّفت بخدمة Qurbaniya.",
  "Ce code n'est pas rattaché à cette adresse email. Utilisez l'adresse de votre commande 2026.":
    "هذا الرمز غير مرتبط بهذا البريد الإلكتروني. استعمل البريد الذي حجزت به في 2026.",
  "Ce code ne donne pas droit à un avoir.": "هذا الرمز لا يمنح رصيدًا.",
  "Votre avoir a déjà été utilisé.": "سبق استعمال رصيدك.",
  "Vérification impossible pour le moment, réessayez dans quelques minutes.":
    "تعذّر التحقق من الرمز الآن. حاول مرة أخرى بعد بضع دقائق.",
  "Code inconnu, vérifiez l'orthographe.": "رمز غير معروف. تحقّق من كتابته.",
  "Paiement": "الدفع",
  "Carte bancaire": "بطاقة بنكية",
  "Visa, Mastercard, Apple Pay ou Google Pay, via Stripe":
    "فيزا أو ماستركارد أو Apple Pay أو Google Pay عبر Stripe. الدفع باليورو. صفحة الدفع غير متوفرة بالعربية.",
  "Total · {n} moutons à {price}€": "المجموع · عدد الخراف: {n}، سعر الواحد {price}\u00a0€",
  "Total": "المجموع",
  "avoir de {price}€": "رصيد {price}\u00a0€",
  "Réservations complètes": "اكتمل العدد",
  "Commande non enregistrée": "لم يُسجَّل حجزك",
  "Rechargez la page pour vous inscrire sur la liste d'attente — nous vous prévenons dès qu'une place se libère.":
    "أعد تحميل الصفحة للتسجيل في قائمة الانتظار. سنراسلك فور توفر خروف.",
  "Redirection en cours...": "جارٍ الانتقال إلى صفحة الدفع...",
  "FINALISER MA COMMANDE — {price}€": "إتمام الحجز — {price}\u00a0€",
  "Paiement 100% sécurisé · Données chiffrées SSL": "دفع آمن 100% · بيانات مشفّرة SSL",
  "En validant votre commande, vous acceptez nos": "بإتمام الحجز، فأنت توافق على",
  "conditions générales de vente": "شروط البيع (بالفرنسية)",
  "et notre": "و",
  "politique de confidentialité": "سياسة الخصوصية (بالفرنسية)",
  "Votre commande": "حجزك",
  "{n} moutons": "عدد الخراف: {n}",
  "Mouton": "خروف واحد",
  "Avoir": "الرصيد",
  "Une vidéo par sacrifice": "فيديو لكل أضحية",

  // ─── Commande : validation (lib/validations.ts, via t.loose) ─────────
  "Prénom requis (min. 2 caractères)": "اكتب اسمك الأول (حرفان على الأقل)",
  "Prénom trop long": "الاسم الأول طويل جدًا",
  "Nom requis (min. 2 caractères)": "اكتب اسم العائلة (حرفان على الأقل)",
  "Nom trop long": "الاسم طويل جدًا",
  "Email invalide": "اكتب بريدًا إلكترونيًا صحيحًا",
  "Téléphone requis, pour vous joindre si besoin": "اكتب رقم هاتفك لنتصل بك عند الحاجة",
  "Format invalide (chiffres, +, espaces, tirets uniquement)": "رقم غير صحيح (أرقام و+ ومسافات وشرطات فقط)",
  "Numéro invalide (au moins 9 chiffres)": "رقم غير صحيح (9 أرقام على الأقل)",
  "Au moins 1 sacrifice requis": "اختر أضحية واحدة على الأقل",
  "Maximum 5 sacrifices par commande — contactez-nous via WhatsApp pour davantage":
    "5 أضاحٍ كحد أقصى في الحجز الواحد. لعدد أكبر، راسلنا عبر واتساب",
  "Maximum 5 sacrifices": "5 أضاحٍ كحد أقصى",
  "Indiquez le nom pour ce sacrifice": "اكتب اسم صاحب هذه الأضحية",
  "Nom trop long (max. 80 caractères)": "الاسم طويل جدًا (80 حرفًا كحد أقصى)",
  "Veuillez choisir une intention": "اختر النيّة",
  "Message trop long (max. 500 caractères)": "الرسالة طويلة جدًا (500 حرف كحد أقصى)",
  "Email destinataire invalide": "اكتب بريدًا إلكترونيًا صحيحًا لمن تُهدى إليه الأضحية",
  "Code invalide (6 caractères)": "رمز غير صحيح (6 أحرف)",
  "Nom du bénéficiaire requis pour un cadeau": "اكتب اسم من تُهدى إليه الأضحية",
  "Email du bénéficiaire requis pour l'envoi automatique": "اكتب البريد الإلكتروني لمن تُهدى إليه الأضحية",

  // ─── Commande : réponses de /api/orders et page Stripe ───────────────
  "Les réservations pour l'Aïd al-Adha {year} ne sont pas encore ouvertes. Inscrivez-vous sur la liste d'attente pour être prévenu(e).":
    "لم يُفتح الحجز لعيد الأضحى {year} بعد. سجّل في قائمة الانتظار وسنُعلمك.",
  "Les réservations pour l'Aïd al-Adha {year} sont closes. La prochaine édition ouvrira début {next}.":
    "أُغلق الحجز لعيد الأضحى {year}. يفتح الحجز القادم في بداية {next}.",
  "Trop de tentatives en peu de temps. Réessayez dans quelques minutes ou contactez-nous sur WhatsApp.":
    "محاولات كثيرة في وقت قصير. حاول مرة أخرى بعد بضع دقائق أو راسلنا عبر واتساب.",
  "Les réservations pour l'Aïd {year} sont complètes. Contactez-nous pour être inscrit sur liste d'attente.":
    "اكتمل العدد لعيد {year}. تواصل معنا للتسجيل في قائمة الانتظار.",
  "Il ne reste que {left} mouton(s) disponible(s). Vous avez demandé {asked}. Ajustez votre commande ou contactez-nous via WhatsApp.":
    "عدد الخراف المتبقية: {left}. العدد الذي طلبته: {asked}. عدّل حجزك أو راسلنا عبر واتساب.",
  "Impossible d'enregistrer la commande. Réessayez dans quelques instants.":
    "تعذّر حفظ حجزك. حاول مرة أخرى بعد قليل.",
  "Erreur lors de la création de la commande.": "تعذّر إنشاء حجزك. راجع بياناتك ثم حاول مرة أخرى.",
  "Impossible de créer la commande pour le moment. Réessayez dans quelques instants ou contactez-nous.":
    "تعذّر إنشاء حجزك الآن. حاول مرة أخرى بعد قليل أو تواصل معنا.",
  "Erreur réseau pendant l'envoi. Vérifiez votre connexion et réessayez.":
    "خطأ في الاتصال. تحقّق من اتصالك بالإنترنت ثم حاول مرة أخرى.",
  "Avoir parrain {code}": "رصيد الدعوة {code}",
  "Sacrifice Mouton — Qurbaniya": "أضحية: خروف واحد — Qurbaniya",
  "Sacrifice {n} Moutons — Qurbaniya": "أضاحٍ، عدد الخراف: {n} — Qurbaniya",
  "Sacrifice au nom de {name} · Aïd el-Kébir {year}": "أضحية باسم {name} · عيد الأضحى {year}",
  "{n} sacrifices · Aïd el-Kébir {year} · noms : {names}": "عدد الأضاحي: {n} · عيد الأضحى {year} · الأسماء: {names}",

  // ─── Confirmation ────────────────────────────────────────────────────
  "Erreur lors de l'envoi. Réessayez plus tard.": "تعذّر إرسال الرسالة. حاول لاحقًا.",
  "Paiement non encore confirmé. Réessayez dans quelques secondes.": "لم يتأكد الدفع بعد. حاول بعد بضع ثوانٍ.",
  "Email renvoyé à {email}.": "أُعيد إرسال الرسالة إلى {email}.",
  "Erreur réseau. Réessayez plus tard.": "خطأ في الاتصال. حاول لاحقًا.",
  "Nous n'avons pas retrouvé cette commande. Si votre paiement a été débité, contactez-nous à":
    "لم نعثر على هذا الحجز. إذا خُصم المبلغ من حسابك، فراسلنا على",
  "Retour à l'accueil": "العودة إلى الرئيسية",
  "Lien invalide": "رابط غير صالح",
  "Cette page de confirmation n'a pas de référence de commande. Si votre paiement a été débité, contactez-nous à":
    "لا يوجد رقم حجز في هذه الصفحة. إذا خُصم المبلغ من حسابك، فراسلنا على",
  "BARAKALLAH <b>FIKOUM</b>": "بارك الله <b>فيك</b>",
  "Validation": "التحقق",
  "Confirmée": "تم التأكيد",
  "vos {n} sacrifices ont bien été enregistrés.": "تم تأكيد حجزك. عدد الأضاحي: {n}.",
  "votre sacrifice a bien été enregistré.": "تم تأكيد حجز أضحيتك.",
  "Validation du paiement…": "جارٍ التحقق من الدفع…",
  "Nous finalisons votre commande, merci de patienter quelques secondes.": "نُتمّ حجزك. يستغرق ذلك بضع ثوانٍ.",
  "Validation en cours pour": "جارٍ التحقق لحجز",
  "Validation plus longue que prévu": "يستغرق التحقق وقتًا أطول من المتوقع",
  "Certaines banques prennent quelques minutes à valider. Si votre paiement a été débité, contactez-nous via WhatsApp, nous vérifions au plus vite.":
    "تحتاج بعض البنوك إلى بضع دقائق للتأكيد. إذا خُصم المبلغ من حسابك، فراسلنا عبر واتساب وسنتحقق في أقرب وقت.",
  "Sacrifice de {n} moutons": "عدد الخراف: {n}",
  "Sacrifice Mouton": "أضحية: خروف واحد",
  "Commande": "رقم الحجز",
  "Nombre de moutons": "عدد الخراف",
  "{nth} sacrifice": "الأضحية {nth}",
  "Pour vous-même": "عن نفسك",
  "Pour votre famille": "عن عائلتك",
  "Année": "السنة",
  "Confirmé": "مؤكد",
  "En attente de validation": "في انتظار التأكيد",
  "Vos niyyah": "نيّاتك",
  "Votre niyyah": "نيّتك",
  "« {name} »": "«{name}»",
  "Qu'Allah les accepte de vous": "تقبّلها الله منك",
  "Qu'Allah l'accepte de vous": "تقبّلها الله منك",
  "à l'instant": "الآن",
  "il y a {n}s": "منذ {n} ث",
  "Email de confirmation": "رسالة التأكيد",
  "Envoyé à": "أُرسلت إلى",
  "Pensez à vérifier vos spams — il peut mettre 1 à 2 min à arriver.":
    "تحقّق أيضًا من مجلد الرسائل غير المرغوب فيها. قد تصل بعد دقيقة أو دقيقتين.",
  "Envoi en cours vers": "جارٍ الإرسال إلى",
  "Nous n'avons pas réussi à envoyer l'email à": "تعذّر إرسال الرسالة إلى",
  "Votre commande est bien enregistrée et payée. Vous pouvez relancer l'envoi ci-dessous ou conserver cette page.":
    "حجزك مسجّل ومدفوع. يمكنك إعادة الإرسال أدناه أو الاحتفاظ بهذه الصفحة.",
  "Renvoyer l'email": "إعادة إرسال الرسالة",
  "Je n'ai pas reçu l'email": "لم تصلني الرسالة",
  "Prochaines étapes": "الخطوات التالية",
  "Email de confirmation avec le récapitulatif de votre commande": "رسالة تأكيد فيها ملخص حجزك",
  "Rappel 7 jours avant le sacrifice": "تذكير قبل الذبح بسبعة أيام",
  "Notification le jour du sacrifice": "رسالة يوم الذبح",
  "Preuve vidéo par email — le jour de l'Aïd, jusqu'à 3 jours selon la zone":
    "الفيديو عبر البريد الإلكتروني: يوم العيد، أو خلال الأيام الثلاثة التالية بحسب المنطقة",
  "Bonjour, mon paiement pour la commande {ref} ne semble pas confirmé. Pouvez-vous vérifier ?":
    "السلام عليكم، يبدو أن الدفع للحجز {ref} لم يتأكد. هل يمكنكم التحقق؟",
  "inconnue": "غير معروف",
  "Que faire maintenant ?": "ماذا تفعل الآن؟",
  "Contactez-nous sur WhatsApp en donnant votre référence, nous vérifions votre paiement manuellement au plus vite.":
    "راسلنا عبر واتساب مع رقم حجزك وسنتحقق من الدفع في أقرب وقت.",
  "Contacter le support WhatsApp": "تواصل معنا عبر واتساب",
  "SUIVRE MA COMMANDE": "متابعة حجزي",
  "Imprimer / Sauvegarder en PDF": "طباعة أو حفظ PDF",

  // ─── Suivi et vidéo ──────────────────────────────────────────────────
  "Connexion impossible. Vérifiez votre réseau et réessayez.": "تعذّر الاتصال. تحقّق من الإنترنت ثم حاول مرة أخرى.",
  "Email de la commande": "البريد الإلكتروني الذي حجزت به",
  "vous@exemple.com": "you@example.com",
  "Numéro de commande": "رقم الحجز",
  "Indiqué sur votre confirmation de commande et dans l'email reçu après paiement.":
    "تجده في صفحة تأكيد الحجز وفي الرسالة التي وصلتك بعد الدفع.",
  "Recherche…": "جارٍ البحث…",
  "Voir ma vidéo": "مشاهدة الفيديو",
  "Voici votre vidéo nominative": "هذا هو الفيديو الخاص بك",
  "Sacrifice au nom de": "أضحية باسم",
  "Télécharger la vidéo": "تنزيل الفيديو",
  "Les liens de visionnage sont temporaires (2 h). Rechargez la page pour les régénérer si besoin.":
    "تعمل هذه الروابط لمدة ساعتين. أعد البحث للحصول على روابط جديدة.",
  "Votre vidéo n'est pas encore disponible. Voici où en est votre commande": "الفيديو غير جاهز بعد. هذه حالة حجزك",
  "Suivi du sacrifice": "متابعة الأضحية",
  "Vous recevrez aussi votre vidéo par email dès qu'elle sera prête.":
    "سنرسل إليك الفيديو أيضًا عبر البريد الإلكتروني فور جاهزيته.",
  "Suivi détaillé": "متابعة مفصّلة",
  "Bonjour, une question sur ma commande {ref}.": "السلام عليكم، لدي سؤال عن حجزي {ref}.",
  "Nous écrire": "راسلنا",
  "Vidéo introuvable": "لم نعثر على الحجز",
  "Bonjour, je n'arrive pas à retrouver ma vidéo de sacrifice.": "السلام عليكم، لا أجد فيديو أضحيتي.",
  "Nous écrire sur WhatsApp": "راسلنا عبر واتساب",
  "Aucune commande ne correspond à cet email et ce numéro. Vérifiez votre saisie ou contactez-nous sur WhatsApp.":
    "لا يوجد حجز بهذا البريد الإلكتروني وهذا الرقم. راجع ما كتبته أو راسلنا عبر واتساب.",
  "Erreur technique. Réessayez plus tard.": "حدث خطأ لدينا. حاول لاحقًا.",
  "Erreur lors de la préparation de la vidéo.": "تعذّر تجهيز الفيديو. حاول لاحقًا.",
  "As-salâmu ʿalaykum {name},": "السلام عليكم {name}،",
  "Niyyah": "الأضحية عن",
  "Référence {ref}": "رقم الحجز {ref}",
  "Bonjour": "السلام عليكم",
  "Voici l'avancement de votre sacrifice pour l'Aïd al-Adha {year}.": "هذه حالة أضحيتك لعيد الأضحى {year}.",
  "Montant": "المبلغ",
  "Statut": "الحالة",
  "En attente": "في الانتظار",
  "Payée": "مدفوع",
  "Non aboutie": "لم يكتمل",
  "Remboursée": "أُعيد المبلغ",
  "Une question sur votre commande ?": "لديك سؤال عن حجزك؟",
  "Bonjour, j'ai une question concernant ma commande {ref}": "السلام عليكم، لدي سؤال عن حجزي {ref}",
  "Consulter la FAQ": "قراءة الأسئلة الشائعة",
  "Commande reçue": "وصلنا حجزك",
  "Votre commande a bien été enregistrée.": "تم تسجيل حجزك.",
  "Commande remboursée": "أُعيد المبلغ",
  "Votre commande a été annulée et intégralement remboursée sur votre moyen de paiement.":
    "أُلغي حجزك وأُعيد المبلغ كاملًا إلى وسيلة الدفع التي استعملتها.",
  "Paiement confirmé": "تأكد الدفع",
  "Votre paiement a été validé par notre prestataire bancaire.": "تم قبول الدفع.",
  "En attente de la confirmation de votre paiement.": "في انتظار تأكيد الدفع.",
  "Sacrifice effectué": "ذبح الأضحية",
  "Votre sacrifice a été effectué en votre nom par le cheikh, conformément à la Sounnah.":
    "ذبح الشيخ أضحيتك باسمك وفق السنة.",
  "Sacrifice prévu le {date}, jour de l'Aïd al-Adha.": "الموعد المتوقع: {date}، يوم عيد الأضحى.",
  "Votre vidéo vous a été envoyée par email. Vous pouvez aussi la retrouver sur la page « Ma vidéo », avec votre email et votre référence de commande.":
    "أرسلنا إليك الفيديو عبر البريد الإلكتروني. وتجده أيضًا في صفحة «حجزي والفيديو» ببريدك الإلكتروني ورقم حجزك.",
  "La vidéo est prête, mise à disposition imminente.": "الفيديو جاهز وسيصلك قريبًا جدًا.",
  "Disponible une fois le sacrifice accompli — le jour de l'Aïd, jusqu'aux 3 jours de l'Aïd selon la zone et les imprévus sur place.":
    "يتوفر بعد الذبح: يوم العيد، أو خلال الأيام الثلاثة التالية بحسب المنطقة والظروف هناك.",
};
