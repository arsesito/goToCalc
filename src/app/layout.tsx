import type { Metadata } from "next";
import "cal-sans";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TailwindIndicator } from "../../tailwind-indicator";
import { Provider } from "@/provider";
import localFont from "next/font/local";
import "@park-ui/tailwind-plugin/preset.css";
import Script from "next/script";
const GTM_ID = "GTM-NVQH2SPN";

// const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const myFont = localFont({
  src: "../../public/fonts/CalSans-SemiBold.woff2",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nextjs13-seo.vercel.app"),
  title: {
    default: "GoToCalc - Free Online Calculators",
    template: `%s | GoToCalc`,
  },
  description:
    "Simplify your calculations with our easy-to-use tools! From basic math to advanced equations, our website has you covered. Experience hassle-free precision.",

  verification: {
    google: "3axZtq7f648wH45EMITER33qUku4N_YDyhEZ5PVI_1g",
  },
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "GoToCalc - Free Online Calculators",
    images: [
      {
        url: "https://nextjs13-seo.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GoToCalc",
      },
    ],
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
        <head />
        <body
          className={cn(
            myFont.className,
            "min-h-screen bg-background font-sans-- antialiased selection:bg-brand-teal-lightest selection:text-brand-charcoal"
          )}
        >
          <Provider>
            <div className="relative flex min-h-screen flex-col">
              <SiteHeader />
              <div className="flex-1 min-h-screen bg-background">
                {children}
              </div>
              <SiteFooter />
            </div>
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
