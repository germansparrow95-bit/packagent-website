import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://packagent-website-vm2o.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl.replace(/\/$/, "");
  return [
    {
      url: base,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/install`,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
