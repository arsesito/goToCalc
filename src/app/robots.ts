import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://gotocalc.com/sitemap.xml",
    host: "https://gotocalc.com",
  } satisfies MetadataRoute.Robots;
}
