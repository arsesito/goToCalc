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

const WaistToHipRatioCalculator = () => {
  const [waist, setWaist] = useState<number | "">("");
  const [hip, setHip] = useState<number | "">("");
  const [unit, setUnit] = useState<string>("cm");
  const [ratio, setRatio] = useState<number | null>(null);

  const units = [
    "millimeters (mm)",
    "centimeters (cm)",
    "meters (m)",
    "kilometers (km)",
    "inches (in)",
    "feet (ft)",
    "yards (yd)",
    "miles (mi)",
    "nautical miles (nmi)",
    "feet / inches (ft / in)",
    "meters / centimeters (m / cm)",
  ];

  const convertToCm = (value: number, fromUnit: string): number => {
    switch (fromUnit) {
      case "mm":
        return value / 10;
      case "cm":
        return value;
      case "m":
        return value * 100;
      case "km":
        return value * 100000;
      case "in":
        return value * 2.54;
      case "ft":
        return value * 30.48;
      case "yd":
        return value * 91.44;
      case "mi":
        return value * 160934.4;
      case "nmi":
        return value * 185200;
      case "ft / in": {
        const [ft, inch] = value
          .toString()
          .split("/")
          .map((v) => parseFloat(v));
        return ft * 30.48 + inch * 2.54;
      }
      case "m / cm": {
        const [m, cm] = value
          .toString()
          .split("/")
          .map((v) => parseFloat(v));
        return m * 100 + cm;
      }
      default:
        return 0;
    }
  };

  const calculateRatio = () => {
    if (waist === "" || hip === "") {
      alert("Please enter valid waist and hip measurements.");
      return;
    }

    const waistCm = convertToCm(parseFloat(waist.toString()), unit);
    const hipCm = convertToCm(parseFloat(hip.toString()), unit);

    if (waistCm <= 0 || hipCm <= 0) {
      alert("Please enter valid waist and hip measurements.");
      return;
    }

    const ratioValue = waistCm / hipCm;
    setRatio(ratioValue);
  };

  return (
    <div className="relative min-h-dvh">
      <div className="max-w-5xl mx-auto py-6 sm:px-6 lg:px-8 px-4">
        <div className="px-4-- py-6 sm:px-0 space-y-6 md:space-y-16">
          <div className="border-4 border-dashed border-gray-200 rounded-lg">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8">
                <h3 className="text-lg font-semibold">
                  Waist to Hip Ratio Calculator
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Use this calculator to find out your waist to hip ratio.
                </p>
                <div className="mt-4">
                  <div className="flex flex-col space-y-4">
                    <div className="flex flex-col space-y-1">
                      <label className="text-sm font-medium flex items-center justify-between">
                        <span>Waist</span>
                        <span className="text-xs text-gray-500">
                          (in {unit})
                        </span>
                      </label>
                      <Input
                        className="w-full"
                        type="number"
                        id="waist"
                        value={waist}
                        onChange={(e) => setWaist(parseFloat(e.target.value))}
                        min={0}
                        required
                        pattern="[0-9]*"
                        inputMode="numeric"
                      />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-sm font-medium flex items-center justify-between">
                        <span>Hip </span>
                        <span className="text-xs text-gray-500">
                          (in {unit})
                        </span>
                      </label>
                      <Input
                        className="w-full"
                        type="number"
                        id="hip"
                        value={hip}
                        onChange={(e) => setHip(parseFloat(e.target.value))}
                        min={0}
                        required
                        pattern="[0-9]*"
                        inputMode="numeric"
                      />
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button className="w-full" onClick={calculateRatio}>
                      Calculate
                    </Button>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 bg-[#f7fafc]-- p-8 flex flex-col space-y-4">
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-neutral-500">
                      Your Waist to Hip Ratio is
                    </h3>
                    <p className="font-bold text-neutral-900 text-3xl">
                      {ratio?.toFixed(2) ?? "0:0"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

export default WaistToHipRatioCalculator;

const Article = () => {
  // const [isLoading, setIsLoading] = useState(false);
  // const [isLoaded, setIsLoaded] = useState(false);

  // const onApply = async () => {
  //   setIsLoading(true);
  //   // 20 seconds delay to simulate the form submission
  //   await new Promise((resolve) => setTimeout(resolve, 20000));
  //   setIsLoading(false);
  //   window.open(
  //     "https://docs.google.com/forms/d/e/1FAIpQLSdJnWzc7g0x1MSI5YqvPPZmRrLnNUlEKsNidppYCWKFQ3DFsw/viewform"
  //   );
  //   setIsLoaded(true);
  // };
  return (
    <div className="prose prose-headings:font-cal max-w-none break-words">
      <h1>Waist to Hip Ratio Calculator</h1>
      <p>
        Numerous metrics and calculators have been developed to offer insights
        into one&apos;s health status and risks. Among these, the Waist to Hip
        Ratio (WHR) calculator stands out as a simple yet effective tool for
        assessing the distribution of body fat and its potential health
        implications. This article delves into the significance of the WHR, how
        it&apos;s calculated, and its health implications, linking to relevant
        scientific research and guidelines for a comprehensive understanding.
      </p>
      <h2>What is Waist to Hip Ratio?</h2>
      <p>
        The Waist to Hip Ratio (WHR) is a measurement that compares the
        circumference of your waist to that of your hips. It is a quick measure
        of fat distribution and an indicator of obesity-related health risks.
        The WHR helps in assessing the risk of developing conditions like type 2
        diabetes, heart disease, and other metabolic syndromes.
      </p>
      <h2>How to Calculate WHR</h2>
      <p>
        Calculating your WHR is straightforward. You&apos;ll need a tape measure
        to take two key measurements:
      </p>
      <ol>
        <li>
          <strong>Waist Circumference</strong>: Measure around the smallest part
          of your waist, just above your belly button.
        </li>
        <li>
          <strong>Hip Circumference</strong>: Measure around the widest part of
          your hips, where the buttocks are most protruding.
        </li>
      </ol>
      <p>
        Once you have these measurements, divide your waist measurement by your
        hip measurement to get your WHR.
      </p>
      <h3>WHR Formula</h3>
      <pre>
        <span className="inline-flex gap-1">
          <span>WHR =</span>
          <span>
            <span>Waist Circumference</span>
            <span> / </span>
            <span>Hip Circumference</span>
          </span>
        </span>
      </pre>
      <p>
        For example, if your waist is 30 inches and your hips are 40 inches,
        your WHR would be 0.75.
      </p>
      <h2>Health Implications of WHR</h2>
      <p>
        Research indicates that individuals with higher amounts of abdominal fat
        are at an increased risk for heart disease, type 2 diabetes, and other
        conditions compared to those who carry fat more evenly distributed
        throughout the body. According to the World Health Organization (WHO), a
        healthy WHR is:
      </p>
      <ul>
        <li>
          <strong>0.9 or less for men</strong>
        </li>
        <li>
          <strong>0.85 or less for women</strong>
        </li>
      </ul>
      <p>
        Ratios higher than these thresholds are considered indicators of higher
        health risks related to obesity.
      </p>
      <h2>Importance of WHR</h2>
      <p>
        The significance of WHR lies in its ability to offer a more detailed
        picture of an individual&apos;s health risks than traditional body mass
        index (BMI) measurements. While BMI calculates the ratio of height to
        weight, it does not account for how fat is distributed throughout the
        body. WHR fills this gap by providing insight into fat distribution
        patterns.
      </p>
      <h2>Limitations of WHR</h2>
      <p>
        While the WHR is a valuable tool for assessing health risks related to
        body fat distribution, it has its limitations. It does not directly
        measure body fat percentage or distinguish between muscle and fat
        weight. Therefore, it should be used in conjunction with other measures
        and assessments for a comprehensive health evaluation.
      </p>
      <h2>Conclusion</h2>
      <p>
        The Waist to Hip Ratio Calculator offers a simple, yet powerful, way to
        understand more about our body&apos;s fat distribution and its potential
        health implications. By incorporating WHR measurements into regular
        health assessments, individuals can gain valuable insights into their
        health risks and take proactive steps towards maintaining a healthy
        lifestyle. However, it&apos;s important to remember that WHR is just one
        of many tools available for assessing health, and it&apos;s best used as
        part of a broader health assessment strategy.
      </p>
      <p>
        In pursuit of a holistic approach to health and fitness, individuals
        should consult healthcare professionals to interpret WHR results within
        the context of other health indicators and personal health goals.
        Together, these tools and professional guidance can pave the way for
        informed health decisions and a healthier life.
      </p>
    </div>
  );
};
