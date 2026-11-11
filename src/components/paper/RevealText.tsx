"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Reveals text word by word, fading + sliding up as each one scrolls into
 * view — meant for short paragraphs / margin notes where a letter-by-letter
 * reveal (see HandwrittenText) would be too slow to read. Triggers once,
 * the first time the text enters the viewport, not on mount.
 * Falls back to an instant, fully-visible render for reduced-motion users.
 */
export function RevealText({
  text,
  className,
  wordClassName,
  /** seconds between each word */
  stagger = 0.045,
  /** seconds before the first word appears */
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn(className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{
            duration: 0.32,
            delay: delay + i * stagger,
            ease: "easeOut",
          }}
          className={cn("inline-block", wordClassName)}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
