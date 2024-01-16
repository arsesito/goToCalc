import { Metadata } from "next";
import React from "react";
import { BlockMath } from "react-katex";
import BMRForm from "./form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqData } from "./faq";

export const metadata: Metadata = {
  title: "Calculate Basal Metabolic Rate (BMR) Online Free",
  description:
    "Calculate your basal metabolic rate (BMR) using your weight and height. BMR is a widely used metric to assess body fat based on an individual's weight and height.",
};

const BMRCalcPage = () => {
  return (
    <div className="min-h-screen bg-rose-50/50 phx-connected">
      <div className="bg-rose-50/50 mx-auto px-4 w-full max-w-screen-lg flex flex-col py-8 pb-28">
        <div className="text-center max-w-md mx-auto pb-8">
          <div className="py-8">
            <h1 className="text-3xl font-bold font-display tracking-tight text-primary-800 mb-2">
              Online Basal Metabolic Rate (BMR) Checker
            </h1>
            <h2 className="text-slate-600 text-md font-sans">
              Calculate your basal metabolic rate (BMR) using your weight and
              height. Keep track of your BMR to maintain a healthy lifestyle.
            </h2>
          </div>
        </div>
        <BMRForm />

        <div className="bg-white rounded-lg p-4 md:p-8 mt-8 prose max-w-none prose-p:font-sans ">
          <p>
            Welcome to our BMR Calculator page! In this article, we&apos;ll delve
            into the concept of Basal Metabolic Rate (BMR) and how it plays a
            crucial role in understanding your body&apos;s energy needs.
          </p>

          <h2>What is BMR?</h2>

          <p>
            Basal Metabolic Rate (BMR) is the amount of energy expended while at
            rest in a neutrally temperate environment, in the post-absorptive
            state (meaning the digestive system is inactive, which requires
            about 12 hours of fasting).
          </p>

          <p>
            The Harris-Benedict equations are commonly used to estimate BMR. For
            men, the formula is:
          </p>

          <div className="formula">
            <BlockMath math="BMR = 88.362 + (13.397 \times \text{{weight in kg}}) + (4.799 \times \text{{height in cm}}) - (5.677 \times \text{{age in years}})"></BlockMath>
          </div>

          <p>And for women, the formula is:</p>

          <div className="formula">
            <BlockMath math="BMR = 447.593 + (9.247 \times \text{{weight in kg}}) + (3.098 \times \text{{height in cm}}) - (4.330 \times \text{{age in years}})"></BlockMath>
          </div>

          <h2>Using the BMR Calculator</h2>

          <p>
            To make it easy for you, we&apos;ve created a BMR calculator that takes
            your weight, height, age, and gender into account to estimate your
            BMR. This can be a valuable metric when planning your diet and
            fitness goals.
          </p>

          {/* Include your BMR calculator component here */}

          <h2>Conclusion</h2>

          <p>
            Understanding your Basal Metabolic Rate is crucial for tailoring
            your nutrition and exercise plans to achieve your fitness goals. By
            incorporating your BMR into your daily calorie needs, you can make
            more informed decisions about your diet and lifestyle.
          </p>

          <p>
            We hope this article has provided you with valuable insights into
            the concept of BMR. If you&apos;re ready to calculate your BMR and plan
            your fitness journey, head over to our BMR calculator!
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 md:p-8 mt-8">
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
  );
};

export default BMRCalcPage;
