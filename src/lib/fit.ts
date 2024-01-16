import { z, ZodError } from "zod";

interface ConsumptionData {
  beer?: number;
  wine?: number;
  liquor?: number;
  other?: [number, number]; // [amount, strength%]
}

interface MacroResults {
  carb: number;
  protein: number;
  fat: number;
  sugar: number;
}

interface DietPlan {
  balanced: MacroResults;
  lowCarb: MacroResults;
  highCarb: MacroResults;
  highProtein: MacroResults;
  lowFat: MacroResults;
  lowSugar: MacroResults;
}

type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "extreme";

type WeightGoal =
  | "balance"
  | "mildWeightLoss"
  | "mildWeightGain"
  | "heavyWeightLoss"
  | "heavyWeightGain";

interface CalorieResults {
  balance: number;
  mildWeightLoss: number;
  mildWeightGain: number;
  heavyWeightLoss: number;
  heavyWeightGain: number;
}

// MET Values for Different Activities
const MET_VALUES = {
  walking: 3.0,
  running: 7.0,
  cycling: 8.0,
  swimming: 7.0,
  strengthTraining: 3.5,
  yoga: 2.0,
  // Add more activities and their MET values as needed
} as const;

interface METCalculatorInput {
  activityType: keyof typeof MET_VALUES;
  durationInMinutes: number;
}

interface FitnessCalculatorProps {
  BMR(
    gender: "male" | "female",
    age: number,
    height: number,
    weight: number
  ): number;

  BMI(height: number, weight: number): number;

  BFP(
    gender: "male" | "female",
    height: number,
    weight: number,
    neck: number,
    waist: number,
    hip?: number
  ): number;

  idealBodyWeight(gender: "male" | "female", height: number): number;

  calorieNeeds(
    gender: "male" | "female",
    age: number,
    height: number,
    weight: number,
    activity: ActivityLevel
  ): CalorieResults;

  TDEE(
    gender: "male" | "female",
    age: number,
    height: number,
    weight: number,
    activity: ActivityLevel
  ): number;

  macros(
    gender: "male" | "female",
    age: number,
    height: number,
    weight: number,
    activity: ActivityLevel,
    goal: WeightGoal
  ): DietPlan;

  BAC(
    gender: "male" | "female",
    weight: number,
    timeSinceLastDrink: number,
    consumptionData: ConsumptionData
  ): number;

  MET({ activityType, durationInMinutes }: METCalculatorInput): number | string;
}

const roundToTwoDecimals = (num: number): number => {
  return Math.round(num * 100) / 100;
};

// Define Zod schemas for input validation
const ConsumptionDataSchema = z.object({
  beer: z.number().optional(),
  wine: z.number().optional(),
  liquor: z.number().optional(),
  other: z.tuple([z.number(), z.number()]).optional(),
});

const WeightGoalSchema = z.enum([
  "balance",
  "mildWeightLoss",
  "mildWeightGain",
  "heavyWeightLoss",
  "heavyWeightGain",
]);

const ActivityLevelSchema = z.enum([
  "sedentary",
  "light",
  "moderate",
  "active",
  "extreme",
]);

// Add validation to your BAC function
const validateBACInputs = (
  gender: string,
  weight: number,
  timeSinceLastDrink: number,
  consumptionData: ConsumptionData
) => {
  ConsumptionDataSchema.parse(consumptionData); // Validate consumptionData
  if (!["male", "female"].includes(gender)) {
    throw new Error("Invalid gender");
  }
  if (typeof weight !== "number" || weight <= 0) {
    throw new Error("Invalid weight");
  }
  if (typeof timeSinceLastDrink !== "number" || timeSinceLastDrink < 0) {
    throw new Error("Invalid timeSinceLastDrink");
  }
};

const FitnessCalculators: FitnessCalculatorProps = {
  // BASAL METABOLIC RATE (BMR)
  BMR(gender, age, height, weight) {
    if (gender === "male") {
      return roundToTwoDecimals(
        88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
      );
    } else {
      return roundToTwoDecimals(
        447.593 + 9.247 * weight + 3.098 * height - 4.33 * age
      );
    }
  },

  // BODY MASS INDEX (BMI)
  BMI(height, weight) {
    return roundToTwoDecimals(weight / Math.pow(height / 100, 2));
  },

  // BODY FAT PERCENTAGE (BFP)
  BFP(gender, height, weight, neck, waist, hip = 0) {
    if (gender === "male") {
      return roundToTwoDecimals(
        495 /
          (1.0324 -
            0.19077 * Math.log10(waist - neck) +
            0.15456 * Math.log10(height)) -
          450
      );
    } else {
      return roundToTwoDecimals(
        495 /
          (1.29579 -
            0.35004 * Math.log10(waist + hip - neck) +
            0.221 * Math.log10(height)) -
          450
      );
    }
  },

  // IDEAL BODY WEIGHT (IBW)
  idealBodyWeight(gender, height) {
    if (gender === "male") {
      return roundToTwoDecimals(50 + 0.91 * (height - 152.4));
    } else {
      return roundToTwoDecimals(45.5 + 0.91 * (height - 152.4));
    }
  },

  // CALORIE NEEDS
  calorieNeeds(gender, age, height, weight, activity) {
    const bmr = this.BMR(gender, age, height, weight);

    let multiplier: number;

    switch (activity) {
      case "sedentary":
        multiplier = 1.2;
        break;
      case "light":
        multiplier = 1.365;
        break;
      case "moderate":
        multiplier = 1.55;
        break;
      case "active":
        multiplier = 1.725;
        break;
      case "extreme":
        multiplier = 1.917;
        break;
    }

    // this is the TDEE
    const balance = roundToTwoDecimals(bmr * multiplier);

    return {
      balance,
      mildWeightLoss: roundToTwoDecimals((bmr - bmr * 0.1) * multiplier),
      mildWeightGain: roundToTwoDecimals((bmr + bmr * 0.1) * multiplier),
      heavyWeightLoss: roundToTwoDecimals((bmr - bmr * 0.2) * multiplier),
      heavyWeightGain: roundToTwoDecimals((bmr + bmr * 0.2) * multiplier),
    };
  },

  // TOTAL DAILY ENERGY EXPENDITURE (TDEE)
  TDEE(gender, age, height, weight, activity) {
    return this.calorieNeeds(gender, age, height, weight, activity).balance;
  },

  // MACRONUTRIENTS
  macros(gender, age, height, weight, activity, goal) {
    // Calculate calories for goal
    const calories = this.calorieNeeds(gender, age, height, weight, activity)[
      goal
    ];

    // Balanced macros
    const balanced: MacroResults = {
      carb: roundToTwoDecimals((calories * 0.4) / 4),
      protein: roundToTwoDecimals((calories * 0.3) / 4),
      fat: roundToTwoDecimals((calories * 0.3) / 9),
      sugar: roundToTwoDecimals((calories * 0.1) / 4),
    };

    // Low carb macros
    const lowCarb: MacroResults = {
      carb: roundToTwoDecimals((calories * 0.3) / 4),
      protein: roundToTwoDecimals((calories * 0.4) / 4),
      fat: balanced.fat, // Keep fat the same
      sugar: balanced.sugar, // Keep sugar the same
    };

    // High carb macros
    const highCarb: MacroResults = {
      carb: roundToTwoDecimals((calories * 0.5) / 4),
      protein: balanced.protein, // Keep protein the same
      fat: roundToTwoDecimals((calories * 0.2) / 9),
      sugar: balanced.sugar, // Keep sugar the same
    };

    // High protein macros
    const highProtein: MacroResults = {
      carb: roundToTwoDecimals((calories * 0.35) / 4),
      protein: roundToTwoDecimals((calories * 0.45) / 4),
      fat: roundToTwoDecimals((calories * 0.2) / 9),
      sugar: balanced.sugar, // Keep sugar the same
    };

    // Low fat macros
    const lowFat: MacroResults = {
      carb: roundToTwoDecimals((calories * 0.45) / 4),
      protein: balanced.protein, // Keep protein the same
      fat: roundToTwoDecimals((calories * 0.15) / 9),
      sugar: balanced.sugar, // Keep sugar the same
    };

    // Low sugar macros
    const lowSugar: MacroResults = {
      carb: balanced.carb, // Keep carbs the same
      protein: balanced.protein, // Keep protein the same
      fat: roundToTwoDecimals((calories * 0.2) / 9),
      sugar: roundToTwoDecimals((calories * 0.05) / 4),
    };

    return {
      balanced,
      lowCarb,
      highCarb,
      highProtein,
      lowFat,
      lowSugar,
    };
  },

  // BLOOD ALCOHOL CONTENT (BAC)
  BAC(gender, weight, timeSinceLastDrink, consumptionData) {
    try {
      validateBACInputs(gender, weight, timeSinceLastDrink, consumptionData);
      let alcoholConsumed = 0;

      if (consumptionData.beer) {
        alcoholConsumed += consumptionData.beer * 0.05;
      }

      if (consumptionData.wine) {
        alcoholConsumed += consumptionData.wine * 0.12;
      }

      if (consumptionData.liquor) {
        alcoholConsumed += consumptionData.liquor * 0.4;
      }

      if (consumptionData.other) {
        alcoholConsumed +=
          consumptionData.other[0] * (consumptionData.other[1] / 100);
      }

      let factor = 0.68;
      if (gender === "female") {
        factor = 0.55;
      }

      return roundToTwoDecimals(
        (alcoholConsumed / (weight * factor)) * 100 - timeSinceLastDrink * 0.015
      );
    } catch (error: any) {
      if (error instanceof ZodError) {
        // Handle Zod validation error
        console.error("Validation error:", error.errors);
      } else {
        // Handle other errors
        console.error("Error:", error.message);
      }
      return NaN; // or some default value indicating an error
    }
  },

  // Metabolic Equivalent of Task (MET) Calculator
  MET({ activityType, durationInMinutes }) {
    try {
      if (
        !activityType ||
        !durationInMinutes ||
        typeof durationInMinutes !== "number"
      ) {
        throw "Invalid input. Please provide activity type and valid duration.";
      }

      const selectedMET = MET_VALUES[activityType];
      if (!selectedMET) {
        throw "Invalid activity type. MET value not found for the specified activity.";
      }

      return selectedMET * (durationInMinutes / 60);
    } catch (error) {
      return error as string;
    }
  },
};

export default FitnessCalculators;
