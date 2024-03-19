import { BreadcrumbList, WithContext, ListItem } from "schema-dts";
import { routes } from "@/config/routes";

const breadcrumbs = Object.keys(routes.archives).map(
  (key, index) =>
    ({
      "@type": "ListItem",
      position: index + 4,
      name: `${key.charAt(0).toUpperCase() + key.slice(1)} Calculators`,
      item: `https://gotocalc.com${
        routes.archives[key as keyof typeof routes.archives]
      }`,
    } satisfies ListItem)
);

const breadcrumbSchema: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://gotocalc.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Home Loan EMI Calculator Online",
      item: `https://gotocalc.com${routes.tools.finance.investment.ssy}`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Sukanya Samriddhi Yojana Calculator",
      item: `https://gotocalc.com${routes.tools.finance.investment.ssy}`,
    },
    ...breadcrumbs,
  ],
};

export { breadcrumbSchema };
