// "use client";
import Image from "next/image";
import React from "react";
import { Icons } from "./icons";
import MenuToggle from "./menu-toggle";

export const SiteHeader = () => {
  return (
    <header className="w-full bg-rose-900 text-rose-100 z-10 shadow-sm">
      <div className="px-1">
        <div className="py-1 mx-auto w-full">
          <nav className="flex flex-wrap items-center justify-between">
            <div className="relative w-full flex flex-wrap items-center justify-between">
              <div className="w-full flex items-center justify-between md:w-auto md:static md:block md:justify-start">
                <div className="flex items-center w-full">
                  <a
                    className="inline-grid w-auto h-4--"
                    href="/"
                    id="site-text-logo"
                    role="link"
                  >
                    <span className="leading-none place-self-center flex gap-0.5">
                      <Icons.SiteSymbol
                        className="h-5 w-5 text-rose-50"
                        aria-label="Site logo symbol"
                      />
                      <span className="">GoToCalc</span>
                    </span>
                  </a>
                  <div id="header-detail" />
                </div>
                <MenuToggle />
                {/* <button
                  className="ml-auto text-white cursor-pointer text-2xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block md:hidden outline-none focus:outline-none"
                  type="button"
                  id="navbar-toggle"
                  aria-label="Toggle navigation"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={24}
                    height={24}
                  >
                    <path fill="none" d="M0 0h24v24H0z" />
                    <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z" />
                  </svg>
                </button> */}
              </div>
              <div
                id="navbar"
                className="md:flex md:flex-grow items-center hidden pt-6 md:pt-0"
              >
                <ul className="flex flex-col md:flex-row list-none md:ml-auto">
                  <li>
                    <a
                      className="px-1 py-3 md:py-2 md:px-4 flex items-center font-medium leading-snug hover:text-white"
                      href="/health"
                    >
                      Health Calculators
                    </a>
                  </li>
                  <li>
                    <a
                      className="px-1 py-3 md:py-2 md:px-4 flex items-center font-medium leading-snug hover:text-white"
                      href="/age-calculator"
                    >
                      Check your age
                    </a>
                  </li>
                  <li>
                    <a
                      className="px-1 py-3 md:py-2 md:px-4 flex items-center font-medium leading-snug hover:text-white"
                      href="/sitemap.xml"
                    >
                      Sitemap
                    </a>
                  </li>
                  {/* <li>
                    <a
                      className="px-1 py-3 md:py-2 md:px-4 flex items-center font-medium leading-snug hover:text-white"
                      href="/pricing"
                    >
                      Pricing
                    </a>
                  </li> */}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
