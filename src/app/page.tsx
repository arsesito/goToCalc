import Link from "next/link";
import AdSense from "@/components/adsense-slot";
import CardCategory from "@/components/card-category";
import {
  financeCalculators,
  fitnessCalculators,
  healthCalculators,
  pregnancyCalculators,
} from "@/lib/calculators";

const itemTypes = [
  ...healthCalculators,
  ...fitnessCalculators,
  ...pregnancyCalculators,
  ...financeCalculators,
];

export default function Home() {
  

  return (
    <>
      <div className="py-16 px-8 bg-white w-full">
        <h3 className="text-2xl lg:text-3xl max-w-2xl mx-auto text-balance font-bold font-display tracking-tight text-primary-800 mb-4 text-center hover:underline">
          <Link href="/" className="tracking-wide">
            Simplify calculations with easy-to-use tools!
          </Link>
        </h3>
        <p className="text-lg max-w-2xl mx-auto text-balance font-medium text-primary-700 text-center">
          Use these free online calculators to solve your everyday problems.
        </p>
        <div className="w-full">
          <div className="mx-auto text-center">
            <AdSense adSlot="9304809603" />
          </div>
        </div>
        <div className="max-w-screen-lg mx-auto w-full bg-white rounded-lg flex flex-col my-8">
          {itemTypes.map((category) => (
            <CardCategory category={category} key={category.category} />
          ))}
        </div>
      </div>
    </>
  );
}
