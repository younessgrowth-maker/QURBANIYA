import { BlogIndex, blogIndexMetadata } from "@/components/blog/guides/render";

export const generateMetadata = () => blogIndexMetadata("en");

export default function BlogPage() {
  return <BlogIndex locale="en" />;
}
