import { guideRoute } from "@/components/blog/guides/render";

// Textes : components/blog/guides/es.ts
const route = guideRoute("es");
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
