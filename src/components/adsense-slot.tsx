"use client";
import { useEffect } from "react";

const AdSense = ({ adSlot }: { adSlot: string }) => {
  useEffect(() => {
    if (window) {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push(
        {}
      );
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-4534980673139209" // Replace with your publisher ID
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  );
};

export default AdSense;
