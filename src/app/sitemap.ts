import type { MetadataRoute } from "next";
import { getAllPosts } from "@/data/blog";
import { absoluteUrl, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const posts = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.publishedAt}T12:00:00`),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts,
    {
      url: absoluteUrl("/roundup"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
