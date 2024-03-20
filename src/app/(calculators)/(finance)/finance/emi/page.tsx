import CardCategory from "@/components/card-category";
import { routes } from "@/config/routes";
import { getBanks } from "@/lib/banks";
import placeholderImage from "@/public/icons/saving-placeholder.svg";
import { Metadata } from "next";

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
    icon: `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA3LjY4IDcuNjgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgYXJpYS1oaWRkZW49InRydWUiIGNsYXNzPSJpY29uaWZ5IGljb25pZnktLW5vdG8iPjxwYXRoIGQ9Ik0zLjg3OC4yM0MzLjc3OC4yNDIuNjU1IDIuMzM2LjYzNyAyLjRzLS4wMjUuNzMxLS4wMjUuNzMxbC40MDMuMTI4LjAwMi41My4yMTUuNDQxdjEuODY0bC0uMTYxLjM1MS0uNDQxLjEzdi4zMTZsLS4zNDYuMTA1LjAwNS4zMTZjMCAuMDQ1LjAxNS4xNC4xOTYuMTRsNi44MzktLjAzMWMuMDY3IDAgLjEzNi0uMDEzLjEzOS0uMTMzUzcuNDU5IDcgNy40NTkgN2wtLjMzNS0uMTY2LS4wMDEtLjI2NS0uNTQ1LS4xNjgtLjEzMS0uMzcyLjAwMi0xLjc1My4yMDktLjQ0LjA2My0uMTE5di0uNDc0bC4zNTEtLjEzM3MuMDA3LS42ODYtLjAwNC0uNzA2QzcuMDU5IDIuMzg1IDMuOTYxLjIxOCAzLjg3OC4yMjgiIGZpbGw9IiNjZGRmZWUiLz48cGF0aCBkPSJNLjkyIDIuNTM5Yy0uMDE5LjA0Ni0uMDIzLjM4Ny0uMDA3LjQwNHM1LjgxNi4wMDggNS44MzYtLjAwOC4wMjMtLjM4Ni4wMTMtLjQwOS0xLjY0NC0xLjE0LTEuNjQ0LTEuMTRsLTIuNTI4LjAxM0MyLjU4OSAxLjM5OS45MyAyLjUxMi45MiAyLjU0TS4yODQgNi45OThjLS4wMDUtLjAxMyAwLS4wNzYgMC0uMTAxcy4wMjQtLjA1NC4wNzgtLjA1NCA2LjkwOC0uMDEgNi45NDItLjAwOGMuMDg1LjAwMy4xNDIuMDIxLjE1LjA3NXMuMDA1LjA5My4wMDUuMDkzem02LjgzOS0uNDI2TC42MyA2LjU3N2wuMDAyLS4wODljMC0uMDIyLjAxMi0uMDYuMDg5LS4wNmw2LjI4OC0uMDIzYy4wNTMgMCAuMTEuMDI1LjExOC4wNjFzLS4wMDQuMTA3LS4wMDQuMTA3bS0uNjI4LS40MDItLjA0OC0uMTRMMS4yMyA2LjAzbC0uMDM5LjE1N3pNMS4xNzEgNC4xMDNsNS4zNTYuMDE5LS4wNzcuMTU3LTUuMjE3LjAyem0tLjExNy0uMjIxcy0uMDQ3LS4wMzQtLjA1NS0uMDc5LjAxMy0uMDcxLjAxMy0uMDcxbDUuNzEtLjAxM3MuMDIyLjA0NC4wMDMuMDc2LS4wNzEuMDYxLS4wNzEuMDYxem0tLjQ0Mi0uNzUxIDYuNDYtLjAxOXMuMDA0LjA2MiAwIC4wODgtLjAzNy4wNDktLjEyMy4wNDloLS4wODZsLTYuMTE1LjAzYy0uMDY4IDAtLjExNS0uMDM3LS4xMjctLjA2Ny0uMDA3LS4wMi0uMDEtLjA4LS4wMS0uMDgiIGZpbGw9IiM5NGFkYmMiLz48cGF0aCBmaWxsPSIjNjU3NTgyIiBkPSJtMS4wODEgMi43MDIgMS4zNTktLjkxNy4wOTEuOTM1em00LjE3Mi0uOTQ4IDEuMzYxLjk2SDUuMjE2eiIvPjxwYXRoIGZpbGw9IiM1NDYzNmUiIGQ9Im0yLjAwNSAzLjg3OC4yMjQtLjAwMS4xNzUuNDIxLS4wMTYgMS43MzItLjE0Ni4zOTItLjI2LjAwMS0uMTQzLS4zOTEtLjAwNy0xLjczOHptMS4xOTItLjAwNi0uMjIzLjQxNi4wMTcgMS43NDEuMTMyLjM4OSAxLjQ1NC0uMDA2LjEzMS0uMzgzLjAwNC0xLjc0NS0uMTctLjQxOXptMi4yODYtLjAxMS4xOTctLjAwMS4xNzUuNDIxLS4wMDEgMS43NS0uMTAxLjM3OS0uMzI5LjAwMS0uMTAxLS4zOC0uMDA4LTEuNzQ4eiIvPjxwYXRoIGZpbGw9IiM2YmE0YWUiIGQ9Ik0zLjI3NyA2LjQxOFY1LjA4M2wxLjE3MS4wMTEuMDAyIDEuMzJ6Ii8+PHBhdGggZmlsbD0iI2E1ZDBkNyIgZD0ibTMuNzk2IDUuMDIzLS4wMDEgMS4zOTQuMTIxLS4wMDFWNS4wNDN6Ii8+PHBhdGggZD0iTTMuMjc3IDUuMTQ3di0uMzM1aDEuMTcxdi4zMzVzLTEuMTYxLS4wMS0xLjE3MSAwIiBmaWxsPSIjOTVhY2JjIi8+PHBhdGggZD0iTTMuMjc3IDQuODEyaDEuMTcxcy4wMDUtLjEwNC0uMTA0LS4xMTUtLjkwNy0uMDAyLS45NzQgMGMtLjEuMDAzLS4wOTQuMTE1LS4wOTQuMTE1IiBmaWxsPSIjY2NkZWVkIi8+PHBhdGggZD0iTTMuODYzLjY2N2MtLjg2OS4wMDUtMS41NTguNjkzLTEuNTI4IDEuNTYycy44MjcgMS40ODEgMS41MjggMS40NzVjLjczNi0uMDA1IDEuNTExLS41MzIgMS41NDYtMS40OC4wMzUtLjk0Ny0uNzYzLTEuNTYzLTEuNTQ2LTEuNTU4IiBmaWxsPSIjY2RkZmVlIi8+PHBhdGggZD0iTTMuODY5Ljg3NWExLjI5NyAxLjI5NyAwIDAgMC0xLjI4NiAxLjM1OWMuMDI0Ljc1Ny42NjUgMS4yMzcgMS4yNTIgMS4yNDMuNjc3LjAwNiAxLjMwMS0uNDM3IDEuMzMtMS4yNjJTNC41MjUuODcxIDMuODY5Ljg3NSIgZmlsbD0iIzk0YWRiYyIvPjxwYXRoIGQ9Ik0zLjY1OSAxLjI5OHMtLjAxMy0uMjMyLjAwMy0uMjUxLjA4Mi0uMDIuMjEtLjAyLjE4MSAwIC4yLjAxNi4wMS4yNjkuMDEuMjY5LjE3NC4wNjUuMjgzLjE0OWMuMTE1LjA4OS4xOTcuMjA3LjE5MS4yMjdzLS4yMzYuMjItLjI2OS4yMTQtLjIyLS4yMjYtLjQ0My0uMjRjLS4zNTUtLjAyMy0uMzUyLjI1My0uMTMxLjMyOXMuOTE0LjEzNi44ODcuNjg4Yy0uMDIzLjQ2NS0uNDkzLjQ5OC0uNDkzLjQ5OHMuMDEzLjE3NCAwIC4xODQtLjQyNy4wMTYtLjQ0LS4wMDMtLjAwMy0uMTk3LS4wMDMtLjE5Ny0uMTg0LS4wMzYtLjMzNS0uMTM4LS4yNi0uMjM2LS4yNjMtLjI1M2MtLjAwMy0uMDE2LjI2Ni0uMjQzLjI4Ni0uMjVzLjI5My4yNjMuNTUyLjI4NmMuMjYzLjAyMy4zNzQtLjIzNi4wMS0uMzQ4cy0uNzk4LS4yMDctLjc3OC0uNjY0Yy4wMi0uNDY0LjUyMy0uNDk2LjUyMy0uNDk2IiBmaWxsPSIjMDI0ZmFjIi8+PC9zdmc+`,
    calculators: banks,
  },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://gotocalc.com/"),
  title: `All Banks EMI Calculators Online`,
  description: `Calculate EMI for all banks online. Use our EMI calculator to calculate the monthly EMI for your loan amount.`,
  alternates: {
    canonical: routes.archives.finance_emi,
  },
};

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
            <CardCategory
              category={category}
              key={category.category}
              isRandomHue={true}
            />
          ))}
        </div>
      </div>
    </>
  );
}
