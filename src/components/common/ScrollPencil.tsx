"use client";

import { PenLine } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * A margin ruler that runs down the side of the viewport, same idea as the
 * red margin line in the notebook section — except this one tracks scroll
 * progress. The line "inks in" as you scroll, and a little pencil rides
 * right at the tip of the drawn portion, like it's the thing doing the
 * drawing. Purely decorative, hidden on touch-sized screens and for
 * reduced-motion users (who get a plain, static line instead).
 */
export default function ScrollPencil() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.2,
  });

  const progress = reduceMotion ? scrollYProgress : smoothProgress;
  const top = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 left-3 z-40 hidden w-4 lg:block"
    >
      {/* the un-inked rule — same faint idea as the notebook margin line */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink/12" />

      {/* the inked portion, drawn in as you scroll */}
      <motion.div
        style={reduceMotion ? { scaleY: progress } : { scaleY: progress }}
        className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-red/60"
      />

      {/* the pencil, riding right at the tip of the ink */}
      <motion.div
        style={{ top }}
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <PenLine
          className="size-3.5 -rotate-[135deg] text-red drop-shadow-[1px_1px_0_rgba(28,25,23,0.15)]"
          strokeWidth={2}
        />
      </motion.div>
    </div>
  );
}
