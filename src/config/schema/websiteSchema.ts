import { WebSite, WithContext, SearchAction } from "schema-dts";

type SearchActionWithQueryInput = SearchAction & {
  "query-input": string;
};

const searchAction: SearchActionWithQueryInput = {
  "@type": "SearchAction",
  target: `https://gotocalc.com/search?q={search_term_string}`,
  "query-input": "required name=search_term_string",
};

const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GoToCalc",
  url: `https://gotocalc.com`,
  potentialAction: searchAction,
};

export { websiteSchema };
