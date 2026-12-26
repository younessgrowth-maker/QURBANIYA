import { guideRoute } from "@/components/blog/guides/render";

// Textes : components/blog/guides/ar.ts
const route = guideRoute("ar");
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
