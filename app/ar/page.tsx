import { LandingPage, landingMetadata } from "@/components/blog/guides/render";

// Textes : components/blog/guides/ar.ts
export const generateMetadata = () => landingMetadata("ar");

export default function HomePage() {
  return <LandingPage locale="ar" />;
}
