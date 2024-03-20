type SiteConfig = {
  name: string;
  authorName: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
  };
};

export const siteConfig: SiteConfig = {
  name: "GoToCalc",
  authorName: "Rajat",
  description:
    "GoToCalc is a collection of free online calculators and tools for finance, health, math, and more. Use our calculators to solve complex problems and make informed decisions.",
  //   "GoToCalc - Get help with math, money, health, and more on GoToCalc! It's simple to use and makes hard stuff easy. Try it now!",
  url: "https://gotocalc.com",
  ogImage: "https://gotocalc.com/og.jpg",
  links: {
    twitter: "https://twitter.com/gotocalc",
    github: "https://github.com/iRajatDas",
  },
};
