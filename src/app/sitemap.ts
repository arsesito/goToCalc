import { navItems } from "@/lib/constant";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const nav = navItems.left.map((item) => ({
    url: `https://gotocalc.com${item.href}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.8,
  })) as MetadataRoute.Sitemap;

  return [
    {
      changeFrequency: "weekly",
      url: "https://gotocalc.com",
      lastModified: new Date(),
      priority: 0.8,
    },
    ...nav,
    {
      changeFrequency: "hourly",
      url: "https://gotocalc.com/finance/sip-calculator",
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      changeFrequency: "hourly",
      url: "https://gotocalc.com/general/percentage-calculator",
      lastModified: new Date(),
      priority: 0.8,
    },
  ];
}
