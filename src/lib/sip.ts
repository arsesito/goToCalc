type PerYearData = {
  year: number;
  expectedAmount: number;
  totalInvested: number;
  totalGain: number;
  initialInvestment: number;
  interestRate: number;
};

export function calculate(
  investment_amount: number,
  investment_period: number,
  annual_returns: number
) {
  const amount = investment_amount;
  const period = investment_period;
  const annualReturns = annual_returns;

  const sip = sipCalculator(amount, period, annualReturns);
  const periods = [5, 8, 10, 12, 15, 18];
  const totalInvested = amount * period * 12;
  const gain = sip - totalInvested;

  const totalInvestmentPercent = (totalInvested * 100) / sip;
  const gainPercent = (gain * 100) / sip;

  const expectedAmount = sip;

  let perYearData: PerYearData[] = [];
  for (let i = 0; i < periods.length; i++) {
    const period = periods[i];
    const sip = sipCalculator(amount, period, annualReturns);

    const yearData = {
      year: period,
      expectedAmount: sip,
      totalInvested: amount * period * 12,
      totalGain: sip - amount * period * 12,
      initialInvestment: amount,
      interestRate: annualReturns,
    } satisfies PerYearData;

    perYearData.push(yearData);
  }

  return {
    totalInvestmentPercent,
    gainPercent,
    expectedAmount,
    totalInvested,
    totalGain: gain,
    perYearData,
  };
}

function sipCalculator(
  investmentAmount: number,
  investmentPeriodYears: number,
  annualReturns: number
) {
  const monthlyReturns = annualReturns / 12 / 100;
  const totalMonths = investmentPeriodYears * 12;

  return (
    investmentAmount *
    ((Math.pow(1 + monthlyReturns, totalMonths) - 1) / monthlyReturns) *
    (1 + monthlyReturns)
  );
}
