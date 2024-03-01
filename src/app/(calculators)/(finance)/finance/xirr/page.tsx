"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Info, Loader2 } from "lucide-react";
import { faqData } from "./faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type CashFlowEvent = {
  id: number;
  date: Date;
  value: number;
};

type CashFlow = {
  amount: number;
  date: Date;
};

/**
 * Calculates the Extended Internal Rate of Return (XIRR) for a series of cash flows.
 *
 * @param cashFlows An array of cash flow objects, each with an `amount` and a `date`.
 * @param initialGuess (optional) The initial guess for the XIRR.
 * @returns The XIRR as a decimal.
 */
function calculateXIRR(
  cashFlows: CashFlow[],
  initialGuess: number = 0.1
): number {
  const maxIterations = 100;
  const precision = 0.000001;
  let guess = initialGuess;
  let x0 = guess;
  let x1 = 0.0;
  let f0 = 0.0;
  let f1 = 0.0;
  let derivative = 0.0;

  for (let i = 0; i < maxIterations; i++) {
    f0 = npv(x0, cashFlows);
    derivative = npvDerivative(x0, cashFlows);

    if (derivative === 0) {
      throw new Error("Newton-Raphson: Derivative was zero.");
    }

    x1 = x0 - f0 / derivative;

    const err = Math.abs(x1 - x0);
    if (err <= precision) {
      return x1;
    }

    x0 = x1;
  }

  throw new Error("XIRR calculation did not converge.");
}

/**
 * Calculates the Net Present Value (NPV) for a series of cash flows at a given rate.
 *
 * @param rate The discount rate.
 * @param cashFlows An array of cash flow objects.
 * @returns The NPV.
 */
function npv(rate: number, cashFlows: CashFlow[]): number {
  let totalValue = 0.0;

  cashFlows.forEach((cf, i) => {
    const t =
      (cf.date.getTime() - cashFlows[0].date.getTime()) /
      (1000 * 60 * 60 * 24 * 365);
    totalValue += cf.amount / Math.pow(1 + rate, t);
  });

  return totalValue;
}

/**
 * Calculates the derivative of the NPV function for a given rate, used in the Newton-Raphson method.
 *
 * @param rate The discount rate.
 * @param cashFlows An array of cash flow objects.
 * @returns The derivative of the NPV.
 */
function npvDerivative(rate: number, cashFlows: CashFlow[]): number {
  let totalValue = 0.0;

  cashFlows.forEach((cf, i) => {
    if (i === 0) return; // Skip first cash flow since it's usually an outflow and at time 0
    const t =
      (cf.date.getTime() - cashFlows[0].date.getTime()) /
      (1000 * 60 * 60 * 24 * 365);
    totalValue -= (t * cf.amount) / Math.pow(1 + rate, t + 1);
  });

  return totalValue;
}

const XIRRCalculator = () => {
  const [initialInvestment, setInitialInvestment] = useState<number>(0);
  const [initialInvestmentDate, setInitialInvestmentDate] = useState<Date>(
    new Date()
  );
  const [cashFlowEvents, setCashFlowEvents] = useState<number>(2);
  const [cashFlowEventsData, setCashFlowEventsData] = useState<CashFlowEvent[]>(
    []
  );

  useEffect(() => {
    // Update cash flow events data while preserving existing data
    setCashFlowEventsData((currentData) => {
      const data = [...currentData];
      if (cashFlowEvents > data.length) {
        // Add new events
        for (let i = data.length; i < cashFlowEvents; i++) {
          const previousEventDate =
            i > 0 ? data[i - 1].date : initialInvestmentDate;
          const newEventDate = new Date(previousEventDate);
          newEventDate.setDate(previousEventDate.getDate() + 1);
          data.push({
            id: i,
            date: newEventDate,
            value: Math.floor(Math.random() * 40) + 10,
          });
        }
      } else {
        // Remove excess events
        data.length = cashFlowEvents;
      }
      return data;
    });
  }, [cashFlowEvents, initialInvestmentDate]);

  // Event handlers for initial investment and date
  const handleInitialInvestmentChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInitialInvestment(Number(e.target.value));
  };

  const handleInitialInvestmentDateChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setInitialInvestmentDate(new Date(e.target.value));
  };

  const resetDefaults = () => {
    setInitialInvestment(0);
    setInitialInvestmentDate(new Date());
    setCashFlowEvents(2);
    setCashFlowEventsData([]);
  };

  return (
    <div className="relative min-h-dvh">
      <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0 space-y-6 md:space-y-16">
          <div className="border-4 border-dashed border-gray-200 rounded-lg">
            <div className="flex flex-col">
              <div className="p-4 md:px-8 md:pt-8">
                <h3 className="text-lg font-semibold">XIRR Calculator</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Use this online calculator to easily calculate the annualized
                  XIRR (Extended Internal Rate of Return) of any investment
                  given the size of the investment, the cash flow events&apos;
                  timings and values.
                </p>
                <div className="mt-4">
                  <div className="flex flex-col space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col space-y-1">
                        <label className="text-sm font-semibold text-neutral-600 flex items-center justify-between">
                          Initial Investment
                        </label>
                        <Input
                          name="initial-investment"
                          className="w-full"
                          type="number"
                          placeholder="Enter initial investment"
                          value={initialInvestment.toString()}
                          onChange={handleInitialInvestmentChange}
                          pattern="[0-9]*"
                          inputMode="numeric"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-sm font-semibold text-neutral-600 flex items-center justify-between">
                          On Date
                        </label>
                        <div className="flex space-x-2--">
                          <Input
                            name="interest-rate"
                            className="flex-1 w-full block"
                            style={{ width: "10px" }}
                            type="date"
                            value={
                              initialInvestmentDate.toISOString().split("T")[0]
                            }
                            onChange={handleInitialInvestmentDateChange}
                            placeholder="Enter interest rate"
                            pattern="[0-9]*"
                            inputMode="numeric"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-sm font-semibold text-neutral-600 flex items-center gap-1">
                          Number of cash flow events
                          <span
                            className="text-neutral-600 text-xs cursor-help"
                            title="How many cash flow events are you analyzing the cash flow for?"
                          >
                            <Info className="size-3.5" />
                          </span>
                        </label>
                        <div className="flex space-x-2--">
                          <Input
                            name="cash-flow-events"
                            className="flex-1 w-full"
                            type="number"
                            value={cashFlowEvents}
                            onChange={(e) => {
                              if (+e.target.value > 1 && +e.target.value < 26) {
                                setCashFlowEvents(+e.target.value);
                              }
                            }}
                            placeholder="Enter loan term"
                            pattern="[0-9]*"
                            inputMode="numeric"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="" id="dynamic_cashflows">
                      <p className="text-rose-500 font-semibold text-center py-2 border-y-2 mb-4">
                        Cash flows
                      </p>
                      <div className="flex flex-col space-y-6">
                        {cashFlowEventsData.map((data, index) => (
                          <div
                            key={index}
                            className="flex items-center space-y-1"
                          >
                            <label className="text-sm font-semibold text-neutral-600 flex items-center justify-between flex-1">
                              # Cash Flow Event {index + 1}
                            </label>
                            <div className="flex space-x-2 shrink-0">
                              <Input
                                name={`cash-flow-event-${index + 1}-date`}
                                className="flex-1 w-full block"
                                type="date"
                                value={data.date.toISOString().split("T")[0]}
                                onChange={(e) => {
                                  const newData = [...cashFlowEventsData];
                                  newData[index].date = new Date(
                                    e.target.value
                                  );
                                  setCashFlowEventsData(newData);
                                }}
                                placeholder="Enter date"
                                pattern="[0-9]*"
                                inputMode="numeric"
                              />
                              <Input
                                name={`cash-flow-event-${index + 1}-value`}
                                className="flex-1 w-full block"
                                type="number"
                                value={data.value}
                                onChange={(e) => {
                                  const newData = [...cashFlowEventsData];
                                  newData[index].value = +e.target.value;
                                  setCashFlowEventsData(newData);
                                }}
                                placeholder="Enter value"
                                pattern="[0-9]*"
                                inputMode="numeric"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => {
                        const cashFlows: CashFlow[] = cashFlowEventsData.map(
                          (data) => ({
                            amount: data.value,
                            date: data.date,
                          })
                        );

                        // get the initial investment date and amount in negative for Derivative
                        cashFlows.unshift({
                          amount: -initialInvestment,
                          date: initialInvestmentDate,
                        });

                        console.table(cashFlows);

                        try {
                          const xirr = calculateXIRR(cashFlows);
                          console.log(`XIRR: ${xirr}`);
                        } catch (error) {
                          console.error(error);
                        }
                      }}
                    >
                      Calculate
                    </Button>
                    <Button
                      className="w-full"
                      variant={"outline"}
                      onClick={resetDefaults}
                    >
                      Reset to default
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-4 md:px-8 flex flex-col space-y-4">
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-neutral-500">
                      Your monthly EMI is
                    </h3>
                    <p className="font-bold text-neutral-900 text-3xl">00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <Article />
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
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default XIRRCalculator;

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
