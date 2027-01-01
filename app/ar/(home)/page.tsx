import { landingMetadata } from "@/components/blog/guides/render";
import HomeSections from "@/components/sections/HomeSections";
import { FAQPageJsonLd } from "@/components/seo/JsonLd";
import { FAQS_AR } from "@/lib/faq-ar";

export const revalidate = 60;

// Titre et description : components/blog/guides/ar.ts. Textes : lib/messages/ar.ts.
export const generateMetadata = () => landingMetadata("ar");

export default function HomePage() {
  return (
    <>
      <FAQPageJsonLd faqs={FAQS_AR} />
      <HomeSections locale="ar" faqs={FAQS_AR} />
    </>
  );
}
