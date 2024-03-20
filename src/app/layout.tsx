import "@/styles/globals.css";
import "cal-sans";
// import "@park-ui/tailwind-plugin/preset.css";
import { Lato } from "next/font/google";
import { cn } from "@/lib/utils";
import SiteFooter from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { Provider } from "@/provider";
// import localFont from "next/font/local";
import Script from "next/script";
import type { Metadata } from "next";
// import { routes } from "@/config/routes";
import { websiteSchema } from "@/config/schema/websiteSchema";
import { breadcrumbSchema } from "@/config/schema/breadcrumbSchema";
import BreadcrumbTree from "@/components/breadcrumb-tree";
import { siteConfig } from "@/config/site";

const GTM_ID = "GTM-NVQH2SPN";

const fontLato = Lato({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gotocalc.com/"),
  title: {
    default: "GoToCalc | Online Finance and Calculators",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,

  robots: {
    googleBot: "index,follow",
    index: true,
    follow: true,
  },
  keywords: [
    "threads video downloader",
    "threads photos downloader",
    "thread video downloader",
    "instagram threads video download",
    "instagram thread video download",
    "threads video download",
    "instagram threads downloader",
    "threads downloader",
    "threads media downloader",
    "threads video downloader online",
    "threads photo downloader",
    "threads dp download",
  ],
  authors: [
    {
      name: siteConfig.authorName,
      url: siteConfig.url,
    },
  ],
  creator: "instaThreadDown",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og.jpg`],
    creator: "@instaThreadsDown",
  },
  // icons: {
  //   // icon: "/favicon.ico",
  //   // shortcut: "/favicon-16x16.png",
  //   // apple: "/apple-touch-icon.png",
  // },
  manifest: `${siteConfig.url}/site.webmanifest`,
  verification: {
    google: "3axZtq7f648wH45EMITER33qUku4N_YDyhEZ5PVI_1g",
  },
  other: {
    "google-adsense-account": "ca-pub-4534980673139209",
  },
};
interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${GTM_ID}');
        `}
        </Script>
        {/* AdSense */}
        {process.env.NODE_ENV === "production" ? (
          <Script
            id="google-adsense-code"
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4534980673139209"
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        ) : null}

        <Script
          id="WebSiteSchema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* BreadcrumbList */}
        <Script
          id="BreadcrumbSchema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        <head />
        <body
          className={cn(
            fontLato.variable,
            "min-h-screen bg-background antialiased selection:bg-brand-teal-lightest selection:text-brand-charcoal",
            "font-sans"
          )}
        >
          <Provider>
            <SiteHeader />
            <main>
              {/* <BreadcrumbTree /> */}
              <BreadcrumbTree
                homeElement={"Home"}
                separator={<span> | </span>}
                activeClasses="text-amber-500"
                containerClasses="flex py-5 bg-gradient-to-r from-purple-600 to-blue-600"
                listClasses="hover:underline mx-2 font-bold"
                capitalizeLinks
              />
              {children}
            </main>
            <SiteFooter />
            <TailwindIndicator />
          </Provider>
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display: none; visibility: hidden;"></iframe>`,
            }}
          />
        </body>
      </html>
    </>
  );
}
