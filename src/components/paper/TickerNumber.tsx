"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";

/**
 * Counts up from 0 to a target value, like a little ink-counter mechanism
 * ticking over on a rubber stamp. Meant to run in lockstep with
 * StampReveal: the stamp slams down while this ticks up underneath it.
 * Starts counting once, the first time it scrolls into view.
 * Renders the final value immediately for reduced-motion users.
 */
export function TickerNumber({
  /** e.g. "1.8" — parsed as a float; falls back to a plain string on parse failure */
  value,
  /** seconds before the count starts */
  delay = 0,
  /** seconds the count takes to land on the target */
  duration = 0.8,
  /** decimal places to display, inferred from `value` if omitted */
  decimals,
}: {
  value: string;
  delay?: number;
  duration?: number;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  const target = parseFloat(value);
  const isNumeric = !Number.isNaN(target);
  const places = decimals ?? (value.includes(".") ? value.split(".")[1].length : 0);

  const [display, setDisplay] = useState(reduceMotion || !isNumeric ? value : "0");

  useEffect(() => {
    if (!isInView || reduceMotion || !isNumeric) return;

    const controls = animate(0, target, {
      duration,
      delay,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v.toFixed(places)),
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, isNumeric, target, duration, delay, places]);

  return <span ref={ref}>{isNumeric ? display : value}</span>;
}
