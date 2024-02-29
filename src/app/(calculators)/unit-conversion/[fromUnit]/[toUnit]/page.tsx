import { Unit, conversionFactors } from "@/lib/unit";
import { notFound } from "next/navigation";

const ToUnitPage = () => notFound();

export default ToUnitPage;

export async function generateStaticParams() {
  const units = await Promise.resolve(Object.keys(conversionFactors));
  return units.map((key) => ({
    fromUnit: key as Unit,
  }));
}

