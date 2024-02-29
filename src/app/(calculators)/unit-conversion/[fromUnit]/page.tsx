import { Unit, conversionFactors } from "@/lib/unit";
import { notFound } from "next/navigation";

const FromUnitPage = () => notFound();

export default FromUnitPage;


export async function generateStaticParams() {
  const units = await Promise.resolve(Object.keys(conversionFactors));
  return units.map((key) => ({
    fromUnit: key as Unit,
  }));
}
