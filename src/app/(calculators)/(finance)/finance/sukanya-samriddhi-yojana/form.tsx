"use client";
import React, { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Schedule } from "@/lib/logic/emi";
import AnimatedNumber from "@/components/animated-text";
import {
  MOST_RECENT_INTEREST_RATE,
  SchemaSSY,
  TypeSchemaSSY,
} from "@/lib/schema/ssy.schema";

const FormLoan = () => {
  const getCurrentYearAndMonth = useMemo(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    // January is month 0, so we add 1 to get the correct month
    const currentMonth = currentDate.getMonth() + 1;
    return { year: currentYear, month: currentMonth };
  }, []); // Empty dependency array ensures the function is only executed once

  const { year, month } = getCurrentYearAndMonth;

  const [maturityStats, setMaturityStats] = useState({
    totalInvestment: 5250,
    totalInterest: 430.49999999999994,
    totalMaturity: 5680.5,
    maturityEndYear: 2045,
  });

  const form = useForm<TypeSchemaSSY>({
    mode: "onBlur",
    resolver: zodResolver(SchemaSSY),
    defaultValues: {
      yearlyContribution: 250,
      girlAge: 12,
      startPeriod: `${year}-${month < 10 ? `0${month}` : month}`,
    },
  });

  const calculateLoan = useCallback((data: TypeSchemaSSY) => {
    // the maturity period is 21 years from the start year
    const maturityYear = new Date(data.startPeriod).getFullYear() + 21;

    const totalInvestment = data.yearlyContribution * 21;
    // the interest rate is fixed at 8.2% per annum
    const totalInterest =
      (totalInvestment * MOST_RECENT_INTEREST_RATE.rate) / 100;

    setMaturityStats({
      totalInvestment,
      totalInterest,
      totalMaturity: totalInvestment + totalInterest,
      maturityEndYear: maturityYear,
    });
  }, []);

  const rowVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.04, // Stagger the animation
      },
    }),
    // stagger on exit too
    exit: (i: number) => ({
      opacity: 0,
      y: -20,
      transition: {
        delay: i * 0.04,
      },
    }),
  };
  return (
    <article className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Form {...form}>
          <form
            className="border-4 border-dashed border-gray-200 rounded-lg"
            onSubmit={form.handleSubmit(calculateLoan)}
          >
            <div className="p-4 lg:p-8-- space-y-6-- h-full flex flex-col">
              <div className="space-y-4">
                <h3 className="font-semibold border-b pb-2 whitespace-nowrap tracking-tight text-xl">
                  Calculate SSY
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="yearlyContribution"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Yearly Contribution (₹)</FormLabel>
                        <FormControl>
                          <Input
                            inputMode="numeric"
                            pattern="[0-9]*"
                            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            id="yearly-contribution"
                            placeholder="Enter yearly deposit"
                            min={0}
                            type="number"
                            {...field}
                            onChange={(v) => {
                              field.onChange(v.target.valueAsNumber);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="startPeriod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Month</FormLabel>
                        <FormControl>
                          <Input
                            type="month"
                            className="block ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            id="start-month"
                            placeholder="Enter month"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* fixed interest rate info */}
                <div className="pb-2">
                  <dt>
                    <span className="font-normal text-sm">Interest Rate</span>
                  </dt>
                  <dd>
                    <span className="text-sm">
                      Fixed interest rate of{" "}
                      <strong>{MOST_RECENT_INTEREST_RATE.rate}%</strong> per
                      annum (As of{" "}
                      {MOST_RECENT_INTEREST_RATE.period.end.getFullYear()})
                    </span>
                  </dd>
                </div>
              </div>

              <Button className="w-full mt-auto">Calculate</Button>
            </div>
          </form>
        </Form>
        <div className="border-4 border-dashed border-gray-200 rounded-lg p-4 lg:p-8-- space-y-4">
          <h2 className="text-xl font-semibold">Monthly Expenses</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <dt>Total Contribution</dt>
            <dd className="text-right">
              <AnimatedNumber to={maturityStats.totalInvestment} />
            </dd>
            <dt>Total Interest</dt>
            <dd className="text-right">
              <AnimatedNumber to={maturityStats.totalInterest} />
            </dd>
            <dt>Total Maturity</dt>
            <dd className="text-right">
              <AnimatedNumber to={maturityStats.totalMaturity} />
            </dd>
            <dt>Maturity Year</dt>
            <dd className="text-right">{maturityStats.maturityEndYear}</dd>
          </div>
        </div>
      </div>

      {/* <div className="space-y-6">
        <h2
          className="text-2xl font-semibold whitespace-nowrap tracking-tight"
          id="home-loan-payment-schedule"
        >
          Home Loan Payment Schedule
        </h2>

        <Table>
          <TableCaption>
            Payment schedule for the home loan, including the principal and
            interest paid each month
          </TableCaption>
          <TableHeader>
            <TableRow className="text-black">
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm">
                Year
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm bg-green-300 text-green-800">
                Principal (A)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm bg-amber-300 text-amber-800">
                Interest (B)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-center bg-violet-300 text-violet-800">
                Taxes, Home Insurance <br /> & Maintenance (C)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-center">
                Total Payment <br />
                (A + B + C)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm">
                Balance
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-right">
                Loan Paid (%)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(repaymentSchedule).map(([year, yearData]) => (
              <React.Fragment key={year}>
                <TableRow>
                  <TableCell
                    className="flex gap-2 font-semibold cursor-pointer"
                    onClick={() => toggleYear(Number(year))}
                  >
                    <span className="size-5 border grid place-items-center border-black">
                      {expandedYear === Number(year) ? (
                        <Minus size={24} className="size-3" />
                      ) : (
                        <Plus size={24} className="size-3" />
                      )}
                    </span>
                    <span>{year}</span>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.principal)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.interest)}
                  </TableCell>
                  <TableCell className="text-center">
                    {formatCurrency(yearData.paid_this_year.charges)}
                  </TableCell>
                  <TableCell className="text-center">
                    {formatCurrency(yearData.paid_this_year.total_payment)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.balance)}
                  </TableCell>
                  <TableCell className="text-right">
                    {parseFloat(
                      yearData.paid_this_year.loan_paid_percentage
                    ).toFixed(2)}
                    %
                  </TableCell>
                </TableRow>
                <AnimatePresence mode="wait">
                  {expandedYear === Number(year) &&
                    yearData.monthly_emi_breakdown.map(
                      (monthData: MonthData, index: number) => (
                        <motion.tr
                          key={index}
                          variants={rowVariants}
                          initial="hidden"
                          animate="visible"
                          custom={index} // This is used for staggering
                          exit="exit"
                          className="bg-neutral-100 border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                        >
                          <TableCell className="text-center">
                            {new Date(
                              Number(year),
                              monthData.month - 1
                            ).toLocaleString("default", { month: "short" })}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.principal)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.interest)}
                          </TableCell>
                          <TableCell className="text-center">
                            {formatCurrency(monthData.charges)}
                          </TableCell>
                          <TableCell className="text-center">
                            {formatCurrency(monthData.total_payment)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.balance)}
                          </TableCell>
                          <TableCell className="text-right">
                            {parseFloat(
                              `${monthData.loan_paid_percentage}`
                            ).toFixed(2)}
                            %
                          </TableCell>
                        </motion.tr>
                      )
                    )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </div> */}
    </article>
  );
};

export default FormLoan;
