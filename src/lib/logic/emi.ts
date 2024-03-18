function calculateEMI(
  loanAmount: number,
  interestRate: number,
  loanTenure: number
): number {
  const monthlyInterestRate: number = interestRate / (12 * 100);
  const emi: number =
    (loanAmount *
      monthlyInterestRate *
      Math.pow(1 + monthlyInterestRate, loanTenure)) /
    (Math.pow(1 + monthlyInterestRate, loanTenure) - 1);
  return emi;
}

function monthlyCharges(
  propertyTaxesYearly: number,
  homeInsuranceYearly: number,
  maintenanceMonthly: number,
  homeValue: number
): number {
  const monthlyTaxes: number = ((propertyTaxesYearly / 100) * homeValue) / 12;
  const monthlyInsurance: number =
    ((homeInsuranceYearly / 100) * homeValue) / 12;
  return monthlyTaxes + monthlyInsurance + maintenanceMonthly;
}

interface MonthData {
  month: number;
  principal: number;
  interest: number;
  charges: number;
  total_payment: number;
  balance: number;
  loan_paid_percentage: number;
}

interface Schedule {
  [year: number]: {
    year: number;
    monthly_emi_breakdown: MonthData[];
    paid_this_year?: {
      principal: number;
      interest: number;
      charges: number;
      total_payment: number;
      balance: number;
      loan_paid_percentage: number;
    };
  };
}

function generatePaymentSchedule(
  loanAmount: number,
  interestRate: number,
  loanTenure: number,
  monthlyCharges: number,
  startMonth: number,
  startYear: number
): Schedule {
  const schedule: Schedule = {};
  const monthlyInterestRate: number = interestRate / 12 / 100;
  const numberOfPayments: number = loanTenure;
  const emi: number =
    (loanAmount *
      monthlyInterestRate *
      Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
    (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

  let totalPrincipal: number = 0;
  let totalInterest: number = 0;
  let totalPayment: number = 0;
  let balance: number = loanAmount;

  let currentMonth: number = startMonth;
  let currentYear: number = startYear;

  for (let i: number = 0; i < numberOfPayments; i++) {
    const interest: number = balance * monthlyInterestRate;
    const principal: number = emi - interest;

    balance -= principal;
    totalPrincipal += principal;
    totalInterest += interest;
    totalPayment += emi + monthlyCharges;

    const monthData: MonthData = {
      month: currentMonth,
      principal: principal,
      interest: interest,
      charges: monthlyCharges,
      total_payment: emi + monthlyCharges,
      balance: balance,
      loan_paid_percentage: (totalPrincipal / loanAmount) * 100,
    };

    if (!schedule[currentYear]) {
      schedule[currentYear] = { year: currentYear, monthly_emi_breakdown: [] };
    }

    schedule[currentYear].monthly_emi_breakdown.push(monthData);

    currentMonth++;
    if (currentMonth > 12) {
      currentMonth = 1;
      currentYear++;
    }
  }

  // Adding yearly summaries
  for (const year in schedule) {
    const data: MonthData[] = schedule[year].monthly_emi_breakdown;
    const yearlyPrincipal: number = data.reduce(
      (sum, item) => sum + item.principal,
      0
    );
    const yearlyInterest: number = data.reduce(
      (sum, item) => sum + item.interest,
      0
    );
    const yearlyCharges: number = data.reduce(
      (sum, item) => sum + item.charges,
      0
    );
    const yearlyTotalPayment: number = data.reduce(
      (sum, item) => sum + item.total_payment,
      0
    );
    const lastMonthData: MonthData = data[data.length - 1];

    schedule[year].paid_this_year = {
      principal: yearlyPrincipal,
      interest: yearlyInterest,
      charges: yearlyCharges,
      total_payment: yearlyTotalPayment,
      balance: lastMonthData.balance,
      loan_paid_percentage: lastMonthData.loan_paid_percentage,
    };
  }

  return schedule;
}

export { calculateEMI, monthlyCharges, generatePaymentSchedule };
export type { Schedule, MonthData };