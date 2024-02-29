import * as z from "zod";

// Conversion factors
export const conversionFactors = {
  attoseconds: 1e18,
  femtoseconds: 1e15,
  picoseconds: 1e12,
  nanoseconds: 1e9,
  microseconds: 1e6,
  milliseconds: 1e3,
  seconds: 1,
  minutes: 1 / 60,
  hours: 1 / 3600,
  days: 1 / (3600 * 24),
  weeks: 1 / (3600 * 24 * 7),
  fortnights: 1 / (3600 * 24 * 14),
  months: 1 / (3600 * 24 * (365.25 / 12)),
  "years": 1 / (3600 * 24 * 365.25),
  decades: 1 / (3600 * 24 * 365.25 * 10),
  centuries: 1 / (3600 * 24 * 365.25 * 100),
  millenniums: 1 / (3600 * 24 * 365.25 * 1000),
  lustrums: 1 / (3600 * 24 * 365.25 * 5),
  novennials: 1 / (3600 * 24 * 365.25 * 9),
  octennials: 1 / (3600 * 24 * 365.25 * 8),
  quinquennials: 1 / (3600 * 24 * 365.25 * 5),
  quindecennials: 1 / (3600 * 24 * 365.25 * 15),
  septennials: 1 / (3600 * 24 * 365.25 * 7),
  "sidereal days": 1 / 86164.1,
  "sidereal hours": 1 / 3600,
  "sidereal years": 1 / (365.25636 * 24 * 3600),
  "synodic months": 1 / 2551443,
  "tropical years": 1 / (365.24219 * 24 * 3600),
  shakes: 1e-8,
  yoctoseconds: 1e-24,
  zeptoseconds: 1e-21,
} as const;

export type Unit = keyof typeof conversionFactors;

// Function to convert between units
export function unitTo(value: number, fromUnit: Unit, toUnit: Unit) {
  if (!(fromUnit in conversionFactors) || !(toUnit in conversionFactors)) {
    return "Invalid units";
  }
  return (value * conversionFactors[fromUnit]) / conversionFactors[toUnit];
}


export function getUnitConversionUsage(
  value: number,
  fromUnit: Unit,
  toUnit: Unit
): string {
  if (!(fromUnit in conversionFactors) || !(toUnit in conversionFactors)) {
    return "Invalid units";
  }

  const conversionFactor =
    conversionFactors[fromUnit] / conversionFactors[toUnit];

  // Generate a dynamic formula based on the units
  const formula = `To convert ${value} ${fromUnit} to ${toUnit}, multiply the number by ${conversionFactor}. For example, ${value} ${fromUnit} would be approximately ${
    value * conversionFactor
  } ${toUnit}.`;

  return formula;
}

// Example usage
// const conversionUsage = getUnitConversionUsage(10, "days", "years");
// console.log(conversionUsage);
