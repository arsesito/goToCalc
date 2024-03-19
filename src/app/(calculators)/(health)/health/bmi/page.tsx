import { Metadata } from "next";
import React from "react";
import { BlockMath } from "react-katex";
import BMIForm from "./form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqData } from "./faq";

export const metadata: Metadata = {
  title: "BMI Calculator - Calculate Your Body Mass Index",
  description:
    "Learn how to calculate BMI (Body Mass Index) and understand why tracking it is essential for monitoring your health. Use our BMI calculator to assess your body fat based on weight and height.",
};

const BMICalcPage = () => {
  return (
    <div className="min-h-screen bg-rose-50/50 phx-connected">
      <div className="bg-rose-50/50 mx-auto px-4 w-full max-w-screen-lg flex flex-col py-8 pb-28">
        <div className="text-center max-w-md mx-auto pb-8">
          <div className="py-8">
            <h1 className="text-3xl font-bold font-display tracking-tight text-primary-800 mb-2">
              Body Mass Index (BMI) Calculator
            </h1>
            <h2 className="text-slate-600 text-md font-sans">
              Calculate your BMI using your weight and height. BMI is a widely
              used metric to assess body fat based on an individual&apos;s
              weight and height.
            </h2>
          </div>
        </div>
        <BMIForm />
        {/* <div className="bg-white rounded-lg p-8 mt-8 ">
          <h3>
            You can also use the API to convert data,
            <a href="/docs" className="text-link">
              check out the documentation
            </a>
            to learn more.
          </h3>
          <code className="code block bg-slate-50/80 rounded p-4 mt-4 border">
            <pre>curl -X POST https://konbert.com/api/v1/convert \{"\n"}</pre>
          </code>
        </div> */}
        <article className="bg-white rounded-lg p-4 md:p-8 mt-8 prose max-w-none prose-p:font-sans ">
          <p>
            Body Mass Index (BMI) is a widely used metric to assess body fat
            based on an individual&apos;s weight and height. It provides a quick
            and simple way to categorize individuals into different weight
            ranges and is commonly used as a screening tool for potential health
            risks.
          </p>

          <h2>How BMI is Calculated</h2>

          <p>The BMI is calculated using the following formula:</p>

          <BlockMath
            math={`BMI = \\frac{\\text{Weight (kg)}}{(\\text{Height (m)})^2}`}
          />

          <p>
            To use the formula, measure your weight in kilograms and your height
            in meters. Square your height (multiply it by itself) and then
            divide your weight by the squared height. The result is your BMI.
          </p>

          <h2>Why Track BMI?</h2>

          <p>
            <strong>1. Health Assessment:</strong> BMI is a useful tool for
            assessing your overall health. It provides a general indication of
            whether you are underweight, normal weight, overweight, or obese.
          </p>

          <p>
            <strong>2. Health Risks:</strong> Individuals with a BMI outside the
            normal range may be at an increased risk of certain health issues.
            For example, obesity is associated with a higher risk of heart
            disease, diabetes, and other chronic conditions.
          </p>

          <p>
            <strong>3. Weight Management:</strong> Tracking BMI is crucial for
            those aiming to manage or change their weight. Whether trying to
            gain, lose, or maintain weight, monitoring BMI provides insights
            into progress and helps set realistic goals.
          </p>

          <h2>BMI Categories</h2>

          <p>
            The World Health Organization (WHO) defines BMI categories as
            follows:
          </p>

          <ul>
            <li>Underweight: BMI less than 18.5</li>
            <li>Normal weight: BMI 18.5 to 24.9</li>
            <li>Overweight: BMI 25 to 29.9</li>
            <li>
              Obesity:
              <ul>
                <li>Class I (Moderate): BMI 30 to 34.9</li>
                <li>Class II (Severe): BMI 35 to 39.9</li>
                <li>
                  Class III (Very severe or morbidly obese): BMI 40 or greater
                </li>
              </ul>
            </li>
          </ul>

          <p>
            It&apos;s important to note that while BMI is a valuable tool, it
            does have limitations. It does not directly measure body fat
            percentage and may not be accurate for certain populations, such as
            athletes with high muscle mass.
          </p>

          <p>
            In conclusion, understanding your BMI and tracking it regularly can
            contribute to maintaining a healthy lifestyle. If you have concerns
            about your weight or health, consult with a healthcare professional
            for personalized advice.
          </p>
        </article>
        <div className="bg-white rounded-lg p-4 md:p-8 mt-8">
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
  );
};

export default BMICalcPage;
