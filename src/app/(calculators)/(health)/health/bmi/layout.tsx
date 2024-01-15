import React from "react";
import { faqData } from "../faq";
import Script from "next/script";

const BMIRootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData,
          }),
        }}
        id="faq-schema"
        strategy="beforeInteractive"
      ></Script>
      {children}
    </>
  );
};

export default BMIRootLayout;
