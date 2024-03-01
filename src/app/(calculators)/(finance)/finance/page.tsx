import Link from "next/link";
import FitnessCalculators from "@/lib/fit";

const financeCalculators = [
  {
    category: "Finance Calculators",
    calculators: [
      { title: "EMI Calculator", link: "/finance/emi" },
      { title: "SIP Calculator", link: "/finance/sip" },
      { title: "Home Loan Calculator", link: "/finance/home-loan" },
      { title: "Car Loan Calculator", link: "/finance/car-loan" },
      { title: "Personal Loan Calculator", link: "/finance/personal-loan" },
      { title: "Education Loan Calculator", link: "/finance/education-loan" },
      { title: "Gold Loan Calculator", link: "/finance/gold-loan" },
      {
        title: "Recurring Deposit Calculator",
        link: "/finance/recurring-deposit",
      },
      { title: "Fixed Deposit Calculator", link: "/finance/fixed-deposit" },
      { title: "PPF Calculator", link: "/finance/ppf" },
      { title: "NSC Calculator", link: "/finance/nsc" },
      { title: "KVP Calculator", link: "/finance/kvp" },
      { title: "SSY Calculator", link: "/finance/ssy" },
      { title: "SCSS Calculator", link: "/finance/scss" },
      { title: "EPF Calculator", link: "/finance/epf" },
      { title: "NPS Calculator", link: "/finance/nps" },
      { title: "Gratuity Calculator", link: "/finance/gratuity" },
      { title: "GST Calculator", link: "/finance/gst" },
      { title: "VAT Calculator", link: "/finance/vat" },
      { title: "TDS Calculator", link: "/finance/tds" },
      { title: "CAGR Calculator", link: "/finance/cagr" },
      { title: "IRR Calculator", link: "/finance/irr" },
      { title: "XIRR Calculator", link: "/finance/xirr" },
      { title: "NPV Calculator", link: "/finance/npv" },
      { title: "PMT Calculator", link: "/finance/pmt" },
      {
        title: "PPF Withdrawal Calculator",
        link: "/finance/ppf-withdrawal",
      },
      { title: "Sukanya Samriddhi Yojana Calculator", link: "/finance/ssy" },
      { title: "SCSS Withdrawal Calculator", link: "/finance/scss-withdrawal" },
      { title: "EPF Withdrawal Calculator", link: "/finance/epf-withdrawal" },
      { title: "NPS Withdrawal Calculator", link: "/finance/nps-withdrawal" },
      {
        title: "Gratuity Withdrawal Calculator",
        link: "/finance/gratuity-withdrawal",
      },
      { title: "GST Reverse Calculator", link: "/finance/gst-reverse" },
      { title: "VAT Reverse Calculator", link: "/finance/vat-reverse" },
      { title: "TDS Reverse Calculator", link: "/finance/tds-reverse" },
      { title: "CAGR Reverse Calculator", link: "/finance/cagr-reverse" },
      { title: "IRR Reverse Calculator", link: "/finance/irr-reverse" },
      { title: "XIRR Reverse Calculator", link: "/finance/xirr-reverse" },
      { title: "NPV Reverse Calculator", link: "/finance/npv-reverse" },
      { title: "PMT Reverse Calculator", link: "/finance/pmt-reverse" },
    ],
  },
];

const itemTypes = [...financeCalculators];

// You can now use these arrays as needed in your application.

export default function Home() {
  const myCalorieNeeds = FitnessCalculators.MET({
    activityType: "yoga",
    durationInMinutes: 60,
  });

  console.log(myCalorieNeeds);

  return (
    <>
      <div className="py-16 px-8 bg-white w-full">
        <h3 className="text-2xl lg:text-3xl max-w-2xl mx-auto text-balance font-bold font-display tracking-tight text-primary-800 mb-4 text-center hover:underline">
          <a href="/" className="tracking-wide">
            Simplify calculations with easy-to-use tools!
          </a>
        </h3>
        <div className="max-w-screen-lg mx-auto w-full bg-white rounded-lg flex flex-col divide-y divide-slate-300 my-8">
          {itemTypes.map((category) => (
            <div key={category.category} className="py-8 md:p-8">
              <h3 className="font-display text-2xl font-semibold pb-2 text-primary-900">
                {category.category}
              </h3>
              <div className="pt-8 grid gap-x-4 gap-y-4 grid-rows-auto xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center justify-center">
                {category.calculators.map((item) => (
                  <Link
                    key={item.title}
                    className="rounded-md p-4 border-slate-300 text-center w-full border flex h-full items-center text-md text-slate-700 group hover:bg-rose-50 transition-colors hover:text-primary-700"
                    href={item.link}
                    title={`${category.category} ${item.title.split(" ")[2]}`}
                  >
                    <div className="font-medium text-center w-full font-cal">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
