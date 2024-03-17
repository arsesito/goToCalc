import { routes } from "@/config/routes";

const healthCalculators = [
  {
    category: "Health Calculators",
    calculators: [
      { title: "BMI Calculator", link: routes.tools.health.bmi },
      { title: "BMR Calculator", link: routes.tools.health.bmr },
      { title: "Calorie Calculator", link: routes.tools.health.calorie },
      {
        title: "Waist-to-Hip Ratio Calculator",
        link: routes.tools.health.waistToHipRatio,
      },
      {
        title: "Cholesterol Ratio Calculator",
        link: routes.tools.health.cholesterolRatio,
      },
      { title: "BAC Calculator", link: routes.tools.health.bac },
      {
        title: "Sleep Duration Calculator",
        link: routes.tools.health.sleepDuration,
      },
    ],
  },
];

const fitnessCalculators = [
  {
    category: "Fitness Calculators",
    calculators: [
      {
        title: "Heart Rate Zone Calculator",
        link: routes.tools.fitness.heartRateZone,
      },
      { title: "One-Rep Max Calculator", link: routes.tools.fitness.oneRepMax },
      {
        title: "Running Pace Calculator",
        link: routes.tools.fitness.runningPace,
      },
      { title: "VO2 Max Calculator", link: routes.tools.fitness.vo2Max },
      {
        title: "Calorie Burn Calculator",
        link: routes.tools.fitness.calorieBurn,
      },
      {
        title: "Step Counter Goal",
        link: routes.tools.fitness.stepCounterGoal,
      },
    ],
  },
];

const pregnancyCalculators = [
  {
    category: "Pregnancy Calculators",
    calculators: [
      { title: "Due Date Calculator", link: routes.tools.pregnancy.dueDate },
      { title: "Weight Gain Calculator", link: routes.tools.pregnancy.weightGain },
      {
        title: "Gestational Age Calculator",
        link: routes.tools.pregnancy.gestationalAge,
      },
      {
        title: "Conception Date Calculator",
        link: routes.tools.pregnancy.conceptionDate,
      },
    ],
  },
];

const financeCalculators = [
  {
    category: "Loan Calculators",
    calculators: [
      {
        title: "Home Loan Calculator",
        link: routes.tools.finance.loan.homeLoan,
      },
      { title: "Car Loan Calculator", link: routes.tools.finance.loan.carLoan },
      {
        title: "Personal Loan Calculator",
        link: routes.tools.finance.loan.personalLoan,
      },
      {
        title: "Education Loan Calculator",
        link: routes.tools.finance.loan.educationLoan,
      },
      {
        title: "Gold Loan Calculator",
        link: routes.tools.finance.loan.goldLoan,
      },
    ],
  },
  {
    category: "Investment Calculators",
    calculators: [
      { title: "SIP Calculator", link: routes.tools.finance.investment.sip },
      {
        title: "Recurring Deposit Calculator",
        link: routes.tools.finance.investment.recurringDeposit,
      },
      {
        title: "Fixed Deposit Calculator",
        link: routes.tools.finance.investment.fixedDeposit,
      },
      { title: "PPF Calculator", link: routes.tools.finance.investment.ppf },
      { title: "NSC Calculator", link: routes.tools.finance.investment.nsc },
      { title: "KVP Calculator", link: routes.tools.finance.investment.kvp },
      { title: "SSY Calculator", link: routes.tools.finance.investment.ssy },
      { title: "SCSS Calculator", link: routes.tools.finance.investment.scss },
      { title: "EPF Calculator", link: routes.tools.finance.investment.epf },
      { title: "NPS Calculator", link: routes.tools.finance.investment.nps },
    ],
  },
  {
    category: "Retirement and Gratuity Calculators",
    calculators: [
      {
        title: "Gratuity Calculator",
        link: routes.tools.finance.retirement.gratuity,
      },
      {
        title: "Gratuity Withdrawal Calculator",
        link: routes.tools.finance.retirement.gratuityWithdrawal,
      },
      {
        title: "EPF Withdrawal Calculator",
        link: routes.tools.finance.retirement.epfWithdrawal,
      },
      {
        title: "NPS Withdrawal Calculator",
        link: routes.tools.finance.retirement.npsWithdrawal,
      },
    ],
  },
  {
    category: "Tax and Financial Planning Calculators",
    calculators: [
      { title: "GST Calculator", link: routes.tools.finance.taxAndSavings.gst },
      { title: "VAT Calculator", link: routes.tools.finance.taxAndSavings.vat },
      { title: "TDS Calculator", link: routes.tools.finance.taxAndSavings.tds },
      {
        title: "CAGR Calculator",
        link: routes.tools.finance.taxAndSavings.cagr,
      },
      { title: "IRR Calculator", link: routes.tools.finance.taxAndSavings.irr },
      {
        title: "XIRR Calculator",
        link: routes.tools.finance.taxAndSavings.xirr,
      },
      { title: "NPV Calculator", link: routes.tools.finance.taxAndSavings.npv },
      { title: "PMT Calculator", link: routes.tools.finance.taxAndSavings.pmt },
    ],
  },
];

export {
  healthCalculators,
  fitnessCalculators,
  pregnancyCalculators,
  financeCalculators,
};
