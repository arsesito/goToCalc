import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Age Calculator - Next Birthday & Total Age",
  description:
    "Calculate your age and next birthday accurately based on your birth date, time and timezone.",
};

const UnitLayout = ({ children }: { children: React.ReactNode }) => {
  return children;
};

export default UnitLayout;
