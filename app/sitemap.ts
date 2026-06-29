import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://roshin-robin-wedding.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-06-19"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
