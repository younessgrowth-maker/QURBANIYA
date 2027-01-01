import { BlogIndex, blogIndexMetadata } from "@/components/blog/guides/render";

export const generateMetadata = () => blogIndexMetadata("ar");

export default function BlogPage() {
  return <BlogIndex locale="ar" />;
}
