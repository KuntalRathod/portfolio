"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { CIRCLE_PATH } from "@/components/paper";

/**
 * Same hand-drawn loop as <Circled>, but the pen actually draws it:
 * the stroke traces itself in every time this mounts. Used where the
 * circle moves around (e.g. the active nav link), so each new spot
 * gets circled live. Reduced-motion users get the finished loop.
 */
export function DrawnCircled({
  children,
  className,
  duration = 0.45,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] text-red"
        fill="none"
      >
        <motion.path
          d={CIRCLE_PATH}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{
            pathLength: { duration, ease: "easeInOut" },
            // fade in fast so the round line-cap doesn't flash a dot at 0 length
            opacity: { duration: 0.08 },
          }}
        />
      </svg>
    </span>
  );
}
