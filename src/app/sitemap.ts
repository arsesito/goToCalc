import { routes } from "@/config/routes";
import { getBanks } from "@/lib/banks";
import { MetadataRoute } from "next";

type RoutePaths = {
  [key: string]: string | RoutePaths;
};

const baseUrl = "https://gotocalc.com";

const createSitemapObject = (
  path: string,
  frequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never"
    | undefined = "hourly"
): MetadataRoute.Sitemap[0] => ({
  url: `${baseUrl}${path}`,
  lastModified: new Date(),
  changeFrequency: frequency,
  priority: 0.8,
});

const generateBankSitemapEntries = () => {
  return getBanks.map((bank) => {
    const path = `/finance/loan/${bank.slug}`;
    return createSitemapObject(path, "daily");
  });
};

const transformRoutesToSitemap = (
  routes: RoutePaths,
  basePath: string = ""
): any[] => {
  let sitemapObjects: any[] = [];

  Object.entries(routes).forEach(([key, value]) => {
    if (typeof value === "string") {
      // Base case: value is a string (URL path)
      sitemapObjects.push(createSitemapObject(value));
    } else if (typeof value === "object" && !Array.isArray(value)) {
      // Recursive case: value is a nested object
      sitemapObjects = sitemapObjects.concat(
        transformRoutesToSitemap(value as RoutePaths, key)
      );
    }
  });

  return sitemapObjects;
};

const includedRoutes = routes;
// delete homepage from sitemap
if ("homepage" in includedRoutes) {
  delete includedRoutes["homepage" as keyof typeof includedRoutes];
}
// delete sitemap from sitemap
if ("sitemap" in includedRoutes) {
  delete includedRoutes["sitemap" as keyof typeof includedRoutes];
}

const sitemapData = transformRoutesToSitemap(includedRoutes);
const bankSitemapData = generateBankSitemapEntries();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      changeFrequency: "weekly",
      url: "https://gotocalc.com",
      lastModified: new Date(),
      priority: 1.0,
    },
    ...sitemapData,
    ...bankSitemapData,
  ];
}
