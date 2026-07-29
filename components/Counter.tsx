"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

export default function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 60 });
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (!ref.current) return;
      ref.current.textContent = isDecimal ? latest.toFixed(1) : Math.floor(latest).toString();
    });
  }, [springValue, isDecimal]);

  return (
    <motion.span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </motion.span>
  );
}
