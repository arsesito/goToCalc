"use client";
// BMIForm.tsx

import React, { useState } from "react";

type WeightUnit = "kg" | "lb";
type HeightUnit = "cm" | "in" | "m";
type Gender = "male" | "female";
type HealthCategory = "Underweight" | "Normal weight" | "Overweight" | "Obese";

interface BMIMetrics {
  weight: string;
  height: string;
  age: string;
  weightUnit: WeightUnit;
  heightUnit: HeightUnit;
  gender: Gender;
  bmiResult: string | null;
  healthCategory: HealthCategory | null;
}

const BMIForm: React.FC = () => {
  const [metrics, setMetrics] = useState<BMIMetrics>({
    weight: "",
    height: "",
    age: "",
    weightUnit: "kg",
    heightUnit: "cm",
    gender: "male",
    bmiResult: null,
    healthCategory: null,
  });

  const [weightForAgePercentile, setWeightForAgePercentile] = useState<string | null>(null);
  const [heightForAgePercentile, setHeightForAgePercentile] = useState<string | null>(null);
  const [healthyBMIRange, setHealthyBMIRange] = useState<string | null>(null);
  const [healthyWeightForHeight, setHealthyWeightForHeight] = useState<string | null>(null);
  const [ponderalIndex, setPonderalIndex] = useState<string | null>(null);

  const calculateBMI = () => {
    const weightInKg = convertToKg(metrics.weight, metrics.weightUnit);
    const heightValue = convertToM(metrics.height, metrics.heightUnit);

    if (!isNaN(weightInKg) && !isNaN(heightValue) && heightValue > 0) {
      const bmi = calculateGenderBasedBMI(
        weightInKg,
        heightValue,
        metrics.gender
      );

      const healthCategory = categorizeBMI(bmi);

      setMetrics({
        ...metrics,
        bmiResult: bmi.toFixed(2),
        healthCategory,
      });

      calculateMetrics(weightInKg, heightValue, parseInt(metrics.age), metrics.gender);
    }
  };

  const calculateMetrics = (
    weightInKg: number,
    heightValue: number,
    age: number,
    gender: Gender
  ) => {
    // These are simplified calculations for demonstration purposes
    // Real-world calculations would involve more complex models and data
    const weightForAgePercentileData = calculatePercentile(age, weightInKg, gender);
    const heightForAgePercentileData = calculatePercentile(age, heightValue, gender);
    const healthyBMIRangeData = calculateHealthyBMIRange(heightValue);
    const healthyWeightForHeightData = calculateHealthyWeightForHeight(heightValue);
    const ponderalIndexData = calculatePonderalIndex(weightInKg, heightValue);

    setWeightForAgePercentile(`${weightForAgePercentileData}%`);
    setHeightForAgePercentile(`${heightForAgePercentileData}%`);
    setHealthyBMIRange(healthyBMIRangeData);
    setHealthyWeightForHeight(healthyWeightForHeightData);
    setPonderalIndex(ponderalIndexData.toFixed(2));
  };

  const calculatePercentile = (age: number, value: number, gender: Gender): number => {
    // Simplified percentile calculation for demonstration
    // Replace with actual calculations based on medical standards
    const basePercentile = gender === "male" ? 50 : 75;
    const ageFactor = age / 10;
    const valuePercentile = basePercentile + ageFactor;

    return Math.min(100, valuePercentile);
  };

  const calculateHealthyBMIRange = (height: number): string => {
    // Simplified calculation for demonstration
    // Replace with actual calculations based on medical standards
    const lowerLimit = 17.1;
    const upperLimit = 24.2;

    return `${lowerLimit.toFixed(1)} - ${upperLimit.toFixed(1)} kg/m2`;
  };

  const calculateHealthyWeightForHeight = (height: number): string => {
    // Simplified calculation for demonstration
    // Replace with actual calculations based on medical standards
    const lowerLimit = height * 18.5;
    const upperLimit = height * 25;

    return `${lowerLimit.toFixed(1)} kg - ${upperLimit.toFixed(1)} kg`;
  };

  const calculatePonderalIndex = (weight: number, height: number): number => {
    // Simplified calculation for demonstration
    // Replace with actual calculations based on medical standards
    return weight / Math.pow(height, 3);
  };

  const convertToKg = (weightValue: string, unit: WeightUnit): number => {
    if (unit === "lb") {
      // 1 pound is approximately 0.453592 kilograms
      return parseFloat(weightValue) * 0.453592;
    }
    return parseFloat(weightValue);
  };

  const convertToM = (heightValue: string, unit: HeightUnit): number => {
    if (unit === "cm") {
      // 1 centimeter is 0.01 meters
      return parseFloat(heightValue) * 0.01;
    } else if (unit === "in") {
      // 1 inch is approximately 0.0254 meters
      return parseFloat(heightValue) * 0.0254;
    }
    return parseFloat(heightValue);
  };

  const calculateGenderBasedBMI = (
    weight: number,
    height: number,
    gender: Gender
  ): number => {
    const genderFactor = gender === "male" ? 1 : -1;
    return (weight / (height * height)) * genderFactor;
  };

  const categorizeBMI = (bmi: number): HealthCategory => {
    if (bmi < 18.5) {
      return "Underweight";
    } else if (bmi >= 18.5 && bmi < 25) {
      return "Normal weight";
    } else if (bmi >= 25 && bmi < 30) {
      return "Overweight";
    } else {
      return "Obese";
    }
  };

  const handleInputChange = (
    key: keyof BMIMetrics,
    value: string | WeightUnit | HeightUnit | Gender
  ) => {
    setMetrics({
      ...metrics,
      [key]: value,
    });
  };

  return (
    <div className="">
      <h1>BMI Calculator</h1>

      <form className="flex flex-col divide-y space-y-4 pt-10">
        <label>
          Weight:
          <input
            type="number"
            value={metrics.weight}
            onChange={(e) => handleInputChange("weight", e.target.value)}
          />
        </label>
        <select
          value={metrics.weightUnit}
          onChange={(e) => handleInputChange("weightUnit", e.target.value as WeightUnit)}
        >
          <option value="kg">kg</option>
          <option value="lb">lb</option>
        </select>

        <label>
          Height:
          <input
            type="number"
            value={metrics.height}
            onChange={(e) => handleInputChange("height", e.target.value)}
          />
        </label>
        <select
          value={metrics.heightUnit}
          onChange={(e) => handleInputChange("heightUnit", e.target.value as HeightUnit)}
        >
          <option value="cm">cm</option>
          <option value="in">in</option>
          <option value="m">m</option>
        </select>

        <label>
          Age:
          <input
            type="number"
            value={metrics.age}
            onChange={(e) => handleInputChange("age", e.target.value)}
          />
        </label>

        <label>
          Gender:
          <select
            value={metrics.gender}
            onChange={(e) => handleInputChange("gender", e.target.value as Gender)}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <button type="button" onClick={calculateBMI}>
          Calculate BMI
        </button>
      </form>

      {metrics.bmiResult !== null && metrics.healthCategory !== null && (
        <div>
          <h2>Your BMI Result:</h2>
          <p>Your BMI is: {metrics.bmiResult}</p>
          <p>Health Category: {metrics.healthCategory}</p>

          <h3>Additional Metrics:</h3>
          <p>Weight-for-age percentile: {weightForAgePercentile}</p>
          <p>Height-for-age percentile: {heightForAgePercentile}</p>
          <p>Healthy BMI range: {healthyBMIRange}</p>
          <p>Healthy weight for height: {healthyWeightForHeight}</p>
          <p>Ponderal Index: {ponderalIndex}</p>
        </div>
      )}
    </div>
  );
};

export default BMIForm;
