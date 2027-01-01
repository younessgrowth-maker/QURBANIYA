import { SERVICE_SINCE_YEAR } from "@/lib/constants";
import { blogArticlePath, type Locale } from "@/lib/i18n";

/**
 * Textes de l'habillage du site (menu, pied de page, encart de réservation,
 * formulaire de liste d'attente) dans chaque langue. Lus via `useUi()`.
 */
export interface UiStrings {
  nav: { label: string; href: string }[];
  account: string;
  /** Espace client en français ; page de suivi dans une langue au parcours complet. */
  accountHref: string;
  mainNav: string;
  openMenu: string;
  closeMenu: string;
  home: string;
  chooseLanguage: string;
  opensOn: (date: string) => string;
  opensSoon: string;
  waitlistButton: (year: string) => string;
  /** Avant l'ouverture. « Liste d'attente » est réservé à une édition complète. */
  notifyButton: string;
  orderButton: (price: number) => string;
  footer: {
    tagline: string;
    links: string;
    order: string;
    legal: string;
    terms: string;
    privacy: string;
    rights: string;
    securePayment: string;
    contact: string;
    blog: string;
  };
  /** Équivalent indicatif du prix dans la monnaie du visiteur. */
  localPrice: (amount: string) => string;
  sticky: { eid: string; waitlist: string; order: (price: number) => string };
  cta: {
    waitlistTitle: (year: string) => string;
    orderTitle: (year: string, price: number) => string;
    opening: (date: string, price: number) => string;
    included: string;
    order: string;
    notify: (year: string) => string;
  };
  form: {
    firstName: string;
    email: string;
    submit: string;
    sending: string;
    done: (year: string) => string;
    free: string;
    data: string;
    error: string;
  };
  share: { button: string; message: (year: string) => string };
  guide: {
    updated: (date: string) => string;
    brief: string;
    faq: string;
    more: string;
    all: string;
    breadcrumb: string;
    readIn: string;
    read: string;
  };
  whatsapp: { label: string; message?: string };
}

export const UI: Record<Locale, UiStrings> = {
  fr: {
    nav: [
      { label: "Comment ça marche", href: "#comment-ca-marche" },
      { label: "Avis", href: "#avis-google" },
      { label: "Nos actions", href: "/impact" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "#faq" },
      { label: "Ma vidéo", href: "/ma-video" },
    ],
    account: "Mon espace",
    accountHref: "/mes-commandes",
    mainNav: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    home: "Accueil",
    chooseLanguage: "Sélectionner la langue",
    opensOn: (d) => `Ouverture le ${d}`,
    opensSoon: "Ouverture prochaine",
    waitlistButton: (y) => `LISTE D'ATTENTE ${y}`,
    notifyButton: "Me prévenir de l'ouverture",
    orderButton: (p) => `COMMANDER — ${p}€`,
    footer: {
      tagline: `Votre sacrifice conforme à la Sunnah, filmé et envoyé en preuve vidéo par email. Au service des familles musulmanes depuis ${SERVICE_SINCE_YEAR}.`,
      links: "Liens utiles",
      order: "Commander mon sacrifice",
      legal: "Mentions légales",
      terms: "CGV",
      privacy: "Confidentialité",
      rights: "Tous droits réservés",
      securePayment: "Paiement sécurisé",
      contact: "Contact",
      blog: "Blog",
    },
    sticky: {
      eid: "Aïd",
      waitlist: "M'inscrire sur la liste d'attente",
      order: (p) => `Réserver mon mouton — ${p}€`,
    },
    localPrice: (a) => `Environ ${a} dans votre monnaie, frais de change compris`,
    cta: {
      waitlistTitle: (y) => `Aïd ${y} : soyez prévenu de l'ouverture`,
      orderTitle: (y, p) => `Votre sacrifice pour l'Aïd ${y} : ${p} € tout inclus`,
      opening: (d, p) =>
        `Les réservations ouvrent le ${d}, à ${p} € tout inclus. Laissez votre email : nous vous prévenons dès l'ouverture.`,
      included: "Mouton, sacrifice, vidéo nominative et distribution de la viande.",
      order: "Réserver mon mouton",
      notify: (y) => `Être prévenu pour l'Aïd ${y}`,
    },
    form: {
      firstName: "Prénom",
      email: "Email",
      submit: "Me prévenir de l'ouverture",
      sending: "Inscription…",
      done: (y) => `C'est noté : nous vous écrirons à l'ouverture des réservations ${y}.`,
      free: "Gratuit et sans engagement.",
      data: "Vos données",
      error: "Erreur d'enregistrement. Réessayez.",
    },
    share: {
      button: "Prévenir un proche sur WhatsApp",
      message: (y) =>
        `Salam, les réservations Qurbaniya pour l'Aïd ${y} vont ouvrir : le sacrifice est accompli à Madagascar au nom de la personne choisie, avec une vidéo. On peut laisser son email ici pour être prévenu :`,
    },
    guide: {
      updated: (d) => `Mis à jour le ${d}`,
      brief: "En bref",
      faq: "Questions fréquentes",
      more: "Pour aller plus loin",
      all: "Tous les articles",
      breadcrumb: "Fil d'Ariane",
      readIn: "Lire dans une autre langue",
      read: "Lire l'article",
    },
    whatsapp: { label: "Nous contacter sur WhatsApp" },
  },

  en: {
    nav: [
      { label: "How it works", href: "#comment-ca-marche" },
      { label: "Reviews", href: "#avis-google" },
      { label: "Eid date", href: blogArticlePath("date-aid-al-adha", "en") },
      { label: "Blog", href: "/en/blog" },
      { label: "FAQ", href: "#faq" },
    ],
    account: "My order and video",
    accountHref: "/en/my-video",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
    chooseLanguage: "Choose language",
    opensOn: (d) => `Opens on ${d}`,
    opensSoon: "Opening soon",
    waitlistButton: (y) => `WAITING LIST ${y}`,
    notifyButton: "Notify me when orders open",
    orderButton: (p) => `ORDER — €${p}`,
    footer: {
      tagline: `Your qurbani performed in line with the Sunnah, filmed and sent to you by email. Serving Muslim families since ${SERVICE_SINCE_YEAR}.`,
      links: "Useful links",
      order: "Order my qurbani",
      legal: "Legal notice (French)",
      terms: "Terms of sale (French)",
      privacy: "Privacy (French)",
      rights: "All rights reserved",
      securePayment: "Secure payment",
      contact: "Contact",
      blog: "Blog",
    },
    sticky: {
      eid: "Eid",
      waitlist: "Join the waiting list",
      order: (p) => `Book my sheep — €${p}`,
    },
    localPrice: (a) => `About ${a} in your currency, conversion fee included`,
    cta: {
      waitlistTitle: (y) => `Eid ${y}: be told when booking opens`,
      orderTitle: (y, p) => `Your qurbani for Eid ${y}: €${p}, all included`,
      opening: (d, p) =>
        `Booking opens on ${d}, at €${p} all included. Leave your email and we will write to you when it opens.`,
      included: "Sheep, sacrifice, video with your name and distribution of the meat.",
      order: "Book my sheep",
      notify: (y) => `Notify me for Eid ${y}`,
    },
    form: {
      firstName: "First name",
      email: "Email",
      submit: "Notify me",
      sending: "Sending…",
      done: (y) => `Done. We will write to you when booking for ${y} opens.`,
      free: "Free, no commitment.",
      data: "Your data",
      error: "We could not save your details. Please check them and try again.",
    },
    share: {
      button: "Tell someone on WhatsApp",
      message: (y) =>
        `Salam, Qurbaniya will soon open booking for Eid ${y}: the sacrifice is performed in Madagascar in the name you choose, with a video. You can leave your email here to be told when it opens:`,
    },
    guide: {
      updated: (d) => `Updated on ${d}`,
      brief: "In short",
      faq: "Frequently asked questions",
      more: "Read next",
      all: "All articles",
      breadcrumb: "Breadcrumb",
      readIn: "Read in another language",
      read: "Read the article",
    },
    whatsapp: {
      label: "Contact us on WhatsApp",
      message: "Hello, I have a question about the Eid sacrifice with Qurbaniya.",
    },
  },

  es: {
    nav: [
      { label: "Cómo funciona", href: blogArticlePath("sacrifice-aid-en-ligne-comment-ca-marche", "es") },
      { label: "Fecha del Eid", href: blogArticlePath("date-aid-al-adha", "es") },
      { label: "Precios", href: blogArticlePath("prix-mouton-aid", "es") },
      { label: "Blog", href: "/es/blog" },
      { label: "Preguntas", href: "/es#faq" },
    ],
    account: "Mi cuenta",
    accountHref: "/mes-commandes",
    mainNav: "Navegación principal",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    home: "Inicio",
    chooseLanguage: "Elegir idioma",
    opensOn: (d) => `Apertura el ${d}`,
    opensSoon: "Próxima apertura",
    waitlistButton: (y) => `LISTA DE ESPERA ${y}`,
    notifyButton: "Avisarme de la apertura",
    orderButton: (p) => `RESERVAR — ${p} €`,
    footer: {
      tagline: `Su sacrificio conforme a la Sunna, grabado y enviado por correo electrónico. Al servicio de las familias musulmanas desde ${SERVICE_SINCE_YEAR}.`,
      links: "Enlaces útiles",
      order: "Reservar mi sacrificio",
      legal: "Aviso legal (en francés)",
      terms: "Condiciones de venta (en francés)",
      privacy: "Privacidad (en francés)",
      rights: "Todos los derechos reservados",
      securePayment: "Pago seguro",
      contact: "Contacto",
      blog: "Blog",
    },
    sticky: {
      eid: "Eid",
      waitlist: "Unirme a la lista de espera",
      order: (p) => `Reservar mi cordero — ${p} €`,
    },
    localPrice: (a) => `Unos ${a} en su moneda, comisión de cambio incluida`,
    cta: {
      waitlistTitle: (y) => `Eid ${y}: le avisamos de la apertura`,
      orderTitle: (y, p) => `Su sacrificio para el Eid ${y}: ${p} € todo incluido`,
      opening: (d, p) =>
        `Las reservas abren el ${d}, a ${p} € todo incluido. Déjenos su correo y le escribiremos cuando abran.`,
      included: "Cordero, sacrificio, vídeo con su nombre y reparto de la carne.",
      order: "Reservar mi cordero",
      notify: (y) => `Avisarme para el Eid ${y}`,
    },
    form: {
      firstName: "Nombre",
      email: "Correo electrónico",
      submit: "Avisarme",
      sending: "Enviando…",
      done: (y) => `Anotado. Le escribiremos cuando abran las reservas de ${y}.`,
      free: "Gratis y sin compromiso. Nuestros correos están en francés.",
      data: "Sus datos",
      error: "No hemos podido guardar sus datos. Revíselos e inténtelo de nuevo.",
    },
    share: {
      button: "Avisar a alguien por WhatsApp",
      message: (y) =>
        `Salam, Qurbaniya abrirá pronto las reservas para el Eid ${y}: el sacrificio se realiza en Madagascar a nombre de la persona elegida, con un vídeo. Se puede dejar el correo aquí para recibir el aviso:`,
    },
    guide: {
      updated: (d) => `Actualizado el ${d}`,
      brief: "En resumen",
      faq: "Preguntas frecuentes",
      more: "Para saber más",
      all: "Todos los artículos",
      breadcrumb: "Ruta de navegación",
      readIn: "Leer en otro idioma",
      read: "Leer el artículo",
    },
    whatsapp: {
      label: "Contactar por WhatsApp",
      message: "Hola, tengo una pregunta sobre el sacrificio del Eid con Qurbaniya.",
    },
  },

  ar: {
    nav: [
      { label: "كيف تعمل الخدمة", href: "#comment-ca-marche" },
      { label: "التقييمات", href: "#avis-google" },
      { label: "موعد العيد", href: blogArticlePath("date-aid-al-adha", "ar") },
      { label: "المدونة", href: "/ar/blog" },
      { label: "أسئلة شائعة", href: "#faq" },
    ],
    account: "حجزي والفيديو",
    accountHref: "/ar/my-video",
    mainNav: "القائمة الرئيسية",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    home: "الرئيسية",
    chooseLanguage: "اختيار اللغة",
    opensOn: (d) => `يفتح الحجز في ${d}`,
    opensSoon: "يفتح الحجز قريبًا",
    waitlistButton: (y) => `قائمة الانتظار ${y}`,
    notifyButton: "أعلموني عند فتح الحجز",
    orderButton: (p) => `احجز الآن — ${p} €`,
    footer: {
      tagline: `أضحيتك وفق السنة، مصوّرة ومرسلة إليك عبر البريد الإلكتروني. في خدمة العائلات المسلمة منذ ${SERVICE_SINCE_YEAR}.`,
      links: "روابط مفيدة",
      order: "حجز أضحيتي",
      legal: "البيانات القانونية (بالفرنسية)",
      terms: "شروط البيع (بالفرنسية)",
      privacy: "الخصوصية (بالفرنسية)",
      rights: "جميع الحقوق محفوظة",
      securePayment: "دفع آمن",
      contact: "اتصل بنا",
      blog: "المدونة",
    },
    sticky: {
      eid: "عيد",
      waitlist: "التسجيل في قائمة الانتظار",
      order: (p) => `احجز خروفي — ${p} €`,
    },
    localPrice: (a) => `حوالي ${a} بعملتك، شاملةً رسوم التحويل`,
    cta: {
      waitlistTitle: (y) => `عيد ${y}: نُعلمك عند فتح الحجز`,
      orderTitle: (y, p) => `أضحيتك لعيد ${y}: ${p} € شاملة كل شيء`,
      opening: (d, p) =>
        `يفتح الحجز في ${d} بسعر ${p} € شاملًا كل شيء. اترك بريدك الإلكتروني وسنراسلك عند فتح الحجز.`,
      included: "الخروف والذبح وفيديو باسمك وتوزيع اللحم.",
      order: "احجز خروفي",
      notify: (y) => `أعلموني بعيد ${y}`,
    },
    form: {
      firstName: "الاسم الأول",
      email: "البريد الإلكتروني",
      submit: "أعلموني",
      sending: "جارٍ التسجيل…",
      done: (y) => `تم التسجيل. سنراسلك عند فتح الحجز لعيد ${y}.`,
      free: "مجاني ودون أي التزام.",
      data: "بياناتك",
      error: "تعذّر حفظ بياناتك. تحقّق منها ثم حاول مرة أخرى.",
    },
    share: {
      button: "أخبر أحد أقاربك عبر واتساب",
      message: (y) =>
        `السلام عليكم، سيفتح Qurbaniya قريبًا الحجز لعيد ${y}: تُذبح الأضحية في مدغشقر باسم الشخص الذي تختاره، مع فيديو. يمكن ترك البريد الإلكتروني هنا للإعلام عند فتح الحجز:`,
    },
    guide: {
      updated: (d) => `آخر تحديث: ${d}`,
      brief: "باختصار",
      faq: "أسئلة شائعة",
      more: "اقرأ أيضًا",
      all: "كل المقالات",
      breadcrumb: "مسار التنقل",
      readIn: "اقرأ بلغة أخرى",
      read: "اقرأ المقال",
    },
    whatsapp: {
      label: "تواصل معنا عبر واتساب",
      message: "السلام عليكم، لدي سؤال عن أضحية العيد مع Qurbaniya.",
    },
  },

  tr: {
    nav: [
      { label: "Hizmetimiz", href: "/tr" },
      { label: "Arefe günü", href: blogArticlePath("jour-arafat", "tr") },
      { label: "Blog", href: "/tr/blog" },
      { label: "Sorular", href: "/tr#faq" },
    ],
    account: "Hesabım",
    accountHref: "/mes-commandes",
    mainNav: "Ana menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    home: "Ana sayfa",
    chooseLanguage: "Dil seçin",
    opensOn: (d) => `Açılış: ${d}`,
    opensSoon: "Yakında açılıyor",
    waitlistButton: (y) => `BEKLEME LİSTESİ ${y}`,
    notifyButton: "Açılışı bana haber ver",
    orderButton: (p) => `SİPARİŞ VER — ${p} €`,
    footer: {
      tagline: `Sünnete uygun kurbanınız, videoya alınır ve e-posta ile size gönderilir. ${SERVICE_SINCE_YEAR} yılından beri Müslüman ailelerin hizmetinde.`,
      links: "Faydalı bağlantılar",
      order: "Kurban siparişi ver",
      legal: "Yasal bilgiler (Fransızca)",
      terms: "Satış koşulları (Fransızca)",
      privacy: "Gizlilik (Fransızca)",
      rights: "Tüm hakları saklıdır",
      securePayment: "Güvenli ödeme",
      contact: "İletişim",
      blog: "Blog",
    },
    sticky: {
      eid: "Bayram",
      waitlist: "Bekleme listesine katıl",
      order: (p) => `Kurbanımı ayırt — ${p} €`,
    },
    localPrice: (a) => `Kendi para biriminizde yaklaşık ${a}, döviz çevirme ücreti dahil`,
    cta: {
      waitlistTitle: (y) => `Kurban Bayramı ${y}: açılışı size haber verelim`,
      orderTitle: (y, p) => `Kurban Bayramı ${y} için kurbanınız: her şey dahil ${p} €`,
      opening: (d, p) =>
        `Rezervasyonlar ${d} tarihinde, her şey dahil ${p} € fiyatla açılıyor. E-postanızı bırakın, açılışta size yazalım.`,
      included: "Koyun, kesim, adınıza özel video ve etin dağıtımı.",
      order: "Kurbanımı ayırt",
      notify: (y) => `Bayram ${y} için haber ver`,
    },
    form: {
      firstName: "Ad",
      email: "E-posta",
      submit: "Bana haber ver",
      sending: "Kaydediliyor…",
      done: (y) => `Kaydınız alındı. ${y} rezervasyonları açılınca size yazacağız.`,
      free: "Ücretsizdir, bağlayıcı değildir. E-postalarımız Fransızcadır.",
      data: "Verileriniz",
      error: "Bilgileriniz kaydedilemedi. Kontrol edip tekrar deneyin.",
    },
    share: {
      button: "WhatsApp ile bir yakınınıza haber verin",
      message: (y) =>
        `Selam, Qurbaniya yakında ${y} Kurban Bayramı için rezervasyonları açıyor: kurban, seçtiğiniz kişinin adına Madagaskar'da kesilir ve videosu gönderilir. Açılıştan haberdar olmak için e-posta buraya bırakılabilir:`,
    },
    guide: {
      updated: (d) => `Güncelleme: ${d}`,
      brief: "Kısaca",
      faq: "Sıkça sorulan sorular",
      more: "Bunları da okuyun",
      all: "Tüm yazılar",
      breadcrumb: "Sayfa yolu",
      readIn: "Başka bir dilde okuyun",
      read: "Yazıyı oku",
    },
    whatsapp: {
      label: "WhatsApp ile bize yazın",
      message: "Merhaba, Qurbaniya ile kurban hakkında bir sorum var.",
    },
  },
};
