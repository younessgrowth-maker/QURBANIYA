import { landingMetadata } from "@/components/blog/guides/render";
import HomeSections from "@/components/sections/HomeSections";
import { FAQPageJsonLd } from "@/components/seo/JsonLd";
import { FAQS_EN } from "@/lib/faq-en";

export const revalidate = 60;

// Titre et description : components/blog/guides/en.ts. Textes : lib/messages/en.ts.
export const generateMetadata = () => landingMetadata("en");

export default function HomePage() {
  return (
    <>
      <FAQPageJsonLd faqs={FAQS_EN} />
      <HomeSections locale="en" faqs={FAQS_EN} />
    </>
  );
}
