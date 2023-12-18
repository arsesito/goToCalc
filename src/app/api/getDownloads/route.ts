import { JSDOM } from "jsdom";
import { NextResponse } from "next/server";
import { load } from "cheerio";

// a helper function to get element by xpath
function getElementByXpath<T extends keyof HTMLElementTagNameMap>(
  dom: JSDOM,
  path: string
): HTMLElementTagNameMap[T] | null {
  const result = dom.window.document.evaluate(
    path,
    dom.window.document,
    null,
    dom.window.XPathResult.FIRST_ORDERED_NODE_TYPE,
    null
  ).singleNodeValue;

  if (!result) {
    return null;
  }

  return result as HTMLElementTagNameMap[T];
}

export async function GET() {
  const dom = await JSDOM.fromURL(
    "https://www.gsmarena.com/google_pixel_8_pro-12545.php"
  );

  const modelname = getElementByXpath<"h1">(
    dom,
    `//h1[@data-spec="modelname"]`
  );

  return NextResponse.json({
    modelname: modelname?.textContent,
  });
}

// import { JSDOM } from "jsdom";
// import { load } from "cheerio";
// import { NextResponse } from "next/server";

// load.prototype.xpath = function (exp: string) {
//   const dom = new JSDOM(this.html());
//   const results = dom.window.document.evaluate(
//     exp,
//     dom.window.document,
//     null,
//     dom.window.XPathResult.ANY_TYPE,
//     null
//   );

//   let node;
//   const nodes = [];

//   while ((node = results.iterateNext())) {
//     nodes.push(node);
//   }

//   return nodes;
// };

// export async function GET() {
//   console.time("fetching");
//   const response = await fetch("https://www.npmjs.com/package/express");
//   console.timeEnd("fetching");

//   console.time("parsing");
//   const html = await response.text();
//   console.timeEnd("parsing");

//   const $ = load(html);

//   // @ts-ignore
//   $.xpath = load.prototype.xpath;

//   // @ts-ignore
//   const $downloads = $.xpath("//p[contains(@class, '_9ba9a726')]");
//   const downloads = $downloads[0].childNodes[0].data;

//   // @ts-ignore
//   const $div = $.xpath(`//div[contains(@class, '_702d723c')][3]`);
//   const div = $div[0].childNodes[0];

//   console.log(div);
//   return NextResponse.json({
//     downloads,
//     html: div.innerHTML,
//   });
// }
