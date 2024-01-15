import Link from "next/link";
import React from "react";

const SiteFooter = () => {
  return (
    <footer className="bg-rose-900 text-rose-100 fullscreen-hide" id="footer">
      <div className="max-w-screen-lg w-full px-4 mx-auto py-12 flex flex-col items-center">
        <div
          className="flex flex-col md:flex-row gap-y-4 gap-x-6 pb-8 w-full justify-center items-center"
          id="footer-links"
        >
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>
          <Link href="/help/faq" className="hover:text-white">
            FAQs
          </Link>
          <Link href="/docs" className="hover:text-white">
            API documentation
          </Link>
          <Link href="/help/terms-and-conditions" className="hover:text-white">
            Terms and Conditions
          </Link>
          <Link href="/help/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
        </div>
        <div id="copyright">
          <p>
            &copy; 2024 <Link href="/">GoToCalc.com</Link>, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
