interface AmortizationParams {
  finAmount: number;
  finMonths: number;
  finInterest: number;
  finDate?: string | Date;
}

export const calculateAmortization = ({
  finAmount,
  finMonths,
  finInterest,
  finDate,
}: AmortizationParams) => {
  const payment = calculatePayment(finAmount, finMonths, finInterest);
  let balance = finAmount;
  let interest = 0.0;
  let totalInterest = 0.0;
  const schedule = [];
  let currInterest = null;
  let currPrinciple = null;
  const currDate =
    finDate !== undefined && finDate.constructor === Date
      ? new Date(finDate)
      : new Date();

  for (let i = 0; i < finMonths; i++) {
    currInterest = (balance * finInterest) / 1200;
    totalInterest += currInterest;
    currPrinciple = payment - currInterest;
    balance -= currPrinciple;

    schedule.push({
      principle: balance < 0 ? 0 : balance,
      beginBalance: balance + currPrinciple,
      interest: totalInterest,
      payment,
      paymentToPrinciple: currPrinciple,
      paymentToInterest: currInterest,
      date: new Date(currDate.getTime()),
    });

    currDate.setMonth(currDate.getMonth() + 1);
  }

  return schedule;
};

export interface SIPCalculatorParams {
  investmentAmount: number;
  investmentPeriodYears: number;
  annualReturns: number;
}

export const sipCalculator_ = ({
  investmentAmount,
  investmentPeriodYears,
  annualReturns,
}: SIPCalculatorParams) => {
  const monthlyReturns = annualReturns / 12 / 100; // Convert annual returns to monthly returns
  const totalMonths = investmentPeriodYears * 12;

  const numerator = Math.pow(1 + monthlyReturns, totalMonths) - 1;
  const denominator = monthlyReturns;
  const factor = 1 + monthlyReturns;

  return investmentAmount * (numerator / denominator) * factor;
};

export const sipCalculator = ({
  investmentAmount,
  investmentPeriodYears,
  annualReturns,
}: SIPCalculatorParams) => {
  const totalMonths = investmentPeriodYears * 12;
  const monthlyReturns = annualReturns / 12 / 100;

  const numerator = Math.pow(1 + monthlyReturns, totalMonths) - 1;
  const denominator = monthlyReturns;
  const factor = 1 + monthlyReturns;

  const endOfTheTermReturns =
    investmentAmount * (numerator / denominator) * factor;

  const monthlyGrowths = [];

  let investment = investmentAmount;

  let currentMonth = 0;
  let currentYear = new Date().getFullYear();

  for (let i = 0; i < totalMonths; i++) {
    const monthName = new Date(currentYear, currentMonth).toLocaleString(
      "default",
      { month: "long" }
    );

    const monthlyGrowth = investment * monthlyReturns;

    monthlyGrowths.push({
      month: monthName,
      year: currentYear,
      growth: monthlyGrowth,
    });

    investment += investmentAmount;

    currentMonth++;
    if (currentMonth > 11) {
      currentYear++;
      currentMonth = 0;
    }
  }

  // Structure by Year
  const resultsByYear: Record<
    number,
    {
      month: string;
      growth: number;
    }[]
  > = {};

  for (let month of monthlyGrowths) {
    const year = month.year;

    if (!resultsByYear[year]) {
      resultsByYear[year] = [];
    }

    resultsByYear[year].push({
      month: month.month,
      growth: month.growth,
    });
  }

  return {
    investmentAmount,
    endOfTheTermReturns,
    resultsByYear: resultsByYear,
  };
};

/*******************************************************************************************
 *
 * EMI Calculator for Home Loan, Personal Loan, Car Loan
 *
 *******************************************************************************************/

export const calculate = (
  amount: number,
  interest: number,
  loanTermYears: number,
  loanTermMonths: number
) => {
  const loanTerm = loanTermYears * 12 + loanTermMonths;

  if (loanTerm < 1) {
    return new Error("Please enter a loan term");
  }

  const amortization = calculateAmortization({
    finAmount: amount,
    finMonths: loanTerm,
    finInterest: interest,
  });
  const payment = calculatePayment(amount, loanTerm, interest);
  return { amortization, payment };
};

export const calculatePersonal = (
  amount: number,
  interest: number,
  loanTermYears: number,
  loanTermMonths: number
) => {
  const loanTerm = loanTermYears * 12 + loanTermMonths;
  if (loanTerm < 1) {
    return new Error("Please enter a loan term");
  }
  const amortization = calculateAmortization({
    finAmount: amount,
    finMonths: loanTerm,
    finInterest: interest,
  });
  const payment = calculatePayment(amount, loanTerm, interest);
  return { amortization, payment };
};

export const calculateCar = (
  amount: number,
  interest: number,
  loanTermYears: number,
  loanTermMonths: number,
  emiScheme: "arrears" | "advance" = "advance"
) => {
  const loanTerm = loanTermYears * 12 + loanTermMonths;
  if (loanTerm < 1) {
    return new Error("Please enter a loan term");
  }
  let amortization = [];
  let payment = calculatePayment(amount, loanTerm, interest);
  let monthlyPayment = 0;
  if (emiScheme === "arrears") {
    amortization = calculateAmortization({
      finAmount: amount,
      finMonths: loanTerm,
      finInterest: interest,
    });
  } else {
    monthlyPayment = payment - (interest / 12 / 100) * payment;
    const firstMonth = {
      principle: amount - monthlyPayment,
      beginBalance: amount,
      interest: 0,
      payment: monthlyPayment,
      paymentToPrinciple: monthlyPayment,
      paymentToInterest: 0,
      date: new Date(),
    };
    amortization = calculateAmortization({
      finAmount: amount,
      finMonths: loanTerm,
      finInterest: interest,
    });
    amortization.unshift(firstMonth);
    payment = monthlyPayment;
  }
  return { amortization, payment };
};

export const calculatePayment = (
  finAmount: number,
  finMonths: number,
  finInterest: number
): number => {
  let result = 0;

  if (finInterest === 0) {
    result = finAmount / finMonths;
  } else {
    const i = finInterest / 100 / 12;
    const i_to_m = Math.pow(i + 1, finMonths);
    const p = finAmount * ((i * i_to_m) / (i_to_m - 1));
    result = Math.round(p * 100) / 100;
  }

  return result;
};

/*******************************************************************************************
 *
 * Calculator for Home Loan with HOEs, Down payment, Property Tax, Insurance, HOA, PMI STARTS
 *
 *******************************************************************************************/

export const calculateHomeLoanAdvanced = (
  price: number,
  interestRate: number,
  loanTermYears: number,
  downPaymentPercent: number,
  propertyTax: number,
  insurance: number,
  hoaFee: number,
  pmi: number
) => {
  const pmiPayment = downPaymentPercent < 20 ? (price * pmi) / 100 / 12 : 0;
  const downPayment = (price * downPaymentPercent) / 100;
  const loanTerm = loanTermYears * 12;
  const monthlyPayment = calculatePayment(
    price - downPayment,
    loanTerm,
    interestRate
  );
  const totalMonthlyPayment =
    monthlyPayment + propertyTax + insurance + pmiPayment + hoaFee;

  const totalMonthly = monthlyPayment * loanTerm;
  const principalPercent = ((price - downPayment) * 100) / totalMonthly;
  const interestPercent = 100 - principalPercent;

  return {
    monthlyPayment,
    propertyTax: propertyTax * loanTerm,
    homeInsurance: insurance * loanTerm,
    totalOutOfPocket: totalMonthlyPayment * loanTerm,
    housePrice: price,
    principalPercent: principalPercent.toFixed(0),
    interestPercent: interestPercent.toFixed(0),
  };
};

/*******************************************************************************************
 *
 * Credit Card Payoff Calculator
 *
 *******************************************************************************************/

// function calculateCreditCardPayoff() {
//   const balance = input.get("card_balance").gt(0).val();
//   const interestRate = input.get("interest_rate").gt(0).val();
//   const payment = input.get("your_payment").gt(0).val();
//   if (!input.valid()) return;
//   if (payment <= balance * (interestRate / 100 / 12)) {
//     let errorMessage =
//       "It is unlikely that you can payoff the balance with a monthly payment of $111.11. You will need to pay an amount higher than $122.22.";
//     errorMessage = errorMessage
//       .replace("$111.11", currencyFormat(currencyFormat(payment)))
//       .replace(
//         "$122.22",
//         currencyFormat(currencyFormat(balance * (interestRate / 100 / 12)))
//       );
//     return input.error("your_payment", errorMessage, true);
//   }
//   const result = calculateCreditCardPayoff(
//     balance,
//     interestRate / 100,
//     payment
//   );
//   output.val(currencyFormat(payment)).set("payment-amount");
//   output.val(currencyFormat(result.totalInterest)).set("total-interest");
//   output.val(getYearsMonths(result.payoffTime)).set("payback-time");
//   drawChart(result, result.payoffTime);
// }
// function calculate2() {
//   const balance = input.get("card_balance_2").gt(0).val();
//   const interestRate = input.get("interest_rate_2").gt(0).val();
//   const years = input.get("payback_year").gt(0).val();
//   const months = +input.get("payback_month").val();
//   if (!input.valid()) return;
//   const totalMonths = years * 12 + months;
//   const result = calculateCreditCardPayoff2(
//     balance,
//     interestRate / 100,
//     totalMonths
//   );
//   output.val(currencyFormat(result.payment)).set("payment-amount");
//   output.val(currencyFormat(result.totalInterest)).set("total-interest");
//   output.val(getYearsMonths(totalMonths)).set("payback-time");
//   drawChart(result, totalMonths);
// }
// function drawChart(result, periods) {
//   const principalPercent =
//     (result.totalPrincipal / (result.totalPrincipal + result.totalInterest)) *
//     100;
//   const interestPercent = 100 - principalPercent;
//   const donutData = [roundTo(interestPercent, 0), roundTo(principalPercent, 0)];
//   const chartData = [[], [], []];
//   result.payments.forEach(function (payment, index) {
//     let balance = payment.balance > 0 ? payment.balance : 0;
//     chartData[0].push((index + 1) / 12);
//     chartData[1].push(roundTo(balance, 2));
//     chartData[2].push(roundTo(payment.interestPayment, 2));
//   });
//   let chartLegendHtml = "";
//   for (let i = 0; i <= periods / 5; i++) {
//     if (i === 0) {
//       chartLegendHtml += `<p class="result-text result-text--small">1 m</p>`;
//     } else {
//       chartLegendHtml += `<p class="result-text result-text--small">${
//         i * 5
//       } m</p>`;
//     }
//   }
//   if (periods % 5 !== 0) {
//     chartLegendHtml += `<p class="result-text result-text--small">${periods} m</p>`;
//   }
//   _("chart__legend").innerHTML = chartLegendHtml;
//   changeChartData(donutData, chartData);
// }
// function calculateCreditCardPayoff(balance, interestRate, monthlyPayment) {
//   var payments = [];
//   var totalInterest = 0;
//   var totalPrincipal = 0;
//   var payoffTime = 0;
//   var interestPayment = 0;
//   while (balance > 0 && payoffTime < 1000) {
//     var interest = balance * (interestRate / 12);
//     var principal = monthlyPayment - interest;
//     balance -= principal;
//     totalInterest += interest;
//     totalPrincipal += principal;
//     interestPayment += interest;
//     payoffTime++;
//     payments.push({
//       principal: principal,
//       interestPayment: interestPayment,
//       interest: interest,
//       balance: balance,
//     });
//     if (balance < monthlyPayment) {
//       monthlyPayment = balance + interest;
//     }
//   }
//   return {
//     payments: payments,
//     totalInterest: totalInterest,
//     totalPrincipal: totalPrincipal,
//     payoffTime: payoffTime,
//   };
// }
// function calculateCreditCardPayoff2(balance, interestRate, payoffMonths) {
//   var payments = [];
//   var totalInterest = 0;
//   var totalPrincipal = 0;
//   var interestPayment = 0;
//   var monthlyInterestRate = interestRate / 12;
//   var payment = calculateFixedPayment(balance, interestRate, payoffMonths);
//   for (var i = 0; i < payoffMonths; i++) {
//     var interest = balance * monthlyInterestRate;
//     var principal = payment - interest;
//     balance -= principal;
//     totalInterest += interest;
//     totalPrincipal += principal;
//     interestPayment += interest;
//     payments.push({
//       principal: principal,
//       interestPayment: interestPayment,
//       interest: interest,
//       balance: balance,
//     });
//   }
//   return {
//     payments: payments,
//     totalInterest: totalInterest,
//     payment: payment,
//     totalPrincipal: totalPrincipal,
//   };
// }
