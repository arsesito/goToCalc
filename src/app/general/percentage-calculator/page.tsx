"use client";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import React, { FC } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NumberInput } from "@/components/ui/park/number-input";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

/***
 * 
 * What is a percentage?
In mathematics, a percentage is a number or ratio that represents a fraction of 100. It is one of the ways to represent a dimensionless relationship between two numbers; other methods include ratios, fractions, and decimals. Percentages are often denoted by the symbol "%" written after the number. They can also be denoted by writing "percent" or "pct" after the number. For example, 35% is equivalent to the decimal 0.35, or the fractions .

Percentages are computed by multiplying the value of a ratio by 100. For example, if 25 out of 50 students in a classroom are male, . The value of the ratio is therefore 0.5, and multiplying this by 100 yields:

0.5 × 100 = 50

In other words, the ratio of 25 males to students in the classroom is equivalent to 50% of students in the classroom being male.

Percentage formula
Although the percentage formula can be written in different forms, it is essentially an algebraic equation involving three values.

P × V1 = V2

P is the percentage, V1 is the first value that the percentage will modify, and V2 is the result of the percentage operating on V1. The calculator provided automatically converts the input percentage into a decimal to compute the solution. However, if solving for the percentage, the value returned will be the actual percentage, not its decimal representation.

EX: P × 30 = 1.5

P =	
1.5
30
= 0.05 × 100 = 5%
If solving manually, the formula requires the percentage in decimal form, so the solution for P needs to be multiplied by 100 in order to convert it to a percent. This is essentially what the calculator above does, except that it accepts inputs in percent rather than decimal form.

Percentage difference formula
The percentage difference between two values is calculated by dividing the absolute value of the difference between two numbers by the average of those two numbers. Multiplying the result by 100 will yield the solution in percent, rather than decimal form. Refer to the equation below for clarification.

Percentage Difference =	
|V1 - V2|
(V1 + V2)/2
× 100
EX:	
|10 - 6|
(10 + 6)/2
=	
4
8
= 0.5 = 50%
Percentage change formula
Percentage increase and decrease are calculated by computing the difference between two values and comparing that difference to the initial value. Mathematically, this involves using the absolute value of the difference between two values then dividing the result by the initial value, essentially calculating how much the initial value has changed.

The percentage increase calculator above computes an increase or decrease of a specific percentage of the input number. It basically involves converting a percent into its decimal equivalent, and either subtracting (decrease) or adding (increase) the decimal equivalent from and to 1, respectively. Multiplying the original number by this value will result in either an increase or decrease of the number by the given percent. Refer to the example below for clarification.

EX: 500 increased by 10% (0.1)
500 × (1 + 0.1) = 550

500 decreased by 10%
500 × (1 – 0.1) = 450
 */

const PercentOfValueSchema = z.object({
  percent: z.union([
    z
      .number({
        required_error: "Percentage is required",
        invalid_type_error: "Percentage is required",
        coerce: true,
      })
      .positive("Percentage must be at least 0.01")
      .min(1, "Percentage must be at least 0.01"),
    z.nan(),
  ]),
  of_value: z.union([
    z
      .number({
        required_error: "Amount is required",
        invalid_type_error: "Amount is required",
        coerce: true,
      })
      .positive("Amount must be at least Rs. 500")
      .min(500, "Amount must be at least Rs. 500"),
    z.nan(),
  ]),
});

type PercentOfValueSchema = z.infer<typeof PercentOfValueSchema>;
type PercentOfValueResult = {
  percent: number;
  of_value: number;
  result: number;
};

const PercentageCalculatorPage = () => {
  const form = useForm<PercentOfValueSchema>({
    resolver: zodResolver(PercentOfValueSchema),
    mode: "onBlur",
    defaultValues: {
      // percent: ,
      // of_value: 1000,
    },
  });

  const [percent, setPercent] = React.useState<PercentOfValueResult | null>(
    null
  );

  const onSubmit = ({ of_value, percent }: PercentOfValueSchema) => {
    const result = (of_value * percent) / 100;
    setPercent({
      percent: percent,
      of_value: of_value,
      result: result,
    });
  };

  return (
    <section className="container py-8 md:py-16">
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-8">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          Percentage Calculator
        </h1>
        <p className="text-lg text-center">
          Please provide any two values below and click the
          &ldquo;Calculate&ldquo; button to get the third value.
        </p>
      </div>
      <Form {...form}>
        <form
          className="grid grid-cols-1 w-full max-w-2xl mx-auto space-y-8 mt-8"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Percent</FormLabel>
                  <FormControl>
                    <NumberInput.Root defaultValue={field?.value?.toString()}>
                      <NumberInput.Control>
                        <NumberInput.Input {...field} placeholder="10" />
                        <NumberInput.IncrementTrigger>
                          <ChevronUpIcon />
                        </NumberInput.IncrementTrigger>
                        <NumberInput.DecrementTrigger>
                          <ChevronDownIcon />
                        </NumberInput.DecrementTrigger>
                      </NumberInput.Control>
                    </NumberInput.Root>
                  </FormControl>
                  <FormDescription>
                    Write the percentage you want to calculate.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="of_value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Of</FormLabel>
                  <FormControl>
                    <NumberInput.Root defaultValue={field?.value?.toString()}>
                      <NumberInput.Control>
                        <NumberInput.Input
                          {...field}
                          placeholder="1000"
                          autoComplete="off"
                        />
                        <NumberInput.IncrementTrigger>
                          <ChevronUpIcon />
                        </NumberInput.IncrementTrigger>
                        <NumberInput.DecrementTrigger>
                          <ChevronDownIcon />
                        </NumberInput.DecrementTrigger>
                      </NumberInput.Control>
                    </NumberInput.Root>
                  </FormControl>
                  <FormDescription>
                    Write the value you want to calculate the percentage of.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit">Calculate</Button>
        </form>
      </Form>
      {percent ? (
        <div className="max-w-2xl mx-auto my-8 py-8 border-t">
          <h2 className="text-2xl font-bold">Result</h2>
          <p className="text-lg">
            {percent.percent}% of {percent.of_value} is {percent.result}
          </p>
        </div>
      ) : null}
    </section>
  );
};

export default PercentageCalculatorPage;
