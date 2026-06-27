import React, { useState, useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  duration?: number; // duration in ms
  prefix?: string;
  id?: string;
}

export default function AnimatedCounter({ value, duration = 500, prefix = "AED ", id }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const startValueRef = useRef(displayValue);
  const targetValueRef = useRef(value);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    // Keep reference of current displayed state as the new dynamic starting point
    startValueRef.current = displayValue;
    targetValueRef.current = value;
    startTimeRef.current = null;

    let animFrame: number;

    const tick = (time: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = time;
      }

      const elapsed = time - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic Out Easing Function
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      const current = Math.round(
        startValueRef.current + (targetValueRef.current - startValueRef.current) * easeOutCubic
      );

      setDisplayValue(current);

      if (progress < 1) {
        animFrame = requestAnimationFrame(tick);
      } else {
        setDisplayValue(targetValueRef.current);
      }
    };

    animFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame);
  }, [value, duration]);

  return (
    <span id={id} className="font-tabular-nums">
      {prefix}
      {displayValue.toLocaleString()}
    </span>
  );
}
