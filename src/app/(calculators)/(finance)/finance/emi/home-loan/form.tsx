"use client";
import React, { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { SchemaLoan, TypeSchemaLoan } from "@/lib/schema/loan.schema";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  MonthData,
  Schedule,
  calculateEMI,
  generatePaymentSchedule,
  monthlyCharges,
} from "@/lib/logic/emi";
import { formatCurrency } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import AnimatedNumber from "@/components/animated-text";
import AdSense from "@/components/adsense-slot";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";

const INITIAL_REPAYMENT_SCHEDULE: Schedule = {
  "2024": {
    year: 2024,
    monthly_emi_breakdown: [
      {
        month: 3,
        principal: 26170.38928609807,
        interest: 15833.33333333333,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1973829.610713902,
        loan_paid_percentage: 1.3085194643049036,
      },
      {
        month: 4,
        principal: 26377.57153461301,
        interest: 15626.151084818388,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1947452.039179289,
        loan_paid_percentage: 2.627398041035554,
      },
      {
        month: 5,
        principal: 26586.393975928695,
        interest: 15417.328643502702,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1920865.6452033604,
        loan_paid_percentage: 3.956717739831989,
      },
      {
        month: 6,
        principal: 26796.869594904798,
        interest: 15206.853024526601,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1894068.7756084555,
        loan_paid_percentage: 5.296561219577229,
      },
      {
        month: 7,
        principal: 27009.011479197794,
        interest: 14994.711140233605,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1867059.7641292578,
        loan_paid_percentage: 6.647011793537118,
      },
      {
        month: 8,
        principal: 27222.83282007478,
        interest: 14780.889799356622,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1839836.931309183,
        loan_paid_percentage: 8.008153434540857,
      },
      {
        month: 9,
        principal: 27438.346913233705,
        interest: 14565.375706197696,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1812398.5843959493,
        loan_paid_percentage: 9.380070780202542,
      },
      {
        month: 10,
        principal: 27655.567159630136,
        interest: 14348.155459801263,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1784743.0172363191,
        loan_paid_percentage: 10.762849138184048,
      },
      {
        month: 11,
        principal: 27874.507066310543,
        interest: 14129.215553120857,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1756868.5101700085,
        loan_paid_percentage: 12.156574491499576,
      },
      {
        month: 12,
        principal: 28095.180247252167,
        interest: 13908.542372179232,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1728773.3299227564,
        loan_paid_percentage: 13.561333503862185,
      },
    ],
    paid_this_year: {
      principal: 271226.6700772437,
      interest: 148810.55611707031,
      charges: 0,
      total_payment: 420037.2261943139,
      balance: 1728773.3299227564,
      loan_paid_percentage: 13.561333503862185,
    },
  },
  "2025": {
    year: 2025,
    monthly_emi_breakdown: [
      {
        month: 1,
        principal: 28317.60042420958,
        interest: 13686.12219522182,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1700455.7294985468,
        loan_paid_percentage: 14.977213525072667,
      },
      {
        month: 2,
        principal: 28541.781427567905,
        interest: 13461.941191863494,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1671913.948070979,
        loan_paid_percentage: 16.40430259645106,
      },
      {
        month: 3,
        principal: 28767.73719720282,
        interest: 13235.985422228581,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1643146.210873776,
        loan_paid_percentage: 17.8426894563112,
      },
      {
        month: 4,
        principal: 28995.48178334734,
        interest: 13008.24083608406,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1614150.7290904287,
        loan_paid_percentage: 19.292463545478565,
      },
      {
        month: 5,
        principal: 29225.029347465505,
        interest: 12778.693271965893,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1584925.699742963,
        loan_paid_percentage: 20.75371501285184,
      },
      {
        month: 6,
        principal: 29456.394163132944,
        interest: 12547.328456298455,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1555469.3055798302,
        loan_paid_percentage: 22.226534721008488,
      },
      {
        month: 7,
        principal: 29689.59061692441,
        interest: 12314.132002506987,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1525779.7149629057,
        loan_paid_percentage: 23.711014251854706,
      },
      {
        month: 8,
        principal: 29924.6332093084,
        interest: 12079.089410123002,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1495855.0817535974,
        loan_paid_percentage: 25.207245912320126,
      },
      {
        month: 9,
        principal: 30161.536555548755,
        interest: 11842.186063882644,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1465693.5451980487,
        loan_paid_percentage: 26.715322740097562,
      },
      {
        month: 10,
        principal: 30400.315386613514,
        interest: 11603.407232817885,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1435293.229811435,
        loan_paid_percentage: 28.23533850942824,
      },
      {
        month: 11,
        principal: 30640.98455009087,
        interest: 11362.738069340527,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1404652.2452613441,
        loan_paid_percentage: 29.767387736932783,
      },
      {
        month: 12,
        principal: 30883.559011112426,
        interest: 11120.163608318973,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1373768.6862502317,
        loan_paid_percentage: 31.3115656874884,
      },
    ],
    paid_this_year: {
      principal: 355004.6436725245,
      interest: 149040.02776065233,
      charges: 0,
      total_payment: 504044.67143317667,
      balance: 1373768.6862502317,
      loan_paid_percentage: 31.3115656874884,
    },
  },
  "2026": {
    year: 2026,
    monthly_emi_breakdown: [
      {
        month: 1,
        principal: 31128.05385328373,
        interest: 10875.668766147666,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1342640.632396948,
        loan_paid_percentage: 32.86796838015259,
      },
      {
        month: 2,
        principal: 31374.48427962223,
        interest: 10629.238339809172,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1311266.1481173257,
        loan_paid_percentage: 34.4366925941337,
      },
      {
        month: 3,
        principal: 31622.865613502574,
        interest: 10380.857005928827,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1279643.282503823,
        loan_paid_percentage: 36.01783587480883,
      },
      {
        month: 4,
        principal: 31873.213299609466,
        interest: 10130.509319821931,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1247770.0692042136,
        loan_paid_percentage: 37.6114965397893,
      },
      {
        month: 5,
        principal: 32125.542904898044,
        interest: 9878.179714533357,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1215644.5262993155,
        loan_paid_percentage: 39.21777368503421,
      },
      {
        month: 6,
        principal: 32379.87011956182,
        interest: 9623.85249986958,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1183264.6561797536,
        loan_paid_percentage: 40.8367671910123,
      },
      {
        month: 7,
        principal: 32636.21075800835,
        interest: 9367.511861423049,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1150628.4454217453,
        loan_paid_percentage: 42.46857772891271,
      },
      {
        month: 8,
        principal: 32894.58075984258,
        interest: 9109.141859588815,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1117733.8646619027,
        loan_paid_percentage: 44.113306766904834,
      },
      {
        month: 9,
        principal: 33154.996190858,
        interest: 8848.726428573395,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1084578.8684710446,
        loan_paid_percentage: 45.77105657644774,
      },
      {
        month: 10,
        principal: 33417.47324403563,
        interest: 8586.249375395768,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1051161.395227009,
        loan_paid_percentage: 47.44193023864952,
      },
      {
        month: 11,
        principal: 33682.02824055091,
        interest: 8321.694378880487,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 1017479.3669864581,
        loan_paid_percentage: 49.126031650677064,
      },
      {
        month: 12,
        principal: 33948.6776307886,
        interest: 8055.044988642792,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 983530.6893556694,
        loan_paid_percentage: 50.823465532216495,
      },
    ],
    paid_this_year: {
      principal: 390237.99689456186,
      interest: 113806.67453861484,
      charges: 0,
      total_payment: 504044.67143317667,
      balance: 983530.6893556694,
      loan_paid_percentage: 50.823465532216495,
    },
  },
  "2027": {
    year: 2027,
    monthly_emi_breakdown: [
      {
        month: 1,
        principal: 34217.43799536568,
        interest: 7786.284624065715,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 949313.2513603037,
        loan_paid_percentage: 52.53433743198478,
      },
      {
        month: 2,
        principal: 34488.32604616233,
        interest: 7515.39657326907,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 914824.9253141414,
        loan_paid_percentage: 54.258753734292895,
      },
      {
        month: 3,
        principal: 34761.358627361114,
        interest: 7242.363992070285,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 880063.5666867803,
        loan_paid_percentage: 55.996821665660946,
      },
      {
        month: 4,
        principal: 35036.55271649439,
        interest: 6967.16990293701,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 845027.0139702859,
        loan_paid_percentage: 57.748649301485656,
      },
      {
        month: 5,
        principal: 35313.92542549997,
        interest: 6689.797193931429,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 809713.088544786,
        loan_paid_percentage: 59.514345572760654,
      },
      {
        month: 6,
        principal: 35593.49400178518,
        interest: 6410.228617646221,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 774119.5945430008,
        loan_paid_percentage: 61.29402027284991,
      },
      {
        month: 7,
        principal: 35875.27582929931,
        interest: 6128.446790132089,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 738244.3187137014,
        loan_paid_percentage: 63.08778406431489,
      },
      {
        month: 8,
        principal: 36159.28842961459,
        interest: 5844.434189816802,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 702085.0302840868,
        loan_paid_percentage: 64.89574848579562,
      },
      {
        month: 9,
        principal: 36445.54946301571,
        interest: 5558.173156415686,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 665639.4808210711,
        loan_paid_percentage: 66.7180259589464,
      },
      {
        month: 10,
        principal: 36734.07672959792,
        interest: 5269.645889833479,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 628905.4040914732,
        loan_paid_percentage: 68.55472979542631,
      },
      {
        month: 11,
        principal: 37024.8881703739,
        interest: 4978.8344490574955,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 591880.5159210993,
        loan_paid_percentage: 70.405974203945,
      },
      {
        month: 12,
        principal: 37318.001868389365,
        interest: 4685.720751042036,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 554562.51405271,
        loan_paid_percentage: 72.27187429736446,
      },
    ],
    paid_this_year: {
      principal: 428968.1753029595,
      interest: 75076.49613021732,
      charges: 0,
      total_payment: 504044.67143317667,
      balance: 554562.51405271,
      loan_paid_percentage: 72.27187429736446,
    },
  },
  "2028": {
    year: 2028,
    monthly_emi_breakdown: [
      {
        month: 1,
        principal: 37613.43604984744,
        interest: 4390.286569583954,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 516949.0780028626,
        loan_paid_percentage: 74.15254609985683,
      },
      {
        month: 2,
        principal: 37911.20908524207,
        interest: 4092.5135341893283,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 479037.8689176205,
        loan_paid_percentage: 76.04810655411895,
      },
      {
        month: 3,
        principal: 38211.339490500235,
        interest: 3792.383128931162,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 440826.5294271203,
        loan_paid_percentage: 77.95867352864396,
      },
      {
        month: 4,
        principal: 38513.84592813336,
        interest: 3489.876691298035,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 402312.68349898694,
        loan_paid_percentage: 79.88436582505062,
      },
      {
        month: 5,
        principal: 38818.747208397755,
        interest: 3184.975411033646,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 363493.93629058916,
        loan_paid_percentage: 81.82530318547052,
      },
      {
        month: 6,
        principal: 39126.06229046424,
        interest: 2877.660328967164,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 324367.8740001249,
        loan_paid_percentage: 83.78160629999374,
      },
      {
        month: 7,
        principal: 39435.81028359708,
        interest: 2567.9123358343218,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 284932.06371652783,
        loan_paid_percentage: 85.75339681417358,
      },
      {
        month: 8,
        principal: 39748.01044834222,
        interest: 2255.7121710891784,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 245184.0532681856,
        loan_paid_percentage: 87.74079733659069,
      },
      {
        month: 9,
        principal: 40062.68219772493,
        interest: 1941.0404217064693,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 205121.37107046068,
        loan_paid_percentage: 89.74393144647695,
      },
      {
        month: 10,
        principal: 40379.84509845692,
        interest: 1623.8775209744801,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 164741.52597200376,
        loan_paid_percentage: 91.76292370139979,
      },
      {
        month: 11,
        principal: 40699.518872153036,
        interest: 1304.203747278363,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 124042.00709985071,
        loan_paid_percentage: 93.79789964500743,
      },
      {
        month: 12,
        principal: 41021.72339655758,
        interest: 981.999222873818,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 83020.28370329313,
        loan_paid_percentage: 95.84898581483532,
      },
    ],
    paid_this_year: {
      principal: 471542.2303494169,
      interest: 32502.441083759917,
      charges: 0,
      total_payment: 504044.67143317667,
      balance: 83020.28370329313,
      loan_paid_percentage: 95.84898581483532,
    },
  },
  "2029": {
    year: 2029,
    monthly_emi_breakdown: [
      {
        month: 1,
        principal: 41346.478706780326,
        interest: 657.2439126510706,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: 41673.8049965128,
        loan_paid_percentage: 97.91630975017434,
      },
      {
        month: 2,
        principal: 41673.80499654234,
        interest: 329.91762288905966,
        charges: 0,
        total_payment: 42003.7226194314,
        balance: -2.954038791358471e-8,
        loan_paid_percentage: 100.00000000000146,
      },
    ],
    paid_this_year: {
      principal: 83020.28370332267,
      interest: 987.1615355401302,
      charges: 0,
      total_payment: 84007.4452388628,
      balance: -2.954038791358471e-8,
      loan_paid_percentage: 100.00000000000146,
    },
  },
};

const FormLoan = () => {
  const [repaymentSchedule, setRepaymentSchedule] = useState<Schedule>(
    INITIAL_REPAYMENT_SCHEDULE
  );
  const [expandedYear, setExpandedYear] = useState<number | null>(null);

  const toggleYear = (year: number) => {
    setExpandedYear(expandedYear === year ? null : year);
  };
  const [monthlyExpenses, setMonthlyExpenses] = useState({
    principalAndInterest: 42003.72261943141,
    monthlyExtraPayment: 0,
    propertyTaxes: 0,
    homeInsurance: 0,
    maintenanceExpenses: 0,
    totalMonthlyPayment: 42003.72261943141,
  });

  const [totalPayments, setTotalPayments] = useState({
    downPaymentFeesAndOneTimeExpenses: 0,
    principal: 2000000,
    prepayments: 0,
    interest: 520223.3571658847,
    taxesHomeInsuranceAndMaintenance: 0,
  });

  const getCurrentYearAndMonth = useMemo(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    // January is month 0, so we add 1 to get the correct month
    const currentMonth = currentDate.getMonth() + 1;
    return { year: currentYear, month: currentMonth };
  }, []); // Empty dependency array ensures the function is only executed once

  const { year, month } = getCurrentYearAndMonth;

  const form = useForm<TypeSchemaLoan>({
    mode: "onBlur",
    resolver: zodResolver(SchemaLoan),
    defaultValues: {
      loanDetails: {
        homeValue: 20_00_000,
        loanAmount: 20_00_000,
        downPayment: 0,
        interestRate: "9.5",
        loanTerm: 5 * 12,
        loanFee: 0,
        oneTimeExpenses: 0,
        startDateTime: `${year}-${month < 10 ? `0${month}` : month}`,
      },
      extraExpenses: {
        propertyTax: 0,
        homeInsurance: 0,
        maintanance: 0,
        loanInsurance: 0,
      },
    },
  });

  // const searchParams = useSearchParams();
  // const router = useRouter();
  // const pathname = usePathname();
  // const createQueryString = useCallback(
  //   (name: string, value: string) => {
  //     const params = new URLSearchParams(searchParams.toString());
  //     params.set(name, value);

  //     return params.toString();
  //   },
  //   [searchParams]
  // );

  const calculateLoan = useCallback((data: TypeSchemaLoan) => {
    // console.log(data);
    // router.push(
    //   pathname +
    //     "?" +
    //     createQueryString("homeValue", data.loanDetails.homeValue.toString()) +
    //     "&" +
    //     createQueryString(
    //       "loanAmount",
    //       data.loanDetails.loanAmount.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "downPayment",
    //       data.loanDetails.downPayment.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "interestRate",
    //       data.loanDetails.interestRate.toString()
    //     ) +
    //     "&" +
    //     createQueryString("loanTerm", data.loanDetails.loanTerm.toString()) +
    //     "&" +
    //     createQueryString("loanFee", data.loanDetails.loanFee.toString()) +
    //     "&" +
    //     createQueryString(
    //       "oneTimeExpenses",
    //       data.loanDetails.oneTimeExpenses.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "startDateTime",
    //       data.loanDetails.startDateTime.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "propertyTax",
    //       data.extraExpenses.propertyTax.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "homeInsurance",
    //       data.extraExpenses.homeInsurance.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "maintanance",
    //       data.extraExpenses.maintanance.toString()
    //     ) +
    //     "&" +
    //     createQueryString(
    //       "loanInsurance",
    //       data.extraExpenses.loanInsurance.toString()
    //     ),
    //   {
    //     scroll: false,
    //   }
    // );

    const emi = calculateEMI(
      data.loanDetails.loanAmount,
      parseFloat(data.loanDetails.interestRate),
      data.loanDetails.loanTerm
    );

    const propertyTaxesYearly = data.extraExpenses.propertyTax * 12;
    const homeInsuranceYearly = data.extraExpenses.homeInsurance * 12;
    const maintenanceMonthly = data.extraExpenses.maintanance;

    const totalMonthlyPayment =
      emi +
      propertyTaxesYearly / 12 +
      homeInsuranceYearly / 12 +
      maintenanceMonthly;

    setMonthlyExpenses({
      principalAndInterest: emi,
      monthlyExtraPayment: 0,
      propertyTaxes: data.extraExpenses.propertyTax / 12,
      homeInsurance: data.extraExpenses.homeInsurance / 12,
      maintenanceExpenses: maintenanceMonthly,
      totalMonthlyPayment,
    });

    const downPaymentFeesAndOneTimeExpenses =
      data.loanDetails.downPayment +
      data.loanDetails.loanFee +
      data.loanDetails.oneTimeExpenses;

    const totalInterest =
      emi * data.loanDetails.loanTerm - data.loanDetails.loanAmount;

    const taxesHomeInsuranceAndMaintenance =
      propertyTaxesYearly * (data.loanDetails.loanTerm / 12) +
      homeInsuranceYearly * (data.loanDetails.loanTerm / 12) +
      maintenanceMonthly * 12 * (data.loanDetails.loanTerm / 12);

    setTotalPayments({
      downPaymentFeesAndOneTimeExpenses,
      principal: data.loanDetails.loanAmount,
      prepayments: 0,
      interest: totalInterest,
      taxesHomeInsuranceAndMaintenance,
    });

    const mc = monthlyCharges(
      data.extraExpenses.propertyTax,
      data.extraExpenses.homeInsurance,
      data.extraExpenses.maintanance,
      data.loanDetails.loanAmount
    );

    const loanSchedule = generatePaymentSchedule(
      data.loanDetails.loanAmount,
      parseFloat(data.loanDetails.interestRate),
      data.loanDetails.loanTerm,
      mc,
      Number(data.loanDetails.startDateTime.split("-")[1]),
      Number(data.loanDetails.startDateTime.split("-")[0])
    );

    setRepaymentSchedule(loanSchedule);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rowVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.04, // Stagger the animation
      },
    }),
    // stagger on exit too
    exit: (i: number) => ({
      opacity: 0,
      y: -20,
      transition: {
        delay: i * 0.04,
      },
    }),
  };
  return (
    <article className="space-y-6">
      <Form {...form}>
        <form
          className="border-4 border-dashed border-gray-200 rounded-lg"
          onSubmit={form.handleSubmit(calculateLoan)}
        >
          <div className="p-4 lg:p-8-- space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold border-b pb-2 whitespace-nowrap tracking-tight text-xl">
                Home Loan Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="loanDetails.homeValue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Home Value</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="home-value"
                          placeholder="Enter home value"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            const hv = v.target.valueAsNumber;
                            const la = form.getValues("loanDetails.loanAmount");
                            // if loan amount is same as home value then set the loan amount to the home value
                            if (la === hv) {
                              form.setValue("loanDetails.loanAmount", hv);
                            }
                            // if home value is less than loan amount then set the loan amount to the home value
                            if (hv < la) {
                              form.setValue("loanDetails.loanAmount", hv);
                            }

                            field.onChange(hv);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="loanDetails.downPayment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Down Payment</FormLabel>
                      <FormControl>
                        <Input
                          // on Focus out check if the value of empty then set the value to 0

                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="down-payment"
                          placeholder="Enter down payment"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                          onBlur={(v) => {
                            if (v.target.value === "") {
                              field.onChange(0);
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="loanDetails.loanAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Amount</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-amount"
                          placeholder="Enter loan amount"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="loanDetails.interestRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interest rate %</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="interest-rate"
                          placeholder="Enter rate of interest"
                          min={0}
                          step={"any"}
                          type="number"
                          {...field}
                          //   onChange={(v) => {
                          //     field.onChange(v.target.valueAsNumber);
                          //   }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="loanDetails.loanTerm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Tenure (Months)</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-tenure"
                          placeholder="Enter loan tenure"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="loanDetails.loanFee"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Fees and Charges</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-fees"
                          placeholder="Enter loan fees"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="loanDetails.oneTimeExpenses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-time Expenses</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="one-time-expenses"
                          placeholder="Enter one-time expenses"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="loanDetails.startDateTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Month</FormLabel>
                      <FormControl>
                        <Input
                          type="month"
                          className="block ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="start-month"
                          placeholder="Enter month"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold border-b pb-2 whitespace-nowrap tracking-tight text-xl">
                Extra Expenses
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="extraExpenses.propertyTax"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Taxes (Yearly)</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="property-taxes"
                          placeholder="Enter property taxes"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="extraExpenses.homeInsurance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Home Insurance (Yearly)</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="home-insurance"
                          placeholder="Enter home insurance"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="extraExpenses.maintanance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maintenance (Monthly)</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="maintenance"
                          placeholder="Enter maintenance"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="extraExpenses.loanInsurance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Insurance</FormLabel>
                      <FormControl>
                        <Input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          id="loan-insurance"
                          placeholder="Enter loan insurance"
                          min={0}
                          type="number"
                          {...field}
                          onChange={(v) => {
                            field.onChange(v.target.valueAsNumber);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <Button className="w-full">Calculate</Button>
          </div>
        </form>
      </Form>
      <div className="w-full mx-auto" data-is-advertisement={"true"}>
        <AdSense adSlot="9304809603" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* <!-- Monthly Expenses Section --> */}
        <div className="border-4 border-dashed border-gray-200 rounded-lg p-4 lg:p-8-- space-y-4">
          <h2 className="text-xl font-semibold">Monthly Expenses</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <dt>Principal & Interest (EMI)</dt>
            <dd className="text-right">
              {/* {formatCurrency(monthlyExpenses.principalAndInterest)} */}
              <AnimatedNumber to={monthlyExpenses.principalAndInterest} />
            </dd>
            <dt>Monthly Extra Payment</dt>
            <dd className="text-right">
              <AnimatedNumber to={monthlyExpenses.monthlyExtraPayment} />
            </dd>
            <dt>Property Taxes</dt>
            <dd className="text-right">
              <AnimatedNumber to={monthlyExpenses.propertyTaxes} />
            </dd>
            <dt>Home Insurance</dt>
            <dd className="text-right">
              <AnimatedNumber to={monthlyExpenses.homeInsurance} />
            </dd>
            <dt>Maintenance Expenses</dt>
            <dd className="text-right">
              <AnimatedNumber to={monthlyExpenses.maintenanceExpenses} />
            </dd>
            <dt>Total Monthly Payment</dt>
            <dd className="text-right font-medium">
              <AnimatedNumber to={monthlyExpenses.totalMonthlyPayment} />
            </dd>
          </div>
        </div>
        {/* <!-- Total of all Payments Section --> */}

        <div className="border-4 border-dashed border-gray-200 rounded-lg p-4 lg:p-8-- space-y-4">
          <h2 className="text-xl font-semibold">Total of all Payments</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <dt>Down Payment, Fees & One-time Expenses</dt>
            <dd className="text-right">
              <AnimatedNumber
                to={totalPayments.downPaymentFeesAndOneTimeExpenses}
              />
            </dd>
            <dt>Principal</dt>
            <dd className="text-right">
              <AnimatedNumber to={totalPayments.principal} />
            </dd>
            <dt>Prepayments</dt>
            <dd className="text-right">
              <AnimatedNumber to={totalPayments.prepayments} />
            </dd>
            <dt>Interest</dt>
            <dd className="text-right">
              <AnimatedNumber to={totalPayments.interest} />
            </dd>
            <dt>Taxes, Home Insurance & Maintenance</dt>
            <dd className="text-right">
              <AnimatedNumber
                to={totalPayments.taxesHomeInsuranceAndMaintenance}
              />
            </dd>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2
          className="text-2xl font-semibold whitespace-nowrap tracking-tight"
          id="home-loan-payment-schedule"
        >
          Home Loan Payment Schedule
        </h2>

        <Table>
          <TableCaption>
            Payment schedule for the home loan, including the principal and
            interest paid each month
          </TableCaption>
          <TableHeader>
            <TableRow className="text-black">
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm">
                Year
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm bg-green-300 text-green-800">
                Principal (A)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm bg-amber-300 text-amber-800">
                Interest (B)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-center bg-violet-300 text-violet-800">
                Taxes, Home Insurance <br /> & Maintenance (C)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-center">
                Total Payment <br />
                (A + B + C)
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm">
                Balance
              </TableHead>
              <TableHead className="font-semibold text-nowrap text-xs md:text-sm text-right">
                Loan Paid (%)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(repaymentSchedule).map(([year, yearData]) => (
              <React.Fragment key={year}>
                <TableRow>
                  <TableCell
                    className="flex gap-2 font-semibold cursor-pointer"
                    onClick={() => toggleYear(Number(year))}
                  >
                    <span className="size-5 border grid place-items-center border-black">
                      {expandedYear === Number(year) ? (
                        <Minus size={24} className="size-3" />
                      ) : (
                        <Plus size={24} className="size-3" />
                      )}
                    </span>
                    <span>{year}</span>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.principal)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.interest)}
                  </TableCell>
                  <TableCell className="text-center">
                    {formatCurrency(yearData.paid_this_year.charges)}
                  </TableCell>
                  <TableCell className="text-center">
                    {formatCurrency(yearData.paid_this_year.total_payment)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(yearData.paid_this_year.balance)}
                  </TableCell>
                  <TableCell className="text-right">
                    {parseFloat(
                      yearData.paid_this_year.loan_paid_percentage
                    ).toFixed(2)}
                    %
                  </TableCell>
                </TableRow>
                <AnimatePresence mode="wait">
                  {expandedYear === Number(year) &&
                    yearData.monthly_emi_breakdown.map(
                      (monthData: MonthData, index: number) => (
                        <motion.tr
                          key={index}
                          variants={rowVariants}
                          initial="hidden"
                          animate="visible"
                          custom={index} // This is used for staggering
                          exit="exit"
                          className="bg-neutral-100 border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                        >
                          <TableCell className="text-center">
                            {new Date(
                              Number(year),
                              monthData.month - 1
                            ).toLocaleString("default", { month: "short" })}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.principal)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.interest)}
                          </TableCell>
                          <TableCell className="text-center">
                            {formatCurrency(monthData.charges)}
                          </TableCell>
                          <TableCell className="text-center">
                            {formatCurrency(monthData.total_payment)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(monthData.balance)}
                          </TableCell>
                          <TableCell className="text-right">
                            {parseFloat(
                              `${monthData.loan_paid_percentage}`
                            ).toFixed(2)}
                            %
                          </TableCell>
                        </motion.tr>
                      )
                    )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </article>
  );
};

export default FormLoan;
