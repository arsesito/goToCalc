export const dynamic = "force-static";

import React from "react";
import { Unit, conversionFactors } from "@/lib/unit";
import UnitForm from "./form";
import { notFound } from "next/navigation";
import { numberRange } from "@/lib/numberRange";

const UnitCalculator = async ({
  params,
}: {
  params: {
    fromUnit: Unit;
    toUnit: Unit;
    ofValue: string;
  };
}) => {
  const toUnitValue = await Promise.resolve(params.toUnit);
  const fromUnitValue = await Promise.resolve(params.fromUnit);
  const ofValueValue = await Promise.resolve(params.ofValue);

  console.log(params);

  if (
    !Object.keys(conversionFactors).includes(toUnitValue) ||
    !Object.keys(conversionFactors).includes(fromUnitValue) ||
    isNaN(Number(ofValueValue))
  ) {
    notFound();
  }

  console.log(toUnitValue, fromUnitValue, ofValueValue);

  return (
    <div className="relative min-h-dvh">
      <div className="max-w-5xl mx-auto py-6 sm:px-6 lg:px-8 px-4">
        <div className="px-4 py-6 sm:px-0 space-y-24">
          <div className="border-4 border-dashed border-gray-200 rounded-lg">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8">
                <h3 className="text-lg font-semibold">
                  Convert {ofValueValue} {fromUnitValue} to {toUnitValue}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Play with the numbers below to convert {ofValueValue}{" "}
                  {fromUnitValue} to {toUnitValue} and vice versa.
                </p>
                <UnitForm
                  toUnit={toUnitValue}
                  fromUnit={fromUnitValue}
                  ofValue={Number(ofValueValue)}
                />
              </div>
              <div className="md:w-1/2 bg-[#f7fafc]-- p-8 flex flex-col space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">Your age is</h3>
                  <p className="text-sm text-gray-600">{}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">You were born in</h3>
                  <p className="text-sm text-gray-600">{}</p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">Next Birthday in</h3>
                  <p className="text-sm text-gray-600">{}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">Your age in total</h3>
                  <p className="text-sm text-gray-600">{} days</p>
                </div>
              </div>
            </div>
          </div>
          {/* <Article /> */}
        </div>
      </div>
    </div>
  );
};

export default UnitCalculator;

export async function generateStaticParams() {
  const range = await Promise.resolve(
    Object.values(numberRange(-1_20_000, 90_00_000))
  );

  return range.map((num) => ({
    ofValue: String(num),
  }));
}
