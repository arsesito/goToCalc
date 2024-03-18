"use client";
import { FC, useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { formatCurrency } from "@/lib/utils";

interface AnimatedNumberProps {
  to: number;
  isCurrency?: boolean;
}

const AnimatedNumber: FC<AnimatedNumberProps> = ({ to, isCurrency = true }) => {
  const [from, setFrom] = useState(to);
  const nodeRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const node = nodeRef.current;

    // Start the animation from the last known value (`from`) to the new value (`to`)
    const controls = animate(from, to, {
      duration: 0.7,
      onUpdate(value) {
        if (node) {
          node.textContent = isCurrency ? formatCurrency(value) : String(value);
        }
      },
    });

    // After the animation is initialized, update `from` to reflect the current `to` value
    // This makes `from` ready for the next animation cycle as the starting point
    setFrom(to);

    return () => {
      controls.stop();
      // In case the component unmounts while animating, ensure we capture the last value
      if (node) {
        const currentValue = parseFloat(node.textContent ?? "0");
        setFrom(currentValue);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);

  return <p ref={nodeRef}>{isCurrency ? formatCurrency(from) : from}</p>;
};


export default AnimatedNumber;