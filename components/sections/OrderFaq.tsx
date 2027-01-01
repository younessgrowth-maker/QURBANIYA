import type { ReactNode } from "react";
import { FAQPageJsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/lib/faq";

/** Questions utiles au moment de commander, sous le formulaire des pages traduites. */
export default function OrderFaq({
  title,
  faqs,
  children,
}: {
  title: ReactNode;
  faqs: Faq[];
  /** Liens vers la FAQ complète et le guide. */
  children: ReactNode;
}) {
  return (
    <>
      <FAQPageJsonLd faqs={faqs} />
      <section className="mt-16 max-w-3xl mx-auto" aria-labelledby="order-faq">
        <h2 id="order-faq" className="text-2xl md:text-3xl font-black mb-6 text-center">
          {title}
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
        <div className="mt-10 text-center text-text-muted text-sm">{children}</div>
      </section>
    </>
  );
}
