type PerYearData = {
  year: number;
  expectedAmount: number;
  totalInvested: number;
  totalGain: number;
  initialInvestment: number;
  interestRate: number;
};

export function calculate(
  investmentAmount: number,
  investmentPeriodYears: number,
  annualInterestRate: number
) {
  const monthlyInvestment = investmentAmount;
  const totalInvestmentPeriodYears = investmentPeriodYears;
  const annualReturns = annualInterestRate;

  const expectedFutureValue = sipCalculator(
    monthlyInvestment,
    totalInvestmentPeriodYears,
    annualReturns
  );
  const periods = [5, 8, 10, 12, 15, 18];
  const totalInvested = monthlyInvestment * totalInvestmentPeriodYears * 12;
  const totalGain = expectedFutureValue - totalInvested;

  const totalInvestmentPercent = (totalInvested * 100) / expectedFutureValue;
  const gainPercent = (totalGain * 100) / expectedFutureValue;

  let perYearData: PerYearData[] = [];
  periods.forEach((eachPeriod) => {
    const periodFutureValue = sipCalculator(
      monthlyInvestment,
      eachPeriod,
      annualReturns
    );
    const periodTotalInvested = monthlyInvestment * eachPeriod * 12;
    const periodTotalGain = periodFutureValue - periodTotalInvested;

    const yearData: PerYearData = {
      year: eachPeriod,
      expectedAmount: periodFutureValue,
      totalInvested: periodTotalInvested,
      totalGain: periodTotalGain,
      initialInvestment: monthlyInvestment,
      interestRate: annualReturns,
    };

    perYearData.push(yearData);
  });

  return {
    totalInvestmentPercent,
    gainPercent,
    expectedAmount: expectedFutureValue,
    totalInvested,
    totalGain,
    perYearData,
  };
}

function sipCalculator(
  monthlyInvestment: number,
  investmentPeriodYears: number,
  annualInterestRate: number
) {
  const monthlyInterestRate = annualInterestRate / 12 / 100;
  const totalMonths = investmentPeriodYears * 12;

  return (
    monthlyInvestment *
    ((Math.pow(1 + monthlyInterestRate, totalMonths) - 1) /
      monthlyInterestRate) *
    (1 + monthlyInterestRate)
  );
}
