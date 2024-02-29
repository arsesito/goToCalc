"use client";
import { useEffect } from "react";
declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

const AdSense = ({ adSlot }: { adSlot: string }) => {
  useEffect(() => {
    if (window) {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-4534980673139209"
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  );
};

export default AdSense;
