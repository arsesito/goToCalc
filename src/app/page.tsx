import Link from "next/link";
import AdSense from "@/components/adsense-slot";
import CardCategory from "@/components/card-category";
import {
  financeCalculators,
  fitnessCalculators,
  healthCalculators,
  pregnancyCalculators,
} from "@/lib/calculators";
import { routes } from "@/config/routes";
import { Search } from "lucide-react";
import { Metadata } from "next";

const itemTypes = [
  ...healthCalculators,
  ...fitnessCalculators,
  ...pregnancyCalculators,
  ...financeCalculators,
];

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <article className="pb-16 pt-4 lg:py-16 px-4 md:px-6 lg:px-0 bg-white w-full max-w-screen-xl mx-auto">
        <div
          className="w-full bg-rose-900 lg:bg-transparent lg:py-0 lg:mb-0 py-8 rounded-t-xl mb-8"
          id="intro"
        >
          <h1 className="text-2xl text-rose-100 lg:text-inherit lg:text-3xl text-balance font-bold font-display tracking-tight text-primary-800 mb-4 text-center hover:underline">
            <Link href="/" className="tracking-wide">
              Online Calculators
            </Link>
          </h1>
          <div className="max-w-xs mx-auto relative lg:hidden">
            <input
              id="search-input"
              name="search_term_string"
              autoComplete="off"
              type="text"
              placeholder="Search..."
              className="min-w-0 pr-10 text-rose-100 placeholder:text-rose-100/50 focus-visible:placeholder:text-rose-100/40 selection:text-rose-200 selection:bg-rose-800/40 duration-200 ease-in-out transition-colors bg-rose-200/20 focus-visible:bg-rose-200/30 w-full py-2 rounded-xl px-4 focus-visible:outline-none outline-none"
            />
            <Search
              className="absolute right-3 top-1/2 transform -translate-y-1/2 size-5 text-rose-100/60"
              aria-label="Search"
            />
          </div>
        </div>
        <div
          id="page-details"
          className="prose md:prose-lg mx-auto-- w-full md:max-w-none prose-a:text-rose-900 prose-a:no-underline"
        >
          <p>
            You can use <Link href={routes.homepage}>GoToCalc</Link> to do
            calculations online for all kinds of things. Check out some of our
            popular online calculators, or browse the categories if you
            don&apos;t find the calculator you&apos;re looking for.
          </p>
          <p>
            We want to give you a tool that has been carefully developed, as
            well as a lot of educational information. If you need more info on
            the context of a label, just click the question mark next to it.
            There&apos;s usually a supporting text that explains how the
            calculations were made.
          </p>
        </div>
        <div className="w-full">
          <div className="mx-auto text-center">
            <AdSense adSlot="9304809603" />
          </div>
        </div>
        <div className="mx-auto w-full space-y-4 md:space-y-16 bg-white rounded-lg flex flex-col my-8">
          {itemTypes.map((category) => (
            <CardCategory category={category} key={category.category} />
          ))}
        </div>
      </article>
    </>
  );
}
