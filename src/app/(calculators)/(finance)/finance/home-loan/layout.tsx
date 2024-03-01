import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan EMI Calculator - Free Breakdown of mothly EMI",
  description:
    "Calculate your monthly EMI with our free home loan EMI calculator. Get a detailed breakdown of your monthly EMI, interest and principal payments.",
};

const UnitLayout = ({ children }: { children: React.ReactNode }) => {
  return children;
};

export default UnitLayout;
