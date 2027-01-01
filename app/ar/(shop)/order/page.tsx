import { og } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import OrderFaq from "@/components/sections/OrderFaq";
import OrderPage from "@/components/sections/OrderPage";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { FAQS_AR } from "@/lib/faq-ar";
import { blogArticlePath, journeyAlternates, localeUrl } from "@/lib/i18n";
import { aidLabel } from "@/lib/locale-dates";

export const revalidate = 30;

const title = `احجز أضحية عيد الأضحى ${AID_YEAR} عبر الإنترنت — ${PRICE_AMOUNT} €`;
const description = `احجز أضحيتك لعيد الأضحى ${AID_YEAR} (${aidLabel("ar")}). تُذبح باسمك في مدغشقر وفق السنة، مع فيديو عبر البريد الإلكتروني. ${PRICE_AMOUNT} € شاملة كل شيء.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: journeyAlternates("/commander", "ar"),
  openGraph: og({ title, description, url: localeUrl("/commander", "ar"), locale: "ar" }),
};

// Questions utiles au moment de commander, reprises de la FAQ complète.
const ORDER_QUESTIONS = [
  "هل يمكنني الحجز من أي بلد؟",
  "أين تُذبح الأضحية؟ وهل يصلني اللحم؟",
  "كيف يصلني الفيديو؟",
  "ما وسائل الدفع المقبولة؟",
  "هل يمكنني إلغاء الحجز؟",
  `متى أحجز لعيد ${AID_YEAR}؟`,
];
const faqs = FAQS_AR.filter(({ q }) => ORDER_QUESTIONS.includes(q));

const link = "text-gold hover:underline font-semibold";

export default function ArabicOrderPage() {
  return (
    <OrderPage locale="ar">
      <OrderFaq title={<>أسئلة <span className="text-gold">شائعة</span></>} faqs={faqs}>
        لديك أسئلة أخرى؟ اقرأ <Link href="/ar#faq" className={link}>كل الأسئلة الشائعة</Link> أو{" "}
        <Link href={blogArticlePath("sacrifice-aid-en-ligne-comment-ca-marche", "ar")} className={link}>
          دليل الحجز عبر الإنترنت
        </Link>
        .
      </OrderFaq>
    </OrderPage>
  );
}
