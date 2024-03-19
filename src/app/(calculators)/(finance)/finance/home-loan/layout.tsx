import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Loan EMI calculator with Repayment & Taxes",
  description:
    "Calculate your home loan EMI, repayment schedule, and taxes with our home loan calculator. Get a complete breakdown of your home loan with our calculator.",
};

const LoanLayout = ({ children }: { children: React.ReactNode }) => {
  return children;
};

export default LoanLayout;
