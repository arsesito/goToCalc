import { Metadata } from "next";
import React from "react";
import CalorieForm from "./form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqData } from "./faq";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Calorie Calculator - daily calorie needs",
  description:
    "Calculate your daily calorie needs using this fress calorie calculator tool.",
};

const BMRCalcPage = () => {
  return (
    <div className="min-h-screen bg-rose-50/50 phx-connected">
      <div className="bg-rose-50/50 mx-auto px-4 w-full max-w-screen-lg flex flex-col py-8 pb-28">
        <div className="text-center max-w-md mx-auto pb-8">
          <div className="py-8">
            <h1 className="text-3xl font-bold font-display tracking-tight text-primary-800 mb-2">
              Calorie Calculator
            </h1>
            <h2 className="text-slate-600 text-md font-sans">
              The <em>Calorie Calculator</em> can be used to estimate the number
              of calories a person needs to consume each day. This calculator
              can also provide some simple guidelines for gaining or losing
              weight.
            </h2>
          </div>
        </div>
        <CalorieForm />

        <article className="bg-white rounded-lg p-4 md:p-8 mt-8 prose max-w-none prose-p:font-sans ">
          <p>
            Calories are units of energy derived from the foods we consume,
            influencing energy levels, body weight, and overall health. They
            come from macronutrients such as proteins, carbohydrates, and fats,
            each contributing a different number of calories per gram.
          </p>

          <p>
            Calorie awareness is essential for maintaining a healthy body weight
            and overall well-being. Whether you aim to lose, gain, or maintain
            weight, understanding daily caloric needs is crucial. Consuming more
            calories than your body expends leads to weight gain, while a
            calorie deficit results in weight loss.
          </p>

          <p>
            Several factors influence an individual&apos;s caloric requirements,
            including Basal Metabolic Rate (BMR), physical activity level, body
            composition, and health conditions. Calculating daily caloric needs
            involves considering these factors for accurate estimations.
          </p>

          <h2>Calculating Caloric Needs</h2>

          <p>
            Estimating daily caloric needs involves methods like the
            Harris-Benedict and Mifflin-St Jeor equations, which calculate{" "}
            <Link href={"/health/bmr"}>Basal Metabolic Rate</Link> (BMR) based
            on age, gender, weight, and height. Online tools like our{" "}
            <Link href={"/health/calorie"}>Calorie Checker</Link> simplify the
            process, providing personalized calorie recommendations.
          </p>

          <h2>Internal Calculator Tools</h2>

          <p>
            For accurate calorie calculation, consider using internal calculator
            tools rather than third-party sites. Internal calculators can be
            integrated into your website or applications, offering a seamless
            user experience. They provide personalized results without the need
            to navigate external platforms.
          </p>

          <p>Here are a few tips for effective calorie management:</p>

          <ul>
            <li>
              Be Mindful of Portion Sizes: Understanding portion sizes is
              crucial for accurate calorie counting. Use measuring tools or
              familiarize yourself with visual cues to estimate portions.
            </li>
            <li>
              Read Nutrition Labels: Nutrition labels on packaged foods provide
              valuable information about calorie content and nutrient
              composition.
            </li>
            <li>
              Stay Consistent with Tracking: Regularly tracking food intake
              helps create awareness and enables adjustments based on your
              goals.
            </li>
          </ul>

          <p>
            Understanding your caloric needs empowers you to make informed
            decisions about your diet and overall well-being. Whether
            you&apos;re aiming for weight loss, weight gain, or weight
            maintenance, the knowledge of calories and effective calculation
            methods serves as a valuable tool on your journey to a healthier
            you.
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

export default BMRCalcPage;
