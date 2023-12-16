const calculateFixedPayment = (
  balance: number,
  interestRate: number,
  payoffMonths: number
): number => {
  const monthlyInterestRate = interestRate / 12;
  const monthlyPayment =
    balance *
    (monthlyInterestRate /
      (1 - Math.pow(1 + monthlyInterestRate, -payoffMonths)));
  return monthlyPayment;
};

const getYearsMonths = (months: number): string => {
  let result = `${Math.floor(months / 12)} years`;
  if (months % 12 > 0) {
    result += ` ${months % 12} months`;
  }
  return result;
};

export function currencyFormat(number: number) {
  return number.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
