import { LandingPage, landingMetadata } from "@/components/blog/guides/render";

// Textes : components/blog/guides/en.ts
export const generateMetadata = () => landingMetadata("en");

export default function HomePage() {
  return <LandingPage locale="en" />;
}
