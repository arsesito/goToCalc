import React from "react";
import { faqData } from "./faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import FormSSY from "./form";
import Link from "next/link";
import { INTEREST_RATES } from "@/lib/schema/ssy.schema";
import { cn } from "@/lib/utils";
import { routes } from "@/config/routes";

// INTEREST RATE -> https://www.nsiindia.gov.in/(S(iug5fj55z52dsr2l3wgx0w55))/InternalPage.aspx?Id_Pk=179

const SSYCalculator = () => {
  return (
    <div className="relative min-h-dvh">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 px-4">
        <h3 className="font-semibold whitespace-nowrap tracking-tight text-2xl">
          Sukanya Samriddhi Yojana Calculator
        </h3>
        <p className="text- text-gray-600 mt-1">
          Secure your daughter&apos;s future with the Sukanya Samriddhi Yojana
          (SSY) - a government-backed savings scheme in India. Avail attractive
          interest rates and tax benefits while ensuring long-term financial
          stability for your girl child. Learn more about SSY eligibility,
          benefits, and how to open an account today.
        </p>
        <div className="px-4-- py-6 sm:px-0 space-y-6 md:space-y-16">
          <FormSSY />
          <Article />
          <div className="bg-white rounded-lg mt-8">
            {faqData.map(({ acceptedAnswer, name }, index) => (
              <Accordion type="single" collapsible key={index}>
                <AccordionItem value="item-1">
                  <AccordionTrigger className="lg:text-xl text-left">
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

export default SSYCalculator;

const Article = () => {
  return (
    <div className="prose prose-headings:font-cal max-w-none">
      <p>
        Hello, dear parents and guardians! Today, we&apos;re going on a magical
        journey to discover a treasure chest called Sukanya Samriddhi Yojana
        (SSY). It&apos;s like a secret garden where you plant seeds (money) and
        watch them grow into big, beautiful trees (savings) for your
        daughter&apos;s future. Let&apos;s dig in!
      </p>
      <h2>What is Sukanya Samriddhi Yojana?</h2>
      <p>
        Imagine if you had a piggy bank that grew bigger and bigger over time.
        The government has created a special kind of piggy bank called Sukanya
        Samriddhi Yojana just for your daughters. It helps you save money for
        their education and marriage, and the best part? This piggy bank gives
        you extra money as a gift (interest) every year!
      </p>
      <ul>
        <li>
          <strong>For Whom?</strong> Girls under 10 years old.
        </li>
        <li>
          <strong>How Much Can You Save?</strong> From ₹250 up to ₹1.5 lakh
          every year.
        </li>
        <li>
          <strong>When Does It Mature?</strong> After 21 years or when your
          daughter gets married after turning 18.
        </li>
      </ul>
      <h2>How to Open an SSY Account?</h2>
      <p>
        <strong>Opening an SSY account</strong> is as easy as getting a new
        notebook for school. You just need a few things:
      </p>
      <ul>
        <li>Your daughter&apos;s birth certificate.</li>
        <li>Your ID and address proof.</li>
        <li>A little bit of money to start (as little as ₹250).</li>
      </ul>
      <p>
        You can open this account at nearby banks or post offices, You&apos;ll
        need to fill out{" "}
        <Link
          title="sukanya samriddhi account scheme new accout opening form"
          href="https://www.nsiindia.gov.in/writereaddata/FileUploads/FORM1.pdf"
          target="_blank"
        >
          FORM-1
        </Link>
        , the application to open an SSY account. Just like choosing a new book,
        you can pick where to start your savings journey!
      </p>
      <h2>Interest Rates: The Growing Magic!</h2>
      <p>
        Imagine planting a seed and watching it grow a little bit every day.
        That&apos;s how interest works in SSY. The government decides how much
        extra money (interest rate) your savings will earn each year. It&apos;s
        like the sun and water for your savings plant!
      </p>
      <p>Here&apos;s a table showing how the interest rates have changed:</p>

      <Table>
        <TableCaption>
          Interest Rates for SSY (
          {INTEREST_RATES[0].period.start.toLocaleString("en-US", {
            month: "short",
            year: "numeric",
          })}{" "}
          -{" "}
          {INTEREST_RATES[INTEREST_RATES.length - 1].period.end.toLocaleString(
            "en-US",
            {
              month: "short",
              year: "numeric",
            }
          )}
          )
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="bg-violet-300 text-violet-800">
              Time Period
            </TableHead>
            <TableHead className="bg-orange-300 text-orbg-orange-800">
              Interest Rate
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INTEREST_RATES.map(({ period, rate }, index) => (
            <TableRow
              key={period.start.toISOString()}
              className={cn(
                index === INTEREST_RATES.length - 1
                  ? "bg-green-300 text-green-800 font-semibold"
                  : ""
              )}
            >
              <TableCell>
                {period.start.toLocaleString("en-US", {
                  month: "short",
                  year: "numeric",
                })}{" "}
                -{" "}
                {period.end.toLocaleString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </TableCell>
              <TableCell
                className={cn(
                  index === INTEREST_RATES.length - 1
                    ? "bg-green-500 text-green-900 font-semibold"
                    : ""
                )}
              >
                {rate}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p>
        You need to water your plant regularly, right? Similarly, you need to
        put money into your SSY account every year. But don&apos;t worry! If you
        forget, there&apos;s a small penalty, and you can continue saving.
      </p>
      <h2>For Education and Marriage</h2>
      <p>
        When your daughter grows up and needs money for college or her wedding,
        you can withdraw some money from the SSY account. You can take out half
        of the savings for her education once she turns 18.
      </p>
      <h2>SSY Returns Calculation</h2>
      <p>
        Want to know how much your savings can grow? Here&apos;s a simple way to
        check:
      </p>
      <ol>
        <li>
          <strong>
            Use Our{" "}
            <Link
              title="sukanya samriddhi yojana online calculator"
              href={routes.tools.finance.investment.ssy}
            >
              SSY Calculator
            </Link>
            :
          </strong>{" "}
          Just tell us how much you plan to save every year, and our calculator
          will show you how much money you&apos;ll have in the end.
        </li>
      </ol>
      <p>
        Let&apos;s say you save ₹1,000 every month in your SSY account. At the
        end of the year, you have saved ₹12,000. With the magic of interest,
        this amount grows every year, and by the time the account matures,
        you&apos;ll be surprised at how much it has grown!
      </p>
      <p>
        <strong>Conclusion</strong>
      </p>
      <p>
        By saving in the Sukanya Samriddhi Yojana, you&apos;re building a castle
        of dreams for your daughter. Whether she wants to become a scientist, an
        artist, or an astronaut, your savings today will help her reach the
        stars tomorrow.
      </p>
    </div>
  );
};
