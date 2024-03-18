"use client";
import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { SchemaLoan, TypeSchemaLoan } from "@/lib/schema/loan.schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { calculateEMI } from "@/lib/logic/emi";
import { formatCurrency } from "@/lib/utils";

const FormLoan = () => {
  const [monthlyExpenses, setMonthlyExpenses] = useState({
    principalAndInterest: 0,
    monthlyExtraPayment: 0,
    propertyTaxes: 0,
    homeInsurance: 0,
    maintenanceExpenses: 0,
    totalMonthlyPayment: 0,
  });

  const [totalPayments, setTotalPayments] = useState({
    downPaymentFeesAndOneTimeExpenses: 0,
    principal: 0,
    prepayments: 0,
    interest: 0,
    taxesHomeInsuranceAndMaintenance: 0,
  });

  const getCurrentYearAndMonth = useMemo(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    // January is month 0, so we add 1 to get the correct month
    const currentMonth = currentDate.getMonth() + 1;
    return { year: currentYear, month: currentMonth };
  }, []); // Empty dependency array ensures the function is only executed once

  const { year, month } = getCurrentYearAndMonth;

  const form = useForm<TypeSchemaLoan>({
    mode: "onBlur",
    resolver: zodResolver(SchemaLoan),
    defaultValues: {
      loanDetails: {
        homeValue: 20_00_000,
        loanAmount: 20_00_000,
        downPayment: 0,
        interestRate: "9.5",
        loanTerm: 0,
        loanFee: 0,
        oneTimeExpenses: 0,
        startDateTime: `${year}-${month < 10 ? `0${month}` : month}`,
      },
      extraExpenses: {
        propertyTax: 0,
        homeInsurance: 0,
        maintanance: 0,
        loanInsurance: 0,
      },
    },
  });

  const calculateLoan = (data: TypeSchemaLoan) => {
    const emi = calculateEMI(
      data.loanDetails.loanAmount,
      parseFloat(data.loanDetails.interestRate),
      data.loanDetails.loanTerm
    );

    //       $monthly_expenses = [
    //     // money_format
    //     'emi' => $fmt->formatCurrency(round($emi), "INR"),
    //     'monthly_extra_payment' => $fmt->formatCurrency(0, "INR"),
    //     'property_taxes' => $fmt->formatCurrency(round($propertyTaxesYearly / 12), "INR"),
    //     'home_insurance' => $fmt->formatCurrency(round($homeInsuranceYearly / 12), "INR"),
    //     'maintenance_expenses' => $fmt->formatCurrency(round($maintenanceMonthly), "INR"),
    //     'total_monthly_payment' => $fmt->formatCurrency(round($emi + $propertyTaxesYearly / 12 + $homeInsuranceYearly / 12 + $maintenanceMonthly), "INR")
    // ];

    setMonthlyExpenses({
      principalAndInterest: emi,
      monthlyExtraPayment: 0,
      propertyTaxes: data.extraExpenses.propertyTax / 12,
      homeInsurance: data.extraExpenses.homeInsurance / 12,
      maintenanceExpenses: data.extraExpenses.maintanance,
      totalMonthlyPayment:
        emi +
        data.extraExpenses.propertyTax / 12 +
        data.extraExpenses.homeInsurance / 12 +
        data.extraExpenses.maintanance,
    });

    // Calculate total of all payments
    // $total_of_all_payments = [
    //     'down_payment_fees_one_time_expenses' => $fmt->formatCurrency(round($downPayment + $loanFeesCharges + $oneTimeExpenses), "INR"),
    //     'principal' => $fmt->formatCurrency(round($loanAmount), "INR"),
    //     'prepayments' => $fmt->formatCurrency(0, "INR"),
    //     'interest' => $fmt->formatCurrency(round($totalInterest), "INR"),
    //     'taxes_home_insurance_maintenance' => $fmt->formatCurrency(round(
    //         $propertyTaxesYearly * ($loanTenure / 12) +
    //             $homeInsuranceYearly * ($loanTenure / 12) +
    //             ($maintenanceMonthly * 12) * ($loanTenure / 12)
    //     ), "INR"),
    // ];

    setTotalPayments({
      downPaymentFeesAndOneTimeExpenses:
        data.loanDetails.downPayment +
        data.loanDetails.loanFee +
        data.loanDetails.oneTimeExpenses,
      principal: data.loanDetails.loanAmount,
      prepayments: 0,
      interest: emi * data.loanDetails.loanTerm - data.loanDetails.loanAmount,
      taxesHomeInsuranceAndMaintenance:
        (data.extraExpenses.propertyTax * data.loanDetails.loanTerm) / 12 +
        (data.extraExpenses.homeInsurance * data.loanDetails.loanTerm) / 12 +
        data.extraExpenses.maintanance * 12 * (data.loanDetails.loanTerm / 12),
    });
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form
          className="border-4 border-dashed border-gray-200 rounded-lg"
          onSubmit={form.handleSubmit(calculateLoan)}
        >
          <div className="p-4 lg:p-8-- space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold border-b-2 pb-1 whitespace-nowrap tracking-tight text-xl">
                Home Loan Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="loanDetails.homeValue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Home Value</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="home-value"
                          placeholder="Enter home value"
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
                  name="loanDetails.downPayment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Down Payment</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="down-payment"
                          placeholder="Enter down payment"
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
                  name="loanDetails.loanAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Amount</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-amount"
                          placeholder="Enter loan amount"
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
                  name="loanDetails.interestRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interest rate %</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="interest-rate"
                          placeholder="Enter rate of interest"
                          min={0}
                          step={"any"}
                          type="number"
                          {...field}
                        //   onChange={(v) => {
                        //     field.onChange(v.target.valueAsNumber);
                        //   }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="loanDetails.loanTerm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Tenure (Months)</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-tenure"
                          placeholder="Enter loan tenure"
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
                  name="loanDetails.loanFee"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Fees and Charges</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-fees"
                          placeholder="Enter loan fees"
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
                  name="loanDetails.oneTimeExpenses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-time Expenses</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="one-time-expenses"
                          placeholder="Enter one-time expenses"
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
                  name="loanDetails.startDateTime"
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
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold border-b-2 pb-1 whitespace-nowrap tracking-tight text-xl">
                Extra Expenses
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="extraExpenses.propertyTax"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Taxes (Yearly)</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="property-taxes"
                          placeholder="Enter property taxes"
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
                  name="extraExpenses.homeInsurance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Home Insurance (Yearly)</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="home-insurance"
                          placeholder="Enter home insurance"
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
                  name="extraExpenses.maintanance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maintenance (Monthly)</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="maintenance"
                          placeholder="Enter maintenance"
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
                  name="extraExpenses.loanInsurance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Insurance</FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-insurance"
                          placeholder="Enter loan insurance"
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
              </div>
            </div>
            <Button className="w-full">Calculate</Button>
          </div>
        </form>
      </Form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* <!-- Monthly Expenses Section --> */}
        <div className="border-4 border-dashed border-gray-200 rounded-lg p-4 lg:p-8-- space-y-4">
          <h2 className="text-xl font-semibold">Monthly Expenses</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <dt>Principal & Interest (EMI)</dt>
            <dd className="text-right">
              {formatCurrency(monthlyExpenses.principalAndInterest)}
            </dd>
            <dt>Monthly Extra Payment</dt>
            <dd className="text-right">
              {formatCurrency(monthlyExpenses.monthlyExtraPayment)}
            </dd>
            <dt>Property Taxes</dt>
            <dd className="text-right">
              {formatCurrency(monthlyExpenses.propertyTaxes)}
            </dd>
            <dt>Home Insurance</dt>
            <dd className="text-right">
              {formatCurrency(monthlyExpenses.homeInsurance)}
            </dd>
            <dt>Maintenance Expenses</dt>
            <dd className="text-right">
              {formatCurrency(monthlyExpenses.maintenanceExpenses)}
            </dd>
            <dt>Total Monthly Payment</dt>
            <dd className="text-right font-medium">
              {formatCurrency(monthlyExpenses.totalMonthlyPayment)}
            </dd>
          </div>
        </div>
        {/* <!-- Total of all Payments Section --> */}

        <div className="border-4 border-dashed border-gray-200 rounded-lg p-4 lg:p-8-- space-y-4">
          <h2 className="text-xl font-semibold">Total of all Payments</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <dt>Down Payment, Fees & One-time Expenses</dt>
            <dd className="text-right">
              {formatCurrency(totalPayments.downPaymentFeesAndOneTimeExpenses)}
            </dd>
            <dt>Principal</dt>
            <dd className="text-right">
              {formatCurrency(totalPayments.principal)}
            </dd>
            <dt>Prepayments</dt>
            <dd className="text-right">
              {formatCurrency(totalPayments.prepayments)}
            </dd>
            <dt>Interest</dt>
            <dd className="text-right">
              {formatCurrency(totalPayments.interest)}
            </dd>
            <dt>Taxes, Home Insurance & Maintenance</dt>
            <dd className="text-right">
              {formatCurrency(totalPayments.taxesHomeInsuranceAndMaintenance)}
            </dd>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormLoan;
