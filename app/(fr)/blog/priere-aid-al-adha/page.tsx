import { frenchGuide } from "@/components/blog/guides/render";

// Texte : components/blog/guides/more/fr.ts
const guide = frenchGuide("priere-aid-al-adha");
export const generateMetadata = guide.generateMetadata;
export default guide.Page;
