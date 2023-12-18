import { navItems } from "@/lib/constant";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const nav = navItems.left.map((item) => ({
    url: `https://gotocalc.com${item.href}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.8,
  })) as MetadataRoute.Sitemap;

  return [...nav];
}
