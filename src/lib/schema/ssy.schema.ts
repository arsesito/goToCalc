import * as z from "zod";

const INTEREST_RATES = [
  {
    period: { start: new Date(2014, 11, 3), end: new Date(2015, 2, 31) },
    rate: 9.1,
  },
  {
    period: { start: new Date(2015, 3, 1), end: new Date(2016, 2, 31) },
    rate: 9.2,
  },
  {
    period: { start: new Date(2016, 3, 1), end: new Date(2016, 8, 30) },
    rate: 8.6,
  },
  {
    period: { start: new Date(2016, 9, 1), end: new Date(2017, 2, 31) },
    rate: 8.5,
  },
  {
    period: { start: new Date(2017, 3, 1), end: new Date(2017, 5, 30) },
    rate: 8.4,
  },
  {
    period: { start: new Date(2017, 6, 1), end: new Date(2017, 11, 31) },
    rate: 8.3,
  },
  {
    period: { start: new Date(2018, 0, 1), end: new Date(2018, 8, 30) },
    rate: 8.1,
  },
  {
    period: { start: new Date(2018, 9, 1), end: new Date(2019, 5, 30) },
    rate: 8.5,
  },
  {
    period: { start: new Date(2019, 6, 1), end: new Date(2020, 2, 31) },
    rate: 8.4,
  },
  {
    period: { start: new Date(2020, 3, 1), end: new Date(2023, 2, 31) },
    rate: 7.6,
  },
  {
    period: { start: new Date(2023, 3, 1), end: new Date(2023, 11, 31) },
    rate: 8.0,
  },
  {
    period: { start: new Date(2024, 0, 1), end: new Date(2024, 2, 31) },
    rate: 8.2,
  },
];

const MOST_RECENT_INTEREST_RATE = INTEREST_RATES[INTEREST_RATES.length - 1];

const SchemaSSY = z.object({
  yearlyContribution: z
    .number()
    .min(250, {
      message: "Minimum yearly contribution is ₹250",
    })
    .int()
    .positive(),
  girlAge: z.number().int().positive(),
  // year
  startPeriod: z.string().regex(/^\d{4}-\d{2}$/),
});

type TypeSchemaSSY = z.infer<typeof SchemaSSY>;

export { SchemaSSY, MOST_RECENT_INTEREST_RATE, INTEREST_RATES };
export type { TypeSchemaSSY };