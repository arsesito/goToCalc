"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { faqData } from "./faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const MAX_TRUNCATED_TEXT_LENGTH = 24;
const MAX_LOAN_AMOUNT = 10_00_00_000;
const MAX_INTEREST_RATE = 15;
const MAX_LOAN_TERM = 30;

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(isNaN(amount) ? 0 : amount);
};

// INR to readable format (lakh, crore)
const formatCurrencyReadable = (amount: number) => {
  if (amount >= 10000000) {
    return `₹${amount / 10000000} Cr`;
  }
  if (amount >= 100000) {
    return `₹${amount / 100000} L`;
  }
  return amount;
};

const HomeLoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState<number | undefined>(undefined);
  const [interestRate, setInterestRate] = useState<number | undefined>(
    undefined
  );
  const [loanTerm, setLoanTerm] = useState<number | undefined>(undefined);
  const [emi, setEmi] = useState<number | undefined>(undefined);
  const [totalAmountPayable, setTotalAmountPayable] = useState<
    number | undefined
  >(undefined);
  const [totalInterestPayable, setTotalInterestPayable] = useState<
    number | undefined
  >(undefined);

  const calculateEMI = () => {
    if (!loanAmount || !interestRate || !loanTerm) {
      return;
    }
    const principal = loanAmount;
    const rate = interestRate / 1200; // Monthly interest rate
    const term = loanTerm * 12; // Term in months

    const emiValue =
      (principal * rate * Math.pow(1 + rate, term)) /
      (Math.pow(1 + rate, term) - 1);

    const totalAmount = emiValue * term;
    setEmi(emiValue);
    setTotalAmountPayable(totalAmount);
    setTotalInterestPayable(totalAmount - principal);
  };

  return (
    <div className="relative min-h-dvh">
      <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <h3 className="font-semibold whitespace-nowrap tracking-tight text-2xl">
          Home loan EMI calculator
        </h3>
        <p className="text- text-gray-600 mt-1">
          This tool helps borrowers calculate the EMI amount they need to pay
          each month based on their loan amount, interest rate and loan tenure.
          and gives you an estimate of the total interest payable over the loan
          term. The tool also provides a breakdown of the principal and interest
          components of EMI. It also allows users to adjust the loan amount and
          loan tenure to see how these changes impact EMI and the total interest
          payable.
        </p>
        <div className="px-4 py-6 sm:px-0 space-y-6 md:space-y-16">
          <div className="border-4 border-dashed border-gray-200 rounded-lg">
            <div className="p-8">
              <div className="mt-4 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold border-b-2 pb-1 whitespace-nowrap tracking-tight text-xl">
                    Home Loan Details
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="home-value"
                      >
                        Home Value
                      </label>
                      <Input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="home-value"
                        placeholder="Enter home value"
                        min={0}
                        required
                        type="number"
                        defaultValue={2000000}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="down-payment"
                      >
                        Down Payment
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="down-payment"
                        placeholder="Enter down payment"
                        max={100}
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="loan-amount"
                      >
                        Loan Amount
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="loan-amount"
                        placeholder="Loan amount"
                        type="number"
                        defaultValue={20000000}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="interest-rate"
                      >
                        Interest Rate (%)
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="interest-rate"
                        placeholder="Enter interest rate"
                        step="any"
                        required
                        type="number"
                        defaultValue="9.5"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="loan-tenure"
                      >
                        Loan Tenure (Months)
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="loan-tenure"
                        placeholder="Enter loan tenure"
                        min={0}
                        required
                        type="number"
                        defaultValue={240}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="loan-fees"
                      >
                        Loan Fees and Charges
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="loan-fees"
                        placeholder="Enter loan fees"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="one-time-expenses"
                      >
                        One-time Expenses
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="one-time-expenses"
                        placeholder="Enter one-time expenses"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="start-month"
                      >
                        Start Month
                      </label>
                      <input
                        type="month"
                        className=" h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="start-month"
                        placeholder="Enter month"
                        required
                        defaultValue="2024-03"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold border-b-2 pb-1 whitespace-nowrap tracking-tight text-xl">
                    Extra Expenses
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="property-taxes"
                      >
                        Property Taxes (Yearly)
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="property-taxes"
                        placeholder="Enter property taxes"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="home-insurance"
                      >
                        Home Insurance (Yearly)
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="home-insurance"
                        placeholder="Enter home insurance"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="maintenance"
                      >
                        Maintenance (Monthly)
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="maintenance"
                        placeholder="Enter maintenance"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm"
                        htmlFor="loan-insurance"
                      >
                        Loan Insurance
                      </label>
                      <input
                        className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        id="loan-insurance"
                        placeholder="Enter loan insurance"
                        min={0}
                        required
                        type="number"
                        defaultValue={0}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <Button className="w-full" onClick={calculateEMI}>
                    Calculate
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <Article />
          <div className="bg-white rounded-lg mt-8">
            {faqData.map(({ acceptedAnswer, name }, index) => (
              <Accordion type="single" collapsible key={index}>
                <AccordionItem value="item-1">
                  <AccordionTrigger className="lg:text-xl">
                    {name}
                  </AccordionTrigger>
                  <AccordionContent className="lg:text-base">
                    {acceptedAnswer.text}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeLoanCalculator;

const Article = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const onApply = async () => {
    setIsLoading(true);
    // 20 seconds delay to simulate the form submission
    await new Promise((resolve) => setTimeout(resolve, 20000));
    setIsLoading(false);
    window.open(
      "https://docs.google.com/forms/d/e/1FAIpQLSdJnWzc7g0x1MSI5YqvPPZmRrLnNUlEKsNidppYCWKFQ3DFsw/viewform"
    );
    setIsLoaded(true);
  };
  return (
    <div className="prose prose-headings:font-cal max-w-none">
      <section id="blockText" className="col">
        <div className="calculator-about">
          {/* <h2>Table of Contents</h2>
          <ol>
            <li>
              <a href="#mortgage-definition-1">Mortgage Definition</a>
            </li>
            <li>
              <a href="#how-mortgages-work-2">How Mortgages Work</a>
            </li>
            <li>
              <a href="#the-mortgage-process-3">The Mortgage Process</a>
            </li>
            <li>
              <a href="#types-of-mortgages-4">Types of Mortgages</a>
              <ol style={{ paddingTop: "10px", listStyleType: "upper-roman" }}>
                <li>
                  <a href="#adjustable-rate-5">Adjustable-Rate</a>
                </li>
                <li>
                  <a href="#interest-only-6">Interest-Only</a>
                </li>
                <li>
                  <a href="#fixed-rate-7">Fixed-Rate</a>
                </li>
                <li>
                  <a href="#reverse-mortgages-8">Reverse Mortgages</a>
                </li>
              </ol>
            </li>
            <li>
              <a href="#current-average-mortgage-rates-9">
                Current Average Mortgage Rates
              </a>
            </li>
            <li>
              <a href="#payments-included-in-a-mortgage-10">
                Payments Included in a Mortgage
              </a>
              <ol style={{ paddingTop: "10px", listStyleType: "upper-roman" }}>
                <li>
                  <a href="#principal-11">Principal</a>
                </li>
                <li>
                  <a href="#interest-12">Interest</a>
                </li>
                <li>
                  <a href="#taxes-13">Taxes</a>
                </li>
                <li>
                  <a href="#insurance-14">Insurance</a>
                </li>
              </ol>
            </li>
            <li>
              <a href="#how-to-find-the-best-mortgage-15">
                How to Find the Best Mortgage
              </a>
            </li>
            <li>
              <a href="#how-to-qualify-for-a-mortgage-16">
                How to Qualify for a Mortgage
              </a>
            </li>
            <li>
              <a href="#important-mortgage-terminology-to-know-17">
                Important Mortgage Terminology to Know
              </a>
            </li>
            <li>
              <a href="#example-of-calculating-a-mortgage-in-the-u-s-18">
                Example of Calculating a Mortgage in the U.S.
              </a>
            </li>
          </ol> */}
          {/* 
          <p className="calculator-illustration">
            <img
              src="/finance/home-loan/assets/images/illustration-1.svg"
              alt="Home Loan Calculator"
            />
          </p> */}
          <div className="calculator-about__wrapper">
            <p>
              Whether you’re a first-time homebuyer or refinancing an existing
              home, a mortgage calculator can help you understand your monthly
              payments. Understanding how your down payment, interest rate,
              term, property location, and other factors will affect the monthly
              cost is vital. Keep reading to learn more about the mortgage
              payment calculator and why to use one.
            </p>
            <h2>
              Mortgage Definition
              <a
                // @ts-ignore
                name="mortgage-definition-1"
              />
            </h2>
            <p>
              A mortgage is a loan used to maintain or purchase land, a home, or
              other properties. Mortgages are secured loans where the property
              serves as collateral. They are agreements created to show that the
              borrower consents to make regular payments to a lender over time
              for the loan principal and interest.
            </p>
            <Button
              variant={"destructive"}
              className="text-medium mx-auto block rounded-full text-white font-medium"
              size={"lg"}
              onClick={onApply}
            >
              {isLoading ? (
                <>
                  <span className="flex items-center gap-2">
                    <Loader2 className="animate-spin h-5 w-5" />
                    <span>Loading...</span>
                  </span>
                </>
              ) : (
                "Apply Here"
              )}
            </Button>
            {isLoaded ? (
              <p className="text-black">
                Thank you for applying. You will be redirected to the
                application form. If you are not redirected,{" "}
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdJnWzc7g0x1MSI5YqvPPZmRrLnNUlEKsNidppYCWKFQ3DFsw/viewform"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-600 underline"
                >
                  click here
                </a>
              </p>
            ) : (
              ""
            )}
            <p>
              Applying for a mortgage is typically done through a lender. This
              person will check to ensure the buyer meets all requirements,
              including down payments and credit scores. A mortgage application
              goes through a rigorous underwriting process before entering the
              closing phase. There are several types of mortgage loans,
              including fixed rate and conventional loans.
            </p>
            <h2>
              How Mortgages Work
              <a
                // @ts-ignore
                name="how-mortgages-work-2"
              />
            </h2>
            <p>
              Businesses and individuals use mortgage loans to purchase real
              estate without paying for the entire purchase up front. Once a
              mortgage is approved, the borrower is expected to repay the loan
              principal plus interest over a certain amount of years until the
              property is paid for and owned free and clear.
            </p>
            <p>
              Many traditional mortgages feature a mortgage amortization
              schedule, where the regular payments are the same each month. The
              only difference is that the proportions of interest and principal
              will be applied differently over the life of the loan. Most
              mortgages in the U.S. have terms that last for 15 or 30 years.
            </p>
            <p>
              You may even hear a mortgage referred to as a lien against the
              property or a claim on the property. Hence, if the borrower fails
              to follow the mortgage amortization schedule, the lender may
              foreclose on the real estate.
            </p>
            <p>
              For instance, a buyer pledges their home to a lender, which means
              the lender now has a claim on the house. This provides the lender
              interest in the home, where if the buyer defaults on the loan they
              can foreclose. During a foreclosure, the lender can evict the
              buyer, sell the house, and use the money to recoup the mortgage
              debt.
            </p>
            <h2>
              The Mortgage Process
              <a
                // @ts-ignore
                name="the-mortgage-process-3"
              />
            </h2>
            <p>
              The mortgage process begins with borrowers submitting loan
              applications to one or more lenders. The lender will want evidence
              that the potential buyer can repay the loan. They will ask for
              documentation such as investment and bank statements, proof of
              current employment, and tax returns. The lender will also run
              credit checks to look at your payment history.
            </p>
            <p>
              Upon approval, the lender offers the borrower a mortgage for a
              specified amount and interest rate. The process can be started
              while you’re still shopping for a home through a preapproval or
              after you’ve already found one. Checking with lenders to ensure
              you’re pre-approved is an effective way to better position
              yourself in the housing market. When a buyer has a preapproval
              letter, it tells the seller that the person has the funds to
              support their offer.
            </p>
            <p>
              After the buyer and seller agree on terms, there will be a meeting
              for closing. Sometimes the homebuyers attend, and sometimes it’s
              just their representatives. The closing process is when the
              borrower pays the down payment, and the seller transfers ownership
              to the buyer and receives their money. The buyer may need to sign
              additional mortgage paperwork, and the lender may collect
              origination fees for the loan. At times, these fees come in the
              form of mortgage points.
            </p>
            <h2>
              Types of Mortgages
              <a
                // @ts-ignore
                name="types-of-mortgages-4"
              />
            </h2>
            <p>
              There are several types of mortgage loans available. Among the
              most common are 15-year and 30-year fixed-rate loans. However,
              some mortgages feature terms as low as five years, while others
              can last for 40 years or more. Using an amortization calculator,
              you&apos;ll find that if you take out longer loans, it will reduce
              the cost each month, but you&apos;ll pay more interest over the
              life of the loan.
            </p>
            <p>
              Yet, mortgages can differ in other ways aside from the length of
              the terms. For example, there are specific types of home loans
              such as Department of Veteran Affairs Loans (VA), Federal Housing
              Administration loans (FHA), and Department of Agriculture loans
              (USDA). These loans are designed for specific home buyers who do
              not have the credit scores, down payments, or income to qualify
              for conventional home loans.
            </p>
            <p>Here’s a closer look at the most common mortgage types:</p>
            <h3>
              Adjustable-Rate
              <a
                // @ts-ignore
                name="adjustable-rate-5"
              />
            </h3>
            <p>
              Adjustable-rate loans feature a fixed interest rate for a
              beginning term and then typically change based on current interest
              rates. Often the initial interest rate is lower than the current
              market rate, making such mortgages more affordable right away. But
              they are potentially less profitable in the future if interest
              rates rise sharply. These loans generally have caps on how much
              the interest rate can increase each time and in total over the
              loan term.
            </p>
            <h3>
              Interest-Only
              <a
                // @ts-ignore
                name="interest-only-6"
              />
            </h3>
            <p>
              Interest-only home loans are less common than other types and
              often involve complex mortgage amortization schedules that are
              best for sophisticated borrowers. Beware that it’s not uncommon
              for these loans to require a large balloon payment at the end of
              your term.
            </p>
            <p>
              This mortgage type caused many homeowners to face financial
              devastation during the early 2000s housing bubble.
            </p>
            <h3>
              Fixed-Rate
              <a
                // @ts-ignore
                name="fixed-rate-7"
              />
            </h3>
            <p>
              This is one of the most popular mortgage types because borrowers
              know precisely what they’ll pay each month. After the loan is
              originated and the interest rate is locked in, it will not change
              until the end of the loan or until you refinance. Though these
              loans are great for budgeting your monthly bills, you will not
              benefit from decreases in interest rates over time, as you would
              from an adjustable-rate mortgage.
            </p>
            <h3>
              Reverse Mortgages
              <a
                // @ts-ignore
                name="reverse-mortgages-8"
              />
            </h3>
            <p>
              Of all the available mortgages, these are the most unique. They
              are designed for people over 62 who want to convert a portion of
              their home equity into cash. These financial instruments allow
              homeowners to borrow against their home’s value and receive the
              payment in one lump sum, a line of credit, or fixed monthly
              payments. The remaining loan balance comes due when the borrower
              sells the home, permanently moves from it or passes away.
            </p>
            <h2>
              Current Average Mortgage Rates
              <a
                // @ts-ignore
                name="current-average-mortgage-rates-9"
              />
            </h2>
            <p>
              The amount you’ll pay for a mortgage depends on the type you
              choose, the term, interest rates, and discount points paid.
              Understanding that interest rates can vary from lender to lender
              or from week to week is crucial, so be sure to check out more of
              the available opportunities in the market.
            </p>
            <p>
              In 2020, mortgage rates in the U.S. reached near-record lows, with
              the average rate falling around 2.66 percent for a 30-year fixed
              rate. Mortgage rates remained rather low through 2021 but began to
              trend upward during the last month of the year. Here’s a look at
              home loan interest rates as of September 2022:
            </p>
            <ul>
              <li>Fixed-rate 30-year mortgage: 6.89%</li>
              <li>Fixed-rate 15-year mortgage: 5.528%</li>
              <li>10/6 Adjustable-rate mortgage: 6.435%</li>
            </ul>
            <h2>
              Payments Included in a Mortgage
              <a
                // @ts-ignore
                name="payments-included-in-a-mortgage-10"
              />
            </h2>
            <p>
              There are four main factors included in the mortgage payment
              calculation. These factors are interest, principal, insurance, and
              taxes. The following information will utilize a $100,000 mortgage
              for the example.
            </p>
            <h3>
              Principal
              <a
                // @ts-ignore
                name="principal-11"
              />
            </h3>
            <p>
              Each monthly mortgage payment includes a specific amount that goes
              straight to the loan’s principal balance. Mortgages are
              structured, so the principal payments begin low and increase with
              each completed payment. Hence, payments made over the first
              several years have more applied toward interest than the
              principal, and the opposite is true at the end of your term. In
              the example, the principal amount is $100,000.
            </p>
            <h3>
              Interest
              <a
                // @ts-ignore
                name="interest-12"
              />
            </h3>
            <p>
              The lender charges interest to reward themselves for taking the
              risk to loan you the money. This rate directly impacts the amount
              a borrower pays each month. The higher the interest rate, the
              higher the monthly mortgage payments.
            </p>
            <p>
              It’s vital to mention that higher interest rates will reduce the
              overall amount you can borrow, while lower rates will increase the
              amount. For our example, let’s say the interest rate on the
              $100,000 principal is 6 percent. The combined interest and
              principal on a 30-year loan would be right around $600, depending
              on your location. However, if the $100,000 loan had a 9 percent
              interest rate, the monthly mortgage payment would be closer to
              $800.
            </p>
            <h3>
              Taxes
              <a
                // @ts-ignore
                name="taxes-13"
              />
            </h3>
            <p>
              Property or real estate taxes are also assessed by the local
              government and used to fund public programs such as police,
              schools, and fire departments. These taxes are assessed yearly,
              but you can pay them monthly in your mortgage payments. The amount
              you owe should be divided by the number of payments you will make
              in one year. Your lender will collect and deposit the payments
              into escrow until the taxes are due.
            </p>
            <h3>
              Insurance
              <a
                // @ts-ignore
                name="insurance-14"
              />
            </h3>
            <p>
              The last factor that impacts your mortgage payment is insurance,
              which is handled similarly to property taxes. With this, you
              should understand that two forms of insurance may be included in
              your mortgage amortization schedule.
            </p>
            <p>
              The first type is property insurance, which protects the property
              and belongings from disasters such as theft or fire. The other
              type of insurance is PMI, which is mandatory for anyone purchasing
              a home with less than 20 percent down. This insurance is in place
              to protect the lender if the borrower cannot repay the loan.
            </p>
            <p>
              Since this insurance decreases the risk of default on the loan,
              PMI allows lenders to sell the mortgage to investors. The PMI
              ensures that the investor’s debt investment will be recovered. The
              coverage can be dropped after the borrower’s home has a minimum of
              20% equity.
            </p>
            <p>
              Though Interest, principal, taxes, and insurance account for most
              mortgages, you can opt for a home loan that does not include
              insurance or taxes as part of the payment. Remember that while
              your monthly payments are lower, you are still responsible for
              paying the insurance and taxes.
            </p>
            <h2>
              How to Find the Best Mortgage
              <a
                // @ts-ignore
                name="how-to-find-the-best-mortgage-15"
              />
            </h2>
            <p>
              Credit unions, banks, and loan and savings institutions used to be
              some of the only places to secure home loans. Today, there are
              many mortgage lenders to choose from, including nonbanks.
            </p>
            <p>
              When shopping for the best mortgage, be sure to use a free
              mortgage calculator to help compare estimated payments based on
              the mortgage type, down payment, and interest rate. It’s also a
              great tool to help you decide how much home you can comfortably
              afford.
            </p>
            <p>
              Aside from the interest and principal, the mortgage servicer or
              lender may also open an escrow account to pay property insurance,
              taxes, and other expenses. These costs are added to your monthly
              loan payments.
            </p>
            <p>
              Ultimately, shopping around is the easiest way to find the best
              mortgage. After you use the amortization calculator to see how
              much house you can afford, you must find a lender who will offer a
              loan within those limits.
            </p>
            <h2>
              How to Qualify for a Mortgage
              <a
                // @ts-ignore
                name="how-to-qualify-for-a-mortgage-16"
              />
            </h2>
            <p>
              Lenders check several vital factors to determine if a person can
              qualify for a home loan. Here are the questions you should ask
              yourself before applying for a mortgage:
            </p>
            <ul>
              <li>Do you have what is considered a “good” credit score?</li>
              <li>
                Have you recently filed for bankruptcy or had a foreclosure?
              </li>
              <li>Do you have a lot of monthly debt already?</li>
              <li>
                Does your credit history contain collections or many late
                payments?
              </li>
              <li>Are your credit cards maxed?</li>
            </ul>
            <p>
              Saying yes to just one of these factors does not automatically
              count you out. For example, with a credit score, some home loan
              types allow you to have as low as 580. However, if you’ve answered
              yes to multiple questions on the list, it may be best to work on
              those points before applying with a lender.
            </p>
            <h2>
              Important Mortgage Terminology to Know
              <a
                // @ts-ignore
                name="important-mortgage-terminology-to-know-17"
              />
            </h2>
            <p>
              An online mortgage loan calculator will help estimate your monthly
              mortgage payments with little information. To effectively use the
              calculator, here is some terminology you should know:
            </p>
            <ul>
              <li>
                Home Price: The dollar amount you’ll need to pay for the house.
              </li>
              <li>Down Payment: The money given to the home’s seller.</li>
              <li>
                Loan Amount: The amount that will be financed to buy the home.
                You deduct the down payment amount from the home price to find
                this number.
              </li>
              <li>Loan Term: The length of time your mortgage will last.</li>
              <li>
                Interest Rate: The amount paid to the lender for allowing you to
                borrow the money.
              </li>
            </ul>
            <h2>
              Example of Calculating a Mortgage in the U.S.
              <a
                // @ts-ignore
                name="example-of-calculating-a-mortgage-in-the-u-s-18"
              />
            </h2>
            <p>
              Let’s suppose that the home you want to buy is $100,000. The
              lender offers you a loan for 30 years at 6 percent interest. To
              determine your monthly mortgage payments, use the free mortgage
              calculator and input this data:
            </p>
            <ul>
              <li>Purchase Price: $100,000</li>
              <li>Down Payment: We used 20% for our example</li>
              <li>Mortgage Term: 30-year fixed-rate</li>
              <li>Zip Code: We used 90005 for our example</li>
            </ul>
            <p>
              As you’ll see, the monthly payment on an $80,000 loan would be
              $622.90.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
