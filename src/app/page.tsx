import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative py-12 bg-white sm:py-16 lg:py-20 min-h-screen">
      <div
        className="absolute inset-0 bg-zinc-900-"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg id='patternId' width='100%' height='100%' xmlns='http://www.w3.org/2000/svg'><defs><pattern id='a' patternUnits='userSpaceOnUse' width='30' height='30' patternTransform='scale(1) rotate(0)'><rect x='0' y='0' width='100%' height='100%' fill='hsla(0, 0%, 12%, 1)'/><path d='M0 22.5h30v15H0zm15-15h30v15H15m-30-15h30v15h-30zm15-15h30v15H0z'  stroke-width='0.5' stroke='hsla(259, 0%, 21%, 1)' fill='none'/></pattern></defs><rect width='800%' height='800%' transform='translate(-60,0)' fill='url(%23a)'/></svg>")`,
        }}
      >
        {/* <img
          className="object-cover object-right w-full h-full lg:object-center"
          src="https://cdn.rareblocks.xyz/collection/clarity-ecommerce/images/hero/5/background.png"
          alt=""
        /> */}
      </div>

      <div className="absolute inset-0 bg-neutral-900 bg-opacity-40"></div>

      <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-lg mx-auto text-center xl:max-w-2xl">
          <h1 className="text-3xl font-bold text-white sm:text-4xl xl:text-5xl">
            {/* Calculation Tools Search Area */}
            25+ Calculators
          </h1>
          <p className="max-w-lg mx-auto mt-6 text-base font-normal leading-7 text-gray-300">
            Search from a wide range of calculuation tools to calculate your
            needs for your next project.
          </p>

          <form action="#" className="max-w-xl mx-auto mt-10">
            <div>
              <label className="sr-only">Search</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>

                <Input
                  type="text"
                  placeholder="Try SIP, BMI, or Concrete"
                  className="block w-full py-3 pl-10 pr-4 rounded-b-none text-base font-normal leading-7 bg-white  border-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 text-neutral-700"
                />
              </div>
            </div>

            <div>
              <Button
                type="submit"
                className="inline-flex bg-primary rounded-t-none items-center justify-center w-full px-6 py-4 text-sm font-bold tracking-widest text-white uppercase transition-all duration-200 border border-transparent focus:outline-none focus:ring-0"
              >
                Search now
              </Button>
            </div>
          </form>

          <div className="grid max-w-md grid-cols-2 mx-auto mt-8 md:mt-16 lg:mt-24 xl:mt-32 gap-x-6 grid-col-2">
            <div>
              <p className="text-4xl font-bold text-white">38,942</p>
              <p className="mt-2 text-sm font-medium text-gray-300">
                Order Delivered
              </p>
            </div>

            <div>
              <p className="text-4xl font-bold text-white">14,344</p>
              <p className="mt-2 text-sm font-medium text-gray-300">
                Registered Customers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
