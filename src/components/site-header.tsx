// "use client";
import React from "react";
import MenuToggle from "./menu-toggle";
import Link from "next/link";
import { Icons } from "./icons";
import { menuData } from "@/config/menu";
import { routes } from "@/config/routes";

export const SiteHeader = () => {
  return (
    <header className="w-full bg-rose-900 text-rose-100 z-10 shadow-sm">
      <div className="px-1">
        <div className="mx-auto w-full">
          <nav className="flex flex-wrap items-center justify-between">
            <div className="relative w-full flex flex-wrap items-center justify-between">
              <div className="w-full flex items-center justify-between md:w-auto md:static md:block md:justify-start">
                <div className="flex items-center w-full">
                  <Link
                    className="inline-grid w-auto h-full clickable py-4"
                    href={routes.homepage}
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
                  </Link>
                  <div id="header-detail" />
                </div>
                <MenuToggle />
              </div>
              <div
                id="navbar"
                className="md:flex md:flex-grow items-center hidden pt-6 md:pt-0"
              >
                <ul className="flex flex-col md:flex-row list-none md:ml-auto">
                  {menuData.primary.map((item) => (
                    <NavItem key={item.href} href={item.href}>
                      {item.name}
                    </NavItem>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

const NavItem = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <li>
      <Link
        href={href}
        className="px-1 py-3 md:py-4 md:px-4 flex items-center font-medium leading-snug hover:text-white clickable"
      >
        {children}
      </Link>
    </li>
  );
};
