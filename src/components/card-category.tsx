import Link from "next/link";
import Image from "next/image";
import React, { FC } from "react";
import { cn, generateTitle, getRandomHue } from "@/lib/utils";
import { CategoryProps } from "@/lib/calculators";

interface CardCategoryProps {
  category: CategoryProps;
  isRandomHue?: boolean;
}

const CardCategory: FC<CardCategoryProps> = ({
  category: { category, route, icon, calculators },
  isRandomHue = false,
}) => {
  return (
    <div key={category} className="py-8 md:p-8 lg:p-0">
      <h2 className="font-display text-2xl font-semibold pb-2 text-primary-900 border-b">
        <Link href={route}>{category}</Link>
      </h2>
      <div className="pt-8 grid gap-x-4 gap-y-4 grid-rows-auto xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center justify-center">
        {calculators.map((item) => (
          <CalculatorItem
            key={item.label}
            href={item.route}
            imgSrc={icon}
            imgAlt={"icon"}
            isHue={isRandomHue}
            title={item.label}
            description={generateTitle(item, category)}
          />
        ))}
      </div>
    </div>
  );
};

export default CardCategory;

const CalculatorItem = ({
  href,
  imgSrc,
  imgAlt,
  title,
  description,
  isHue,
}: {
  href: string;
  imgSrc: string;
  imgAlt: string;
  title: string;
  description: string;
  isHue?: boolean;
}) => {
  return (
    <Link
      href={href}
      className="flex py-3.5 px-3 rounded-md border bg-white items-center clickable size-full"
    >
      <picture className="object-cover object-center flex-shrink-0 overflow-hidden w-12 h-12 mr-3">
        <Image
          height={98}
          width={98}
          src={imgSrc}
          alt={imgAlt}
          className={cn(
            "object-cover object-center flex-shrink-0 overflow-hidden w-12 h-12 mr-3",
            // isHue ? "grayscale" : ""
          )}
       
        />
      </picture>
      <div>
        <p className="p-0 text-sm text-neutral-900 font-semibold leading-5">
          {title}
        </p>
        <p className="p-0 pt-1.5 text-neutral-600 leading-4.5 text-xs">
          {description}
        </p>
      </div>
    </Link>
  );
};
