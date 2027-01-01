import type { Metadata } from "next";
import Link from "next/link";
import OrderPage from "@/components/sections/OrderPage";
import { FAQPageJsonLd } from "@/components/seo/JsonLd";
import { AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
import { FAQS_EN } from "@/lib/faq-en";
import { blogArticlePath } from "@/lib/i18n";
import { aidLabel } from "@/lib/locale-dates";

export const revalidate = 30;

const title = `Order your Eid al-Adha ${AID_YEAR} qurbani online — €${PRICE_AMOUNT}`;
const description = `Order your qurbani for Eid al-Adha ${AID_YEAR} (${aidLabel("en")}). Done in your name in Madagascar, in line with the Sunnah, with a video by email. €${PRICE_AMOUNT} all included.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://qurbaniya.fr/en/order",
    languages: {
      "fr-FR": "https://qurbaniya.fr/commander",
      en: "https://qurbaniya.fr/en/order",
      "x-default": "https://qurbaniya.fr/commander",
    },
  },
  openGraph: { title, description, url: "https://qurbaniya.fr/en/order", locale: "en" },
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

export default function EnglishOrderPage() {
  return (
    <OrderPage locale="en">
      <FAQPageJsonLd faqs={faqs} />
      <section className="mt-16 max-w-3xl mx-auto" aria-labelledby="order-faq">
        <h2 id="order-faq" className="text-2xl md:text-3xl font-black mb-6 text-center">
          Frequently asked <span className="text-gold">questions</span>
        </h2>
        <div className="space-y-5">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group bg-white border border-gray-100/80 rounded-card p-5 shadow-soft">
              <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between">
                {q}
                <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-text-muted leading-relaxed text-sm">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center text-text-muted text-sm">
          More questions? See our{" "}
          <Link href="/en#faq" className="text-gold hover:underline font-semibold">full FAQ</Link> or our{" "}
          <Link
            href={blogArticlePath("sacrifice-aid-en-ligne-comment-ca-marche", "en")}
            className="text-gold hover:underline font-semibold"
          >
            guide to ordering online
          </Link>
          .
        </div>
      </section>
    </OrderPage>
  );
}
