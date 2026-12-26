import { BlogIndex, blogIndexMetadata } from "@/components/blog/guides/render";

export const generateMetadata = () => blogIndexMetadata("tr");

export default function BlogPage() {
  return <BlogIndex locale="tr" />;
}
