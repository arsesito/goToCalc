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
import { currencyFormat } from "@/lib/math";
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

type PerYearData = {
  year: number;
  expectedAmount: number;
  totalInvested: number;
  totalGain: number;
  initialInvestment: number;
  interestRate: number;
};

const sipSchema = z.object({
  //   amount: z.number().min(100, "Amount must be at least Rs. 100"),
  amount: z.union([
    z
      .number()
      .int()
      .positive("Amount must be at least Rs. 100")
      .min(100, "Amount must be at least Rs. 100"),
    z.nan(),
  ]),
  interestRate: z.number().min(1, "Interest rate must be at least 1%"),
  duration: z.number().min(3, "Duration must be at least 3 months"),
});

type SIPSchema = z.infer<typeof sipSchema>;

const SIPCalculatorPage = () => {
  const [perYearData, setPerYearData] = React.useState<PerYearData[]>([]);

  const form = useForm<SIPSchema>({
    resolver: zodResolver(sipSchema),
    mode: "onBlur",
    defaultValues: {
      amount: 1000,
      duration: 40,
      interestRate: 10,
    },
  });

  const onSubmit = (values: SIPSchema) => {
    const calc = calculate(values.amount, values.duration, values.interestRate);
    console.log(calc);
    // reset per year data
    setPerYearData([]);
    setPerYearData(calc.perYearData);
    // scroll to heading
    document.getElementById("heading")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const [activeIndex, setActiveIndex] = React.useState(0);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  return (
    <section className="container py-16">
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
          className="grid grid-cols-1 w-full max-w-2xl mx-auto space-y-8"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>SIP Amount</FormLabel>
                <FormControl>
                  <Input
                    className="py-6"
                    placeholder="1000"
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      // strip non-numeric characters except for decimal point
                      const value = e.target.value.replace(/[^0-9.]/g, "");
                      const number = Number(value);
                      field.onChange(number);
                    }}
                    autoComplete="off"
                    onKeyDown={(e) => {
                      if (e.key === "ArrowUp") {
                        field.onChange(field.value + 1);
                      } else if (e.key === "ArrowDown") {
                        field.onChange(field.value - 1);
                      }
                    }}
                  />
                </FormControl>
                <FormDescription>
                  How much do you want to invest every month?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration</FormLabel>
                  <FormControl>
                    <Input
                      className="py-6"
                      placeholder="10"
                      {...field}
                      onChange={(e) => {
                        // strip non-numeric characters
                        const value = e.target.value.replace(/[^0-9.]/g, "");
                        const number = Number(value);
                        field.onChange(number);
                      }}
                      autoComplete="off"
                      onKeyDown={(e) => {
                        // increment/decrement if arrow up/down is pressed
                        if (e.key === "ArrowUp") {
                          field.onChange(field.value + 1);
                        } else if (e.key === "ArrowDown") {
                          field.onChange(field.value - 1);
                        }
                      }}
                    />
                  </FormControl>
                  <FormDescription>
                    How many months do you want to invest for?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(5 * 12).toFixed(0).toString()}
                >
                  5 Year
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(8 * 12).toFixed(0).toString()}
                >
                  8 Year
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(10 * 12).toFixed(0).toString()}
                >
                  10 Year
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(12 * 12).toFixed(0).toString()}
                >
                  12 Year
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(15 * 12).toFixed(0).toString()}
                >
                  15 Year
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="whitespace-nowrap snap-start"
                  value={(18 * 12).toFixed(0).toString()}
                >
                  18 Year
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          <FormField
            control={form.control}
            name="interestRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rate</FormLabel>
                <FormControl>
                  <Input
                    className="py-6"
                    placeholder="10"
                    {...field}
                    onChange={(e) => {
                      // strip non-numeric characters
                      const value = e.target.value.replace(/[^0-9.]/g, "");
                      const number = Number(value);
                      field.onChange(number);
                    }}
                    autoComplete="off"
                    onKeyDown={(e) => {
                      // increment/decrement if arrow up/down is pressed
                      if (e.key === "ArrowUp") {
                        field.onChange(field.value + 1);
                      } else if (e.key === "ArrowDown") {
                        field.onChange(field.value - 1);
                      }
                    }}
                  />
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
      {perYearData.length > 0 && (
        <div className="mx-auto max-w-2xl my-12 space-y-16">
          {/* 
          Expected Amount: $278,657.27

Amount Invested: $120,000.00

Wealth Gain: $158,657.27
 */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold scroll-mt-12" id="heading">
              Investment Summary
            </h2>
            <hr />
            <div className="grid grid-areas-layout_mobile sm:grid-areas-layout gap-4">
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
                      {currencyFormat(
                        calculate(
                          form.getValues("amount"),
                          form.getValues("duration"),
                          form.getValues("interestRate")
                        ).expectedAmount
                      )}
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card className="grid-in-a">
                <CardHeader>
                  <CardTitle>Amount Invested</CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="flex flex-col">
                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                      Amount Invested
                    </span>
                    <span className="font-bold">
                      {currencyFormat(
                        parseFloat(
                          perYearData[
                            perYearData.length - 1
                          ].totalInvested.toFixed(2)
                        )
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
                      {perYearData[perYearData.length - 1].interestRate}%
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

              <Card className="grid-in-i2">
                <CardHeader>
                  <CardTitle>Investment</CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="flex flex-col">
                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                      Initial Investment
                    </span>
                    <span className="font-bold">
                      {currencyFormat(
                        parseFloat(
                          perYearData[
                            perYearData.length - 1
                          ].initialInvestment.toFixed(2)
                        )
                      )}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="grid-in-w">
                <CardHeader>
                  <CardTitle>Wealth Gain</CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="flex flex-col">
                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                      Gain
                    </span>
                    <span className="font-bold">
                      {currencyFormat(
                        parseFloat(
                          perYearData[perYearData.length - 1].totalGain.toFixed(
                            2
                          )
                        )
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
                          perYearData[perYearData.length - 1].totalInvested,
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
                        value:
                          perYearData[perYearData.length - 1].totalInvested,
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
                      data={perYearData}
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
                                      {currencyFormat(
                                        parseFloat(
                                          (payload[1].value as number).toFixed(
                                            2
                                          )
                                        )
                                      )}
                                    </span>
                                  </div>
                                  <div className="flex flex-col col-span-2">
                                    <span className="text-[0.675rem] xl:text-[0.875rem] uppercase text-muted-foreground">
                                      Est. Returns
                                    </span>
                                    <span className="font-medium xl:font-bold text-xs md:text-sm xl:text-base">
                                      {currencyFormat(
                                        parseFloat(
                                          (payload[2].value as number).toFixed(
                                            2
                                          )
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
                          style: { fill: "hsl(var(--primary))", opacity: 0.25 },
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
                          style: { fill: "hsl(var(--primary))", opacity: 0.25 },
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
              {perYearData.map((data, index) => (
                <TableRow key={index}>
                  <TableCell>{data.year}</TableCell>
                  <TableCell className="bg-rose-500/10">
                    {currencyFormat(
                      parseFloat(data.initialInvestment.toFixed(2))
                    )}
                  </TableCell>
                  <TableCell className="bg-amber-500/10">
                    {currencyFormat(parseFloat(data.totalInvested.toFixed(2)))}
                  </TableCell>
                  <TableCell className="bg-emerald-300/10">
                    {currencyFormat(parseFloat(data.expectedAmount.toFixed(2)))}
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
                A pie chart showing the percentage of total investment and gain.
              </p>
            </div>
            <GainInvestPieCard perYearData={perYearData} />
          </div>
        </div>
      )}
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
