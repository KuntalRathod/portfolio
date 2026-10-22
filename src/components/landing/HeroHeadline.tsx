"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * The big three-line statement in the hero: "I ship it, test it, own it."
 * Three verbs a hiring manager screens for, each backed by something on the
 * page: live products, 380+ automated tests, and solo-owned builds.
 *
 * Each line fades + slides up on mount, staggered slightly, and once they've
 * landed the hand-drawn underline beneath "own it" draws itself in, like
 * it's being inked in right after the words show up.
 * Falls back to a static, fully-visible render for reduced-motion users.
 */
export function HeroHeadline() {
  const reduceMotion = useReducedMotion();

  const lineDelay = (i: number) => (reduceMotion ? 0 : 0.15 + i * 0.12);
  const underlineDelay = reduceMotion ? 0 : 0.15 + 2 * 0.12 + 0.35;

  return (
    <p className="mt-6 font-display text-[clamp(2.4rem,7.6vw,5.1rem)] uppercase leading-[0.88] tracking-[-0.03em] text-ink">
      <motion.span
        initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: lineDelay(0), ease: "easeOut" }}
        className="block"
      >
        I ship it,
      </motion.span>
      <motion.span
        initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: lineDelay(1), ease: "easeOut" }}
        className="block"
      >
        test it,
      </motion.span>
      <motion.span
        initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: lineDelay(2), ease: "easeOut" }}
        className="block"
      >
        <span className="relative inline-block text-red">
          own it
          <svg
            aria-hidden
            viewBox="0 0 300 12"
            preserveAspectRatio="none"
            className="absolute -bottom-1 left-0 h-2.5 w-full text-red"
            fill="none"
          >
            <motion.path
              d="M2 8c48-5 96 2 145-3 46-4 92 3 151-2"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{
                duration: 0.55,
                delay: underlineDelay,
                ease: "easeInOut",
              }}
            />
          </svg>
        </span>
        .
      </motion.span>
    </p>
  );
}
