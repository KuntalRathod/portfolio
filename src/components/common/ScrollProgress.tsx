"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

/**
 * Thin ink line across the top with a tiny stick figure that walks along it
 * as you scroll. Legs swing only while the page is actually moving.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const left = useTransform(progress, (v) => `${v * 100}%`);

  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const last = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v !== last.current) setFacing(v > last.current ? 1 : -1);
    last.current = v;
    setWalking(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setWalking(false), 140);
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] motion-reduce:hidden"
    >
      {/* the path walked so far */}
      <motion.div className="h-full origin-left bg-ink" style={{ scaleX: progress }} />

      {/* the walker, strolling just under the line (the viewport edge is the top) */}
      <motion.div className="absolute top-full -translate-x-1/2" style={{ left }}>
        <svg
          width="16"
          height="20"
          viewBox="0 0 16 20"
          className={`text-red ${walking ? "walker-walking" : ""}`}
          style={{ transform: `scaleX(${facing})` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="8" cy="3.5" r="2.2" fill="currentColor" stroke="none" />
          <path d="M8 6v6" />
          <path d="M8 8l3 2.5" />
          <path d="M8 8l-3 2.5" />
          <path className="walker-leg walker-leg-a" d="M8 12l-2.5 5" />
          <path className="walker-leg walker-leg-b" d="M8 12l2.5 5" />
        </svg>
      </motion.div>
    </div>
  );
}
