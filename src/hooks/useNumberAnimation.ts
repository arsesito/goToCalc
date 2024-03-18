import { useState, useEffect } from "react";

const useNumberAnimation = (targetValue: number, duration = 1000) => {
  const [value, setValue] = useState(targetValue);

  useEffect(() => {
    const startTime = Date.now();

    const animate = () => {
      const elapsedTime = Date.now() - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const animatedValue = value + (targetValue - value) * progress;

      setValue(animatedValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);

    // Cleanup function to cancel the animation if the component unmounts
    // or if the effect dependencies change before the animation completes.
    return () => {
      setValue(targetValue); // Ensures the final value is set if the animation is interrupted.
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetValue, duration]); // Removed 'value' from dependencies

  return Math.floor(value);
};

export default useNumberAnimation;
