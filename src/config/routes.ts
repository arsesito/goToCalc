// import {
//   healthCalculators,
//   pregnancyCalculators,
//   financeCalculators,
//   fitnessCalculators,
// } from "@/lib/calculators";

// const healthRoutes = fitnessCalculators.flatMap(({ calculators }) =>
//   calculators.reduce((acc, calculator) => {
//     const pathname = calculator.title.replaceAll(" ", "-").toLowerCase();
//     acc[pathname] = `/health/${calculator.route}`;
//     return acc;
//   }, {} as Record<string, string>)
// );

// console.log(healthRoutes);

export const routes = {
  homepage: "/",
  pages: {
    privacy: "/privacy-policy",
    terms: "/terms-and-conditions",
  },
  archives: {
    health: "/health",
    finance: "/finance",
    finance_emi: "/finance/emi",
    fitness: "/fitness",
    pregnancy: "/pregnancy",
    blog: "/blog",
  },
  tools: {
    health: {
      bmi: "/health/bmi",
      bmr: "/health/bmr",
      calorie: "/health/calorie",
      waistToHipRatio: "/health/waist-hip-ratio",
      cholesterolRatio: "/health/cholesterol-ratio",
      bac: "/health/bac",
      sleepDuration: "/health/sleep-duration",
    },
    pregnancy: {
      dueDate: "/pregnancy/due-date",
      weightGain: "/pregnancy/weight-gain",
      gestationalAge: "/pregnancy/gestational-age",
      conceptionDate: "/pregnancy/conception-date",
    },
    fitness: {
      heartRateZone: "/fitness/heart-rate-zone",
      oneRepMax: "/fitness/one-rep-max",
      runningPace: "/fitness/running-pace",
      vo2Max: "/fitness/vo2-max",
      calorieBurn: "/fitness/calorie-burn",
      stepCounterGoal: "/fitness/step-counter-goal",
    },
    finance: {
      loan: {
        homeLoan: "/finance/emi/home-loan",
        carLoan: "/finance/emi/car-loan",
        personalLoan: "/finance/emi/personal-loan",
        educationLoan: "/finance/emi/education-loan",
        goldLoan: "/finance/emi/gold-loan",
      },
      investment: {
        sip: "/finance/sip",
        recurringDeposit: "/finance/recurring-deposit",
        fixedDeposit: "/finance/fixed-deposit",
        ppf: "/finance/ppf",
        nsc: "/finance/nsc",
        kvp: "/finance/kvp",
        ssy: "/finance/sukanya-samriddhi-yojana",
        scss: "/finance/scss",
        epf: "/finance/epf",
        nps: "/finance/nps",
      },
      retirement: {
        gratuity: "/finance/gratuity",
        gratuityWithdrawal: "/finance/gratuity-withdrawal",
        epfWithdrawal: "/finance/epf-withdrawal",
        npsWithdrawal: "/finance/nps-withdrawal",
      },
      taxAndSavings: {
        gst: "/finance/gst",
        vat: "/finance/vat",
        tds: "/finance/tds",
        cagr: "/finance/cagr",
        irr: "/finance/irr",
        xirr: "/finance/xirr",
        npv: "/finance/npv",
        pmt: "/finance/pmt",
      },
    },
  },
  units: {
    length: "/units/length",
    area: "/units/area",
    volume: "/units/volume",
    mass: "/units/mass",
    temperature: "/units/temperature",
    time: "/units/time",
    speed: "/units/speed",
    pressure: "/units/pressure",
    angle: "/units/angle",
    energy: "/units/energy",
    power: "/units/power",
    data: "/units/data",
    frequency: "/units/frequency",
    fuelConsumption: "/units/fuel-consumption",
  },
  time: {
    age: "/age-calculator",
    date: "/date-calculator",
    time: "/time-calculator",
    timeZoneConverter: "/time-zone-converter",
    worldClock: "/world-clock",
  },
  sitemap: "/sitemap.xml",
  bank_sitemap: "/bank-sitemap.xml",
};
