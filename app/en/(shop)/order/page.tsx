import { og } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import OrderFaq from "@/components/sections/OrderFaq";
import OrderPage from "@/components/sections/OrderPage";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { FAQS_EN } from "@/lib/faq-en";
import { blogArticlePath, journeyAlternates, localeUrl } from "@/lib/i18n";
import { aidLabel } from "@/lib/locale-dates";

export const revalidate = 30;

const title = `Order your Eid al-Adha ${AID_YEAR} qurbani online — €${PRICE_AMOUNT}`;
const description = `Order your qurbani for Eid al-Adha ${AID_YEAR} (${aidLabel("en")}). Done in your name in Madagascar, in line with the Sunnah, with a video by email. €${PRICE_AMOUNT} all included.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: journeyAlternates("/commander", "en"),
  openGraph: og({ title, description, url: localeUrl("/commander", "en"), locale: "en" }),
};

// Questions utiles au moment de commander, reprises de la FAQ complète.
const ORDER_QUESTIONS = [
  "Can I order from any country?",
  "Where does the sacrifice take place, and will I receive the meat?",
  "How do I receive the video proof?",
  "Which payment methods do you accept?",
  "Can I cancel my order?",
  `When should I order for Eid ${AID_YEAR}?`,
];
const faqs = FAQS_EN.filter(({ q }) => ORDER_QUESTIONS.includes(q));

const link = "text-gold hover:underline font-semibold";

export default function EnglishOrderPage() {
  return (
    <OrderPage locale="en">
      <OrderFaq title={<>Frequently asked <span className="text-gold">questions</span></>} faqs={faqs}>
        More questions? See our <Link href="/en#faq" className={link}>full FAQ</Link> or our{" "}
        <Link href={blogArticlePath("sacrifice-aid-en-ligne-comment-ca-marche", "en")} className={link}>
          guide to ordering online
        </Link>
        .
      </OrderFaq>
    </OrderPage>
  );
}
