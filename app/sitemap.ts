import type { MetadataRoute } from "next";
import { study } from "@/lib/study";
import { work } from "@/lib/work";

const SITE_URL = "https://zolboo.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...["/study", ...work.map((w) => `/work/${w.slug}`), ...study.map((s) => `/study/${s.slug}`)].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
