import React, { Suspense } from "react";
import AgeCalculatorForm from "./form";

const AgeCalculator = () => {
  return (
    <Suspense>
      <AgeCalculatorForm />
    </Suspense>
  );
};

export default AgeCalculator;
