import Link from "next/link";
import React from "react";

const Terms = () => {
  return (
    <div className="prose mx-auto py-16 prose-p:font-sans">
      <div className="hero-title">
        <h1 className="title">Terms and conditions</h1>
      </div>
      <div className="normal-wrapper">
        <article className="body">
          <h2>Definitions</h2>
          <p>
            &ldquo;GoToCalc&ldquo;, &ldquo;us&ldquo; or &ldquo;we&ldquo; refer
            to the owner of this service.
          </p>
          <p>
            &ldquo;you&ldquo;, &ldquo;the customer&ldquo; refer to you, a user
            of this service.
          </p>
          <p>
            &ldquo;software&ldquo;, &ldquo;service&ldquo; or
            &ldquo;services&ldquo; refer to the data processing, conversion,
            calculation and migration services that we offer.
          </p>
          <h2>Data protection &amp; privacy</h2>
          <p>
            By agreeing to these terms, you also agree to our{" "}
            <Link href="/help/privacy-policy">Privacy Policy</Link>.
          </p>
          <p>You may not upload or process:</p>
          <ul>
            <li>Data that contains personal identifiable information</li>
            <li>
              Data that does not belong to you or don&apos;t have consent to
              process
            </li>
          </ul>
          <h2>Usage allowance</h2>

          <p>
            Gotocalc.com is a free service, we do not charge for usage. However,
            we reserve the right to limit the number of requests you can make to
            our service. Although we do not currently enforce any limits.
          </p>
          <h2>Warranty</h2>
          <p>
            The customer agrees that our software is never free from defects or
            bugs, we provide no warranty that the software is free of errors.
          </p>
          <h2>Support</h2>
          <p>As a free service, we do not offer any support to users.</p>
          <h2>Questions and contact</h2>
          <p>
            If you have any questions, please email{" "}
            <Link href="mailto:hello@gotocalc.com">hello@gotocalc.com</Link>, we
            will respond within 7 business days.
          </p>
        </article>
      </div>
    </div>
  );
};

export default Terms;
