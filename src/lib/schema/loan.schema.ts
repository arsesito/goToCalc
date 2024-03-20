import * as z from "zod";

const DEFAULT_LOAN_DETAILS = {
  homeValue: 20_00_000,
  loanAmount: 20_00_000,
  downPayment: 0,
  interestRate: 9.5,
  loanTerm: 0,
  loanFee: 0,
  oneTimeExpenses: 0,
  startDateTime: "",
};

const SchemaLoan = z
  .object({
    loanDetails: z.object({
      homeValue: z.number().int().positive(),
      loanAmount: z.number().int().positive(),
      downPayment: z.number().int(),
      // float value or number
      interestRate: z.string().regex(/^\d+(\.\d+)?$/),
      loanTerm: z.number().int().positive(),
      loanFee: z.number().int(),
      oneTimeExpenses: z.number().int(),
      startDateTime: z.string().regex(/^\d{4}-\d{2}$/),
    }),
    extraExpenses: z.object({
      propertyTax: z.number().int(),
      homeInsurance: z.number().int(),
      maintanance: z.number().int(),
      loanInsurance: z.number().int(),
    }),
  })
  .refine((data) => data.loanDetails.loanAmount <= data.loanDetails.homeValue, {
    message: "Loan amount should be less than home value",
    path: ["loanDetails.loanAmount"],
  });

type TypeSchemaLoan = z.infer<typeof SchemaLoan>;

export { SchemaLoan };
export type { TypeSchemaLoan };
