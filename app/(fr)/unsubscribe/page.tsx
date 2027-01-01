import { crossSiteHref } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, AlertTriangle } from "lucide-react";
import { LOCALE_CONFIG, localePath, parseLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Désinscription email — Qurbaniya",
  robots: { index: false, follow: false },
};

const SUPPORT = (
  <a href="mailto:support@qurbaniya.fr" className="text-gold hover:underline font-semibold">
    support@qurbaniya.fr
  </a>
);

// Une seule page pour toutes les langues : elle n'est atteinte que depuis un email.
const TEXTS = {
  fr: {
    done: <>Désinscription <span className="text-gold">confirmée</span></>,
    noMore: (email?: string) =>
      email
        ? `L'adresse ${email} ne recevra plus d'emails promotionnels de notre part.`
        : "Vous ne recevrez plus d'emails promotionnels de notre part.",
    orders:
      "Vous continuerez à recevoir les emails liés à vos commandes en cours (confirmation, vidéo du sacrifice, suivi) — exception légale pour les communications liées à l'exécution d'une commande.",
    invalid: "Lien invalide",
    invalidText: "Ce lien de désinscription n'est plus valide ou a été modifié.",
    write: <>Pour vous désinscrire, écrivez-nous à {SUPPORT} et nous nous en chargerons sous 48h.</>,
    title: "Désinscription",
    help: "Pour vous désinscrire de nos emails, utilisez le lien fourni en bas de l'email que vous avez reçu.",
    back: "← Retour à l'accueil",
  },
  en: {
    done: <>You are <span className="text-gold">unsubscribed</span></>,
    noMore: (email?: string) => `We will not send any more promotional emails${email ? ` to ${email}` : ""}.`,
    orders:
      "You will still receive emails about your current orders (confirmation, video of the sacrifice, tracking), which we need to send to carry out your order.",
    invalid: "Invalid link",
    invalidText: "This unsubscribe link is no longer valid or has been changed.",
    write: <>To unsubscribe, write to us at {SUPPORT} and we will do it within 48 hours.</>,
    title: "Unsubscribe",
    help: "To unsubscribe from our emails, use the link at the bottom of the email you received.",
    back: "← Back to home",
  },
  ar: {
    done: <>تم إلغاء <span className="text-gold">اشتراكك</span></>,
    noMore: (email?: string) => `لن نرسل أي رسائل ترويجية أخرى${email ? ` إلى ${email}` : ""}.`,
    orders:
      "ستستمر في تلقي الرسائل الخاصة بحجوزاتك الحالية (التأكيد وفيديو الأضحية والمتابعة)، فهي ضرورية لتنفيذ الحجز.",
    invalid: "رابط غير صالح",
    invalidText: "رابط إلغاء الاشتراك لم يعد صالحًا أو تم تغييره.",
    write: <>لإلغاء الاشتراك، راسلنا على {SUPPORT} وسنقوم بذلك خلال 48 ساعة.</>,
    title: "إلغاء الاشتراك",
    help: "لإلغاء الاشتراك في رسائلنا، استعمل الرابط الموجود أسفل الرسالة التي وصلتك.",
    back: "→ العودة إلى الرئيسية",
  },
};

export default async function UnsubscribePage(props: {
  searchParams: Promise<{ status?: string; email?: string; l?: string }>;
}) {
  const searchParams = await props.searchParams;
  const status = searchParams.status;
  const email = searchParams.email;
  const requested = parseLocale(searchParams.l);
  const locale = requested === "en" || requested === "ar" ? requested : "fr";
  const text = TEXTS[locale];

  return (
    <main lang={locale} dir={LOCALE_CONFIG[locale].dir} className="min-h-screen bg-bg-primary flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-2xl p-8 md:p-10 shadow-soft text-center">
        {status === "ok" ? (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald/10 flex items-center justify-center mb-5">
              <Check size={32} className="text-emerald" strokeWidth={3} />
            </div>
            <h1 className="text-2xl font-black uppercase text-text-primary mb-3">
              {text.done}
            </h1>
            <p className="text-text-muted leading-relaxed mb-2">
              {text.noMore(email)}
            </p>
            <p className="text-text-muted-light text-sm leading-relaxed">
              {text.orders}
            </p>
          </>
        ) : status === "invalid" ? (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-urgency/10 flex items-center justify-center mb-5">
              <AlertTriangle size={32} className="text-urgency" />
            </div>
            <h1 className="text-2xl font-black uppercase text-text-primary mb-3">
              {text.invalid}
            </h1>
            <p className="text-text-muted leading-relaxed mb-3">
              {text.invalidText}
            </p>
            <p className="text-text-muted-light text-sm leading-relaxed">
              {text.write}
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-black uppercase text-text-primary mb-3">
              {text.title}
            </h1>
            <p className="text-text-muted leading-relaxed">
              {text.help}
            </p>
          </>
        )}

        <div className="mt-8 pt-6 border-t border-gray-100">
          <Link
            href={crossSiteHref(localePath("/", locale), locale, "fr")}
            className="text-sm text-text-muted-light hover:text-gold transition-colors"
          >
            {text.back}
          </Link>
        </div>
      </div>
    </main>
  );
}
