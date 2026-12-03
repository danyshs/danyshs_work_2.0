import type { Metadata } from "next";
import BlogFeedPage from "../../components/blog-feed-page";
import { loadBlogIndex } from "../../lib/blog";

// "Blog" alone: the root template makes "Blog · Danysh_S", not "Blog · Danysh · Danysh_S"
export const metadata: Metadata = {
  title: "Blog",
  openGraph: { title: "Blog · Danysh_S", description: "The dev diary." },
};

export default async function BlogPage() {
  const index = await loadBlogIndex();
  return <BlogFeedPage index={index} page={1} />;
}
