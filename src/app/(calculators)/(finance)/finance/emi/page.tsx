import CardCategory from "@/components/card-category";
import { routes } from "@/config/routes";
import { getBanks } from "@/lib/banks";
import placeholderImage from "@/public/icons/saving-placeholder.svg";

type s = {
  category: string;
  route: string;
  icon: any;
  calculators: {
    label: string;
    route: string;
  }[];
};

const banks = getBanks
  .map((bank) => {
    return {
      label: bank.name,
      route: `${routes.archives.finance_emi}/${bank.slug}`,
    };
  })
  .sort((a, b) => a.label.localeCompare(b.label));

const itemTypes: s[] = [
  {
    category: "All bank EMI calculators",
    route: "emi-calculators",
    icon: placeholderImage,
    calculators: banks,
  },
];

export default function FinanceArchivePage() {
  return (
    <>
      <div className="py-16 px-8 bg-white w-full max-w-screen-xl mx-auto">
        <h3 className="text-2xl lg:text-3xl max-w-2xl mx-auto text-balance font-bold font-display tracking-tight text-primary-800 mb-4 text-center hover:underline">
          <a href="/" className="tracking-wide">
            Simplify calculations with easy-to-use tools!
          </a>
        </h3>
        <div className="mx-auto w-full space-y-4 md:space-y-16 bg-white rounded-lg flex flex-col my-8">
          {itemTypes.map((category) => (
            <CardCategory category={category} key={category.category} />
          ))}
        </div>
      </div>
    </>
  );
}
