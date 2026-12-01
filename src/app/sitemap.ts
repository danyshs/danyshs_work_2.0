import type { MetadataRoute } from "next";
import { listPostSlugs } from "../lib/posts";

// required for output: 'export'; the sitemap is generated at build time only
export const dynamic = "force-static";

// day pages (thousands, one per calendar day) stay out on purpose;
// crawlers reach them fine from /blog, and the list stays small and honest
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.danyshs.work";
  const slugs = await listPostSlugs();
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "daily", priority: 0.8 },
    ...slugs.map((slug) => ({
      url: `${base}/projects/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
