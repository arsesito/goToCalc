import { menuData } from "@/config/menu";
import { routes } from "@/config/routes";
import Link from "next/link";
import React, { FC } from "react";

const SiteFooter = () => {
  return (
    <footer className="bg-rose-900 text-rose-100 fullscreen-hide" id="footer">
      <div className="max-w-screen-lg w-full px-4 mx-auto py-12 flex flex-col items-center">
        <div
          className="flex flex-col md:flex-row gap-y-4 gap-x-6 pb-8 w-full justify-center items-center"
          id="footer-links"
        >
          {menuData.secondary.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.name}
            </NavLink>
          ))}
        </div>
        <div id="copyright">
          <p>
            &copy; 2024 <Link href={routes.homepage}>GoToCalc.com</Link>, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

const NavLink: FC<NavLinkProps> = ({ children, href }) => {
  return (
    <Link href={href} className="hover:text-white">
      {children}
    </Link>
  );
};
