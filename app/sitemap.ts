import type { MetadataRoute } from "next";
import { posts } from "./data/posts";

const siteUrl = "https://nlogs-alpha.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
        url: siteUrl,
    },
    {
        url: `${siteUrl}/about`,
    },
    ...posts.map((post) => ({
        url: `${siteUrl}/posts/${post.slug}`,
    })),
  ];
}