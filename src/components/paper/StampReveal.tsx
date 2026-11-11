"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Wraps a <Stamp> (or anything, really) so it lands like a rubber stamp
 * being pressed onto paper — starts big, rotated and invisible, then
 * slams down to its resting size with a bit of spring overshoot.
 * Triggers once, when it scrolls into view. Falls back to a plain,
 * static render for reduced-motion users.
 */
export function StampReveal({
  children,
  className,
  delay = 0,
  soft = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** a small, quick "thunk" (little scale, no spin) instead of the big slam */
  soft?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      initial={soft ? { opacity: 0, scale: 1.3 } : { opacity: 0, scale: 2.4, rotate: -14 }}
      whileInView={soft ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        delay,
        duration: 0.45,
        type: "spring",
        stiffness: soft ? 520 : 340,
        damping: soft ? 22 : 16,
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  );
}
