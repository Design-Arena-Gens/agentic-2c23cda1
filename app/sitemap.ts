import type { MetadataRoute } from "next";

const baseUrl = "https://agentic-2c23cda1.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
