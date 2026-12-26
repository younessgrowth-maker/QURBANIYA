import { LandingPage, landingMetadata } from "@/components/blog/guides/render";

// Textes : components/blog/guides/es.ts
export const generateMetadata = () => landingMetadata("es");

export default function HomePage() {
  return <LandingPage locale="es" />;
}
