import { BlogIndex, blogIndexMetadata } from "@/components/blog/guides/render";

export const generateMetadata = () => blogIndexMetadata("es");

export default function BlogPage() {
  return <BlogIndex locale="es" />;
}
