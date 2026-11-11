"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Reveals text one character at a time, like it's being written live —
 * meant for short handwritten annotations (the `.hand` font), not paragraphs.
 * Falls back to an instant, fully-visible render for reduced-motion users.
 */
export function HandwrittenText({
  text,
  className,
  /** seconds between each letter — keep this small, it's not a typewriter */
  stagger = 0.035,
  /** seconds before the first letter appears */
  delay = 0,
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const letters = Array.from(text);

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn("inline-block", className)}>
      <span className="sr-only">{text}</span>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.18,
            delay: delay + i * stagger,
            ease: "easeOut",
          }}
          className="inline-block"
          style={{ whiteSpace: letter === " " ? "pre" : "normal" }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}
