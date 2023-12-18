import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Home, Percent } from "lucide-react";

// general calculators
const calculators = [
  {
    name: "Percentage Calculator",
    description: "Calculate percentages with ease.",
    href: "/general/percentage-calculator",
    icon: <Percent size={24} />,
  },
  {
    name: "Home Loan Calculator",
    description: "Calculate your home loan repayments.",
    href: "/general/home-loan-calculator",
    icon: <Home size={24} />,
  },
  {
    name: "Home Loan Offset Calculator",
    description: "Calculate your home loan offset savings.",
    href: "/general/home-loan-offset-calculator",
    icon: <Home size={24} />,
  },
];

const Page = () => {
  return (
    <section className="container py-16">
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-8">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          Genral Calculators
        </h1>
        <p className="text-lg text-center text-muted-foreground">
          All the general calculators you need in one place.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {calculators.map((calculator) => (
          <Card key={calculator.name} className="flex flex-col h-full relative">
            <Link
              href={calculator.href}
              className="absolute inset-0 h-full w-full"
            >
              <span className="sr-only">{calculator.name}</span>
            </Link>
            <CardHeader className="flex items-center justify-between gap-4 flex-row [&>svg]:text-neutral-300">
              <CardTitle>{calculator.name}</CardTitle>
              {calculator.icon}
            </CardHeader>
            <CardContent>
              <CardDescription>{calculator.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Page;
