"use client";

import { useEffect, useRef } from "react";
import { Pencil } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";

/** a loose, hand-drawn wave — sized 1:1 with the svg's pixel box */
const SCRIBBLE =
  "M2 12c4-8 8 8 12 0s8 8 12 0 8 8 12 0 8 8 12 0 8 8 12 0";
const W = 64;
const H = 20;

/**
 * Generic "something is being drawn in" indicator: a tiny pencil scribbles
 * a squiggle, lifts, and starts again until whatever's loading arrives.
 * The pencil tip rides the exact end of the drawn stroke (sampled with
 * getPointAtLength each frame). Originally built for AskKuntal's reply
 * wait, reused anywhere else a loading state wants the same treatment.
 * Reduced-motion users get the finished squiggle, standing still.
 */
export function PencilScribble({ label = "thinking…" }: { label?: string }) {
  const reduceMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);

  const progress = useMotionValue(reduceMotion ? 1 : 0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  /* keep the pencil tip glued to the end of the stroke */
  const placePencil = (p: number) => {
    const path = pathRef.current;
    if (!path) return;
    const pt = path.getPointAtLength(path.getTotalLength() * p);
    x.set(pt.x);
    y.set(pt.y);
  };
  useMotionValueEvent(progress, "change", placePencil);

  useEffect(() => {
    placePencil(progress.get());
    if (reduceMotion) return;

    const controls = animate(progress, [0, 1], {
      duration: 1.3,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 0.25,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <span className="relative inline-block align-middle" style={{ width: W, height: H }}>
      <span className="sr-only">{label}</span>

      <svg
        aria-hidden
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        className="overflow-visible text-blue"
      >
        <motion.path
          ref={pathRef}
          d={SCRIBBLE}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.7}
          style={{ pathLength: progress }}
        />
      </svg>

      {/* lucide's pencil tip sits at its bottom-left corner, so anchor there */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0"
        style={{ x, y }}
      >
        <Pencil
          className="-translate-y-full text-ink-soft"
          size={13}
          strokeWidth={2}
        />
      </motion.span>
    </span>
  );
}
