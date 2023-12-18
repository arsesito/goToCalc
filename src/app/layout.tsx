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
};
{
  /* <meta
  name="google-site-verification"
  content="3axZtq7f648wH45EMITER33qUku4N_YDyhEZ5PVI_1g"
/>; */
}
interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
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
        </body>
      </html>
    </>
  );
}
