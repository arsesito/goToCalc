import React, { FC } from "react";
import { generateTitle } from "@/lib/utils";
import Link from "next/link";
import { CategoryProps } from "@/lib/calculators";

interface CardCategoryProps {
  category: CategoryProps;
}

const CardCategory: FC<CardCategoryProps> = ({
  category: { category, calculators },
}) => {
  return (
    <div key={category} className="py-8 md:p-8">
      <h3 className="font-display text-2xl font-semibold pb-2 text-primary-900 border-b">
        <Link href={""}>{category}</Link>
      </h3>
      <div className="pt-8 grid gap-x-4 gap-y-4 grid-rows-auto xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center justify-center">
        {calculators.map((item) => (
          <Link
            key={item.label}
            className="rounded-md cursor-not-allowed-- p-4 border-slate-300-- text-center w-full border flex h-full items-center text-md text-slate-700 group hover:bg-rose-50-- transition-colors hover:text-primary-700"
            href={item.route}
            title={generateTitle(item, category)}
          >
            <div className="font-medium text-center w-full font-cal">
              {item.label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CardCategory;
