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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { calculate } from "@/lib/sip";
import { NumberInput } from "@/components/ui/park/number-input";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

type PerYearData = {
  year: number;
  expectedAmount: number;
  totalInvested: number;
  totalGain: number;
  initialInvestment: number;
  interestRate: number;
};

type ExpectedReturnType = {
  totalInvestmentPercent: number;
  gainPercent: number;
  expectedAmount: number;
  totalInvested: number;
  totalGain: number;
  perYearData: PerYearData[];
};

const sipSchema = z.object({
  //   amount: z.number().min(100, "Amount must be at least Rs. 100"),
  amount: z.union([
    z
      .number({
        required_error: "Amount is required",
        coerce: true,
      })
      .int()
      .positive("Amount must be at least Rs. 500")
      .min(500, "Amount must be at least Rs. 500"),
    z.nan(),
  ]),
  interestRate: z
    .number({
      required_error: "Interest rate is required",
      coerce: true,
    })
    .min(1, "Interest rate must be at least 1%"),
  duration: z
    .number({
      required_error: "Duration is required",
      coerce: true,
    })
    .min(3, "Duration must be at least 3 months"),
});

const durations = [5, 8, 10, 12, 15, 18];

type SIPSchema = z.infer<typeof sipSchema>;

const SIPCalculatorPage = () => {
  const [expectedReturns, setExpectedReturns] =
    React.useState<ExpectedReturnType>({
      totalInvestmentPercent: 76.8419189430843,
      gainPercent: 23.158081056915705,
      expectedAmount: 78082.38110820884,
      totalInvested: 60000,
      totalGain: 18082.381108208836,
      perYearData: [
        {
          year: 5,
          expectedAmount: 78082.38110820884,
          totalInvested: 60000,
          totalGain: 18082.381108208836,
          initialInvestment: 1000,
          interestRate: 10,
        },
        {
          year: 8,
          expectedAmount: 147399.25135559216,
          totalInvested: 96000,
          totalGain: 51399.25135559216,
          initialInvestment: 1000,
          interestRate: 10,
        },
        {
          year: 10,
          expectedAmount: 206552.02039433148,
          totalInvested: 120000,
          totalGain: 86552.02039433148,
          initialInvestment: 1000,
          interestRate: 10,
        },
        {
          year: 12,
          expectedAmount: 278741.525069545,
          totalInvested: 144000,
          totalGain: 134741.52506954502,
          initialInvestment: 1000,
          interestRate: 10,
        },
        {
          year: 15,
          expectedAmount: 417924.26575957093,
          totalInvested: 180000,
          totalGain: 237924.26575957093,
          initialInvestment: 1000,
          interestRate: 10,
        },
        {
          year: 18,
          expectedAmount: 605567.9095359521,
          totalInvested: 216000,
          totalGain: 389567.90953595215,
          initialInvestment: 1000,
          interestRate: 10,
        },
      ],
    });

  const form = useForm<SIPSchema>({
    resolver: zodResolver(sipSchema),
    mode: "onBlur",
    defaultValues: {
      amount: 1000,
      duration: durations[0] * 12,
      interestRate: 10,
    },
  });

  const onSubmit = (values: SIPSchema) => {
    const calc = calculate(
      values.amount,
      values.duration / 12,
      values.interestRate
    );
    console.log(calc);
    // reset per year data
    setExpectedReturns({
      totalInvestmentPercent: 0,
      gainPercent: 0,
      expectedAmount: 0,
      totalInvested: 0,
      totalGain: 0,
      perYearData: [],
    });
    setExpectedReturns(calc);
    // scroll to heading
    document.getElementById("heading")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="container py-8 md:py-16">
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-8">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          SIP Calculator
        </h1>
        <p className="text-lg text-center">
          Calculate the returns on your SIP investments.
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
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SIP Amount</FormLabel>
                  <FormControl>
                    <NumberInput.Root // defaultValue={field.value.toString()}
                    >
                      <NumberInput.Control>
                        <NumberInput.Input {...field} placeholder="1000" />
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
                    How much do you want to invest every month?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration</FormLabel>
                  <FormControl>
                    <NumberInput.Root // defaultValue={field.value.toString()}
                    >
                      <NumberInput.Control>
                        <NumberInput.Input
                          {...field}
                          placeholder="10"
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
                    How many months do you want to invest for?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-2 mt-4">
            <FormLabel className="" htmlFor="year-option">
              Or Choose Duration
            </FormLabel>
            <ToggleGroup
              type="single"
              className="justify-normal space-x-1 overflow-x-scroll snap-x"
              id="year-option"
              variant={"outline"}
              onValueChange={(value) => {
                form.setValue("duration", Number(value));
                form.setFocus("duration");
              }}
            >
              {durations.map((duration) => (
                <ToggleGroupItem
                  key={duration}
                  className="whitespace-nowrap snap-start"
                  value={(duration * 12).toFixed(0).toString()}
                >
                  {`${duration} Year`}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <FormField
            control={form.control}
            name="interestRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rate</FormLabel>
                <FormControl>
                  <NumberInput.Root // defaultValue={field.value.toString()}
                  >
                    <NumberInput.Control>
                      <NumberInput.Input
                        {...field}
                        placeholder="8.5"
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
                  What is the expected rate of return?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Calculate</Button>
        </form>
      </Form>
      {
        // check if expected returns is not empty

        expectedReturns.perYearData.length > 0 && (
          <div className="mx-auto max-w-2xl my-12 space-y-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold scroll-mt-12" id="heading">
                Investment Summary
              </h2>
              <hr />
              <div className="grid grid-cols-2 gap-4">
                <Card className="grid-in-e">
                  <CardHeader>
                    <CardTitle>Expected Amount</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                        Expected Amount
                      </span>
                      <span className="font-bold">
                        {formatCurrency(
                          parseFloat(expectedReturns.expectedAmount.toFixed(2))
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="grid-in-a bg-rose-700/70 text-rose-200">
                  <CardHeader>
                    <CardTitle>Amount Invested</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-rose-50">
                        Amount Invested
                      </span>
                      <span className="font-bold">
                        {formatCurrency(
                          parseFloat(expectedReturns.totalInvested.toFixed(2))
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="grid-in-i">
                  <CardHeader>
                    <CardTitle>Interest Rate</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                        Interest Rate
                      </span>
                      <span className="font-bold">
                        {
                          expectedReturns.perYearData[
                            expectedReturns.perYearData.length - 1
                          ].interestRate
                        }
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="grid-in-d">
                  <CardHeader>
                    <CardTitle>Duration</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                        Duration
                      </span>
                      <span className="font-bold">
                        {/* 
                        if duration is less than 12 months, show months
                       */}
                        {+form.getValues("duration") < 12
                          ? +form.getValues("duration")
                          : (+form.getValues("duration") / 12)
                              .toFixed(2)
                              .replace(".00", "")}{" "}
                        {+form.getValues("duration") < 12 ? "months" : "years"}
                        {/* {(+form.getValues("duration") / 12).toFixed(2)} years */}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="grid-in-i2 bg-red-600/70 text-red-200">
                  <CardHeader>
                    <CardTitle>Investment</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-red-50">
                        Initial Investment
                      </span>
                      <span className="font-bold">
                        {formatCurrency(
                          parseFloat(
                            expectedReturns.perYearData[0].initialInvestment.toFixed(
                              2
                            )
                          )
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="grid-in-w bg-green-800 text-green-200">
                  <CardHeader>
                    <CardTitle>Wealth Gain</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground-- text-green-50">
                        Gain
                      </span>
                      <span className="font-bold">
                        {formatCurrency(
                          parseFloat(expectedReturns.totalGain.toFixed(2))
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                  className={"hidden sm:block sm:grid-in-p"}
                >
                  <PieChart width={400} height={400}>
                    <Pie
                      data={[
                        {
                          name: "Total Investment",
                          value:
                            expectedReturns.perYearData[
                              expectedReturns.perYearData.length - 1
                            ].totalInvested,
                        },
                        {
                          name: "Gain",
                          value:
                            expectedReturns.perYearData[
                              expectedReturns.perYearData.length - 1
                            ].totalGain,
                        },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        {
                          name: "Total Investment",
                          value:
                            expectedReturns.perYearData[
                              expectedReturns.perYearData.length - 1
                            ].totalInvested,
                        },
                        {
                          name: "Gain",
                          value:
                            expectedReturns.perYearData[
                              expectedReturns.perYearData.length - 1
                            ].totalGain,
                        },
                      ].map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Graphical Data</h2>

              <hr />
              <Card>
                <CardHeader>
                  <CardTitle>Future Prediction</CardTitle>
                  <CardDescription>
                    A periodic prediction of return on investment of your SIP.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={expectedReturns.perYearData}
                        margin={{
                          top: 5,
                          right: 10,
                          left: 10,
                          bottom: 0,
                        }}
                      >
                        <Tooltip
                          animationDuration={200}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                  <div className="grid grid-cols-2 gap-2">
                                    <div className="flex flex-col">
                                      <span className="text-[0.675rem] xl:text-[0.875rem] uppercase text-muted-foreground">
                                        Year
                                      </span>
                                      <span className="font-medium xl:font-bold text-xs md:text-sm xl:text-base">
                                        {payload[0].value}
                                      </span>
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-[0.675rem] xl:text-[0.875rem] uppercase text-muted-foreground">
                                        Invested
                                      </span>
                                      <span className="font-medium xl:font-bold text-xs md:text-sm xl:text-base">
                                        {formatCurrency(
                                          parseFloat(
                                            (
                                              payload[1].value as number
                                            ).toFixed(2)
                                          )
                                        )}
                                      </span>
                                    </div>
                                    <div className="flex flex-col col-span-2">
                                      <span className="text-[0.675rem] xl:text-[0.875rem] uppercase text-muted-foreground">
                                        Est. Returns
                                      </span>
                                      <span className="font-medium xl:font-bold text-xs md:text-sm xl:text-base">
                                        {formatCurrency(
                                          parseFloat(
                                            (
                                              payload[2].value as number
                                            ).toFixed(2)
                                          )
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              );
                            }

                            return null;
                          }}
                        />

                        <XAxis
                          label={"year"}
                          dataKey="year"
                          className="text-[0.8rem]"
                        />
                        <YAxis className="text-[0.8rem]" />
                        <Line
                          type="bumpX"
                          strokeWidth={4}
                          dataKey="year"
                          activeDot={{
                            r: 6,
                            style: {
                              fill: "hsl(var(--primary))",
                              opacity: 0.25,
                            },
                          }}
                          style={
                            {
                              stroke: "hsl(var(--primary))",
                              opacity: 0.25,
                            } as React.CSSProperties
                          }
                        />
                        <Line
                          type="monotone"
                          strokeWidth={2}
                          dataKey="totalInvested"
                          activeDot={{
                            r: 6,
                            style: {
                              fill: "hsl(var(--primary))",
                              opacity: 0.25,
                            },
                          }}
                          style={
                            {
                              stroke: "hsl(var(--primary))",
                              opacity: 0.15,
                            } as React.CSSProperties
                          }
                        />
                        <Line
                          type="monotone"
                          dataKey="expectedAmount"
                          strokeWidth={2}
                          activeDot={{
                            r: 8,
                            style: { fill: "hsl(var(--primary))" },
                          }}
                          style={
                            {
                              stroke: "hsl(var(--primary))",
                            } as React.CSSProperties
                          }
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Table>
              <TableCaption>
                A list of your sip prediction for year 5, 8, 10, 12 ,15 and 18.
              </TableCaption>
              <TableHeader>
                <TableRow className="whitespace-nowrap">
                  <TableHead>Year</TableHead>
                  <TableHead>
                    Investment
                    <span className="text-black dark:text-white">
                      {" "}
                      / month
                    </span>{" "}
                  </TableHead>
                  <TableHead>Total Invested</TableHead>
                  <TableHead>Future Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expectedReturns.perYearData.map((data, index) => (
                  <TableRow key={index}>
                    <TableCell>{data.year}</TableCell>
                    <TableCell className="bg-rose-500/10">
                      {formatCurrency(
                        parseFloat(data.initialInvestment.toFixed(2))
                      )}
                    </TableCell>
                    <TableCell className="bg-amber-500/10">
                      {formatCurrency(
                        parseFloat(data.totalInvested.toFixed(2))
                      )}
                    </TableCell>
                    <TableCell className="bg-emerald-300/10">
                      {formatCurrency(
                        parseFloat(data.expectedAmount.toFixed(2))
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <hr className="sm:hidden" />
            <div className="space-y-4 sm:hidden">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">
                  Gain and total Investment Percent
                </h2>
                <p className="text-muted-foreground">
                  A pie chart showing the percentage of total investment and
                  gain.
                </p>
              </div>
              <GainInvestPieCard perYearData={expectedReturns.perYearData} />
            </div>
          </div>
        )
      }
    </section>
  );
};

export default SIPCalculatorPage;

const COLORS = ["hsl(var(--primary))", "#00C49F", "#FFBB28", "#FF8042"];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

interface GainInvestPieCardProps {
  perYearData: PerYearData[];
}

const GainInvestPieCard: FC<GainInvestPieCardProps> = ({ perYearData }) => {
  return (
    <Card>
      <CardContent className="pb-4">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart width={400} height={400}>
              <Pie
                data={[
                  {
                    name: "Total Investment",
                    value: perYearData[perYearData.length - 1].totalInvested,
                  },
                  {
                    name: "Gain",
                    value: perYearData[perYearData.length - 1].totalGain,
                  },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {[
                  {
                    name: "Total Investment",
                    value: perYearData[perYearData.length - 1].totalInvested,
                  },
                  {
                    name: "Gain",
                    value: perYearData[perYearData.length - 1].totalGain,
                  },
                ].map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
