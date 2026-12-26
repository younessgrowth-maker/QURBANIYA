import { LandingPage, landingMetadata } from "@/components/blog/guides/render";

// Textes : components/blog/guides/tr.ts
export const generateMetadata = () => landingMetadata("tr");

export default function HomePage() {
  return <LandingPage locale="tr" />;
}
