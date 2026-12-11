import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
        userAgent: "*",
        allow: "/",
    },
    sitemap: "https://nlogs-alpha.vercel.app/sitemap.xml",
  };
}