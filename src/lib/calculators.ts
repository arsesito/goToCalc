import * as z from "zod";
import { routes } from "@/config/routes";
import placeholderImage from "@/public/icons/tool-placeholder.svg";
import savingsImage from "@/public/icons/saving-placeholder.svg";

const healthCalculators: CategoryProps[] = [
  {
    category: "Health Calculators",
    route: routes.archives.health,
    icon: placeholderImage,
    calculators: [
      { label: "BMI Calculator", route: routes.tools.health.bmi },
      { label: "BMR Calculator", route: routes.tools.health.bmr },
      { label: "Calorie Calculator", route: routes.tools.health.calorie },
      {
        label: "Waist-to-Hip Ratio Calculator",
        route: routes.tools.health.waistToHipRatio,
      },
      {
        label: "Cholesterol Ratio Calculator",
        route: routes.tools.health.cholesterolRatio,
      },
      { label: "BAC Calculator", route: routes.tools.health.bac },
      {
        label: "Sleep Duration Calculator",
        route: routes.tools.health.sleepDuration,
      },
    ],
  },
];

const fitnessCalculators = [
  {
    category: "Fitness Calculators",
    route: routes.archives.fitness,
    icon: placeholderImage,
    calculators: [
      {
        label: "Heart Rate Zone Calculator",
        route: routes.tools.fitness.heartRateZone,
      },
      {
        label: "One-Rep Max Calculator",
        route: routes.tools.fitness.oneRepMax,
      },
      {
        label: "Running Pace Calculator",
        route: routes.tools.fitness.runningPace,
      },
      { label: "VO2 Max Calculator", route: routes.tools.fitness.vo2Max },
      {
        label: "Calorie Burn Calculator",
        route: routes.tools.fitness.calorieBurn,
      },
      {
        label: "Step Counter Goal",
        route: routes.tools.fitness.stepCounterGoal,
      },
    ],
  },
];

const pregnancyCalculators = [
  {
    category: "Pregnancy Calculators",
    route: routes.archives.pregnancy,
    icon: placeholderImage,
    calculators: [
      { label: "Due Date Calculator", route: routes.tools.pregnancy.dueDate },
      {
        label: "Weight Gain Calculator",
        route: routes.tools.pregnancy.weightGain,
      },
      {
        label: "Gestational Age Calculator",
        route: routes.tools.pregnancy.gestationalAge,
      },
      {
        label: "Conception Date Calculator",
        route: routes.tools.pregnancy.conceptionDate,
      },
    ],
  },
];

const financeCalculators = [
  {
    category: "Loan Calculators",
    route: routes.archives.finance,
    icon: savingsImage,
    calculators: [
      {
        label: "Home Loan Calculator",
        route: routes.tools.finance.loan.homeLoan,
      },
      {
        label: "Car Loan Calculator",
        route: routes.tools.finance.loan.carLoan,
      },
      {
        label: "Personal Loan Calculator",
        route: routes.tools.finance.loan.personalLoan,
      },
      {
        label: "Education Loan Calculator",
        route: routes.tools.finance.loan.educationLoan,
      },
      {
        label: "Gold Loan Calculator",
        route: routes.tools.finance.loan.goldLoan,
      },
    ],
  },
  {
    category: "Investment Calculators",
    route: routes.archives.finance,
    icon: savingsImage,
    calculators: [
      { label: "SIP Calculator", route: routes.tools.finance.investment.sip },
      {
        label: "Recurring Deposit Calculator",
        route: routes.tools.finance.investment.recurringDeposit,
      },
      {
        label: "Fixed Deposit Calculator",
        route: routes.tools.finance.investment.fixedDeposit,
      },
      { label: "PPF Calculator", route: routes.tools.finance.investment.ppf },
      { label: "NSC Calculator", route: routes.tools.finance.investment.nsc },
      { label: "KVP Calculator", route: routes.tools.finance.investment.kvp },
      { label: "SSY Calculator", route: routes.tools.finance.investment.ssy },
      { label: "SCSS Calculator", route: routes.tools.finance.investment.scss },
      { label: "EPF Calculator", route: routes.tools.finance.investment.epf },
      { label: "NPS Calculator", route: routes.tools.finance.investment.nps },
    ],
  },
  {
    category: "Retirement and Gratuity Calculators",
    route: routes.archives.finance,
    icon: savingsImage,
    calculators: [
      {
        label: "Gratuity Calculator",
        route: routes.tools.finance.retirement.gratuity,
      },
      {
        label: "Gratuity Withdrawal Calculator",
        route: routes.tools.finance.retirement.gratuityWithdrawal,
      },
      {
        label: "EPF Withdrawal Calculator",
        route: routes.tools.finance.retirement.epfWithdrawal,
      },
      {
        label: "NPS Withdrawal Calculator",
        route: routes.tools.finance.retirement.npsWithdrawal,
      },
    ],
  },
  {
    category: "Tax and Financial Planning Calculators",
    route: routes.archives.finance,
    icon: savingsImage,
    calculators: [
      {
        label: "GST Calculator",
        route: routes.tools.finance.taxAndSavings.gst,
      },
      {
        label: "VAT Calculator",
        route: routes.tools.finance.taxAndSavings.vat,
      },
      {
        label: "TDS Calculator",
        route: routes.tools.finance.taxAndSavings.tds,
      },
      {
        label: "CAGR Calculator",
        route: routes.tools.finance.taxAndSavings.cagr,
      },
      {
        label: "IRR Calculator",
        route: routes.tools.finance.taxAndSavings.irr,
      },
      {
        label: "XIRR Calculator",
        route: routes.tools.finance.taxAndSavings.xirr,
      },
      {
        label: "NPV Calculator",
        route: routes.tools.finance.taxAndSavings.npv,
      },
      {
        label: "PMT Calculator",
        route: routes.tools.finance.taxAndSavings.pmt,
      },
    ],
  },
];

const categorySchema = z.object({
  category: z.string(),
  route: z.string(),
  icon: z.string(),
  calculators: z.array(
    z.object({
      label: z.string(),
      route: z.string(),
    })
  ),
});

type CategoryProps = z.infer<typeof categorySchema>;

export {
  healthCalculators,
  fitnessCalculators,
  pregnancyCalculators,
  financeCalculators,
};
export type { CategoryProps };
