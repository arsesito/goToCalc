import { routes } from "@/config/routes";

export const menuData = {
  primary: [
    {
      name: "Home",
      href: routes.homepage,
    },
    {
      name: "Health Calculators",
      href: routes.archives.health,
    },
    {
      name: "Bank EMI Calculators",
      href: routes.archives.finance_loan,
    },
    {
      name: "Check your age",
      href: routes.time.age,
    },
    {
      name: "Sitemap",
      href: routes.sitemap,
    },
  ],
  secondary: [
    {
      name: "Home",
      href: routes.homepage,
    },
    {
      name: "Health Calculators",
      href: routes.archives.health,
    },
    {
      name: "Terms and Conditions",
      href: routes.pages.terms,
    },
    {
      name: "Privacy Policy",
      href: routes.pages.privacy,
    },
    {
      name: "Sitemap",
      href: routes.sitemap,
    },
  ],
};
