import { Feed } from "feed";
import { routes } from "@/config/routes";
import { NextResponse } from "next/server";
import { financeCalculators } from "@/lib/calculators";

// src/app/api/sitemap/route.ts
export const dynamic = "force-dynamic";

type Archives = typeof routes.archives;

type ReplaceUnderscore<T extends string> = T extends `${infer L}_${infer R}`
  ? `${L}/${ReplaceUnderscore<R>}`
  : T;
type AddSlash<T extends string> = `/${T}`;

type ModifiedArchives = {
  [K in keyof Archives as AddSlash<ReplaceUnderscore<K>>]: Archives[K];
};

type ArchiveValues = keyof ModifiedArchives;

export async function GET(
  req: Request,
  { params }: { params: { route: string[] } }
) {
  const { route } = params;
  const slug = `/${route.join("/")}` as ArchiveValues;

  // type CalculatorSlugs = typeof routes.archives[keyof typeof routes.archives];

  const calculatorSlugs = Object.values(routes.archives).map((slug) => {
    return slug as ArchiveValues;
  });

  if (!calculatorSlugs.includes(slug)) {
    return new Response("Not Found", { status: 404 });
  }

  if (slug === "/finance") {
    const feed = new Feed({
      title: "Finance",
      description: "Finance",
      id: "https://example.com",
      link: "https://example.com",
      language: "en",
      copyright: "2022",
      image: "https://example.com/logo.png",
      favicon: "https://example.com/favicon.ico",
      feedLinks: {
        rss: "https://example.com/rss.xml",
        json: "https://example.com/json.json",
        atom: "https://example.com/atom.xml",
      },
      ttl: 3600 * 24 * 7 * 4,
    });

    financeCalculators.map((calculator) => {
      feed.addItem({
        title: `${calculator.category} Online | Free ${calculator.category}`,
        id: `https://example.com${calculator.route}`,
        link: `https://example.com${calculator.route}`,
        description: `${calculator.category} Online | Free ${calculator.category}`,
        date: new Date(),
      });
    });

    feed.addItem({
      title: "Item 1",
      id: "https://example.com/item1",
      link: "https://example.com/item1",
      description: "Item 1",
      // content: "Item 1",
      date: new Date(),
    });

    const xml = feed.rss2();

    const response = new Response(xml, {
      status: 200,
      statusText: "ok",
    });

    response.headers.append("content-type", "text/xml");

    return response;
  }

  const sitemapResponse = await fetch("https://www.sitemaps.org/sitemap.xml");

  const xml = await sitemapResponse.text();

  const response = new Response(xml, {
    status: 200,
    statusText: "ok",
  });

  response.headers.append("content-type", "text/xml");

  return response;
}
