// /components/NextBreadcrumb.tsx
"use client";

import React, { ReactNode, useEffect } from "react";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { SlashIcon } from "@radix-ui/react-icons";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AnimatePresence, motion } from "framer-motion";

type TBreadCrumbProps = {
  homeElement: ReactNode;
  separator: ReactNode;
  containerClasses?: string;
  listClasses?: string;
  activeClasses?: string;
  capitalizeLinks?: boolean;
};

const WHITELISTED_WORDS = ["emi", "fd", "rd", "ppf", "nps", "scss"];

const BreadcrumbTree = ({
  homeElement,
  separator,
  containerClasses,
  listClasses,
  activeClasses,
  capitalizeLinks,
}: TBreadCrumbProps) => {
  const paths = usePathname();
  const pathNames = paths.split("/").filter((path) => path);

  const [isMounted, setIsMounted] = React.useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <AnimatePresence mode="wait">
      {isMounted && paths !== "/" && (
        <motion.section
          className="mx-auto max-w-7xl py-4 px-4 lg:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              {pathNames.length > 0 && (
                <BreadcrumbSeparator>
                  <SlashIcon />
                </BreadcrumbSeparator>
              )}

              {pathNames.map((link, index) => {
                let href = `/${pathNames.slice(0, index + 1).join("/")}`;
                // let itemClasses =
                //   paths === href ? `${listClasses} ${activeClasses}` : listClasses;
                let itemLink = capitalizeLinks
                  ? link[0].toUpperCase() + link.slice(1, link.length)
                  : link;

                // capitalize the first letter of each word
                itemLink = itemLink.replace(/-/g, " ");
                // suppose a word is "emi" then it will be "EMI"
                itemLink = itemLink
                  .split(" ")
                  .map((word) => word[0].toUpperCase() + word.slice(1))
                  .join(" ");

                // if the word is in the WHITELISTED_WORDS then it will be in uppercase
                itemLink = WHITELISTED_WORDS.includes(link)
                  ? itemLink.toUpperCase()
                  : itemLink;

                return (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      <React.Fragment key={index}>
                        {paths === href ? (
                          <BreadcrumbPage>{itemLink}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink href={href} asChild>
                            <Link href={href}>{itemLink}</Link>
                          </BreadcrumbLink>
                        )}

                        {pathNames.length !== index + 1 && (
                          <BreadcrumbSeparator>
                            <SlashIcon />
                          </BreadcrumbSeparator>
                        )}
                      </React.Fragment>
                    </BreadcrumbItem>
                  </React.Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default BreadcrumbTree;
