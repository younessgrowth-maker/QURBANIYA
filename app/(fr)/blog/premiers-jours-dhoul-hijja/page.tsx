import { frenchGuide } from "@/components/blog/guides/render";

// Texte : components/blog/guides/more/fr.ts
const guide = frenchGuide("premiers-jours-dhoul-hijja");
export const generateMetadata = guide.generateMetadata;
export default guide.Page;
