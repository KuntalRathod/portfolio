"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * A faint ink-splatter trail that follows the cursor while it moves over
 * the hero. Small irregular blots drop behind the pointer and fade out —
 * like a nib dragging just above the paper. Purely decorative: skipped
 * entirely on touch devices (no hover / coarse pointer) and for
 * reduced-motion users. Listens on `window` rather than the element
 * itself so the overlay can stay `pointer-events-none` and never
 * intercepts clicks on the hero's real content.
 */

type Blot = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotate: number;
  /** which of the hand-drawn blot shapes to use */
  variant: 0 | 1 | 2;
};

/** three irregular, hand-drawn-looking blot outlines, small enough to feel like a flick of ink */
const BLOT_PATHS = [
  "M10 1c4 0 7 2 8 5 1 3-1 6-4 7-3 1-7 0-9-2-2-2-2-6 0-8 1-1 3-2 5-2Z",
  "M9 1c3 0 6 1 7 4 1 2 0 5-2 6-3 2-6 1-8-1C4 8 4 4 6 2 7 1 8 1 9 1Z",
  "M8 0c3 0 5 2 6 4 1 3 0 6-3 7-2 1-5 0-7-2C2 7 2 4 4 2 5 1 6 0 8 0Z",
];

let blotSeq = 0;

export function InkTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [blots, setBlots] = useState<Blot[]>([]);
  const [enabled, setEnabled] = useState(false);
  const lastDropRef = useRef(0);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!coarse && !reduceMotion);
  }, []);

  const handleRemove = useCallback((id: number) => {
    setBlots((prev) => prev.filter((b) => b.id !== id));
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) return;

      const now = performance.now();
      // throttle: one blot roughly every 90ms, so the trail reads as a
      // scatter of dots rather than a solid smear
      if (now - lastDropRef.current < 90) return;
      lastDropRef.current = now;

      const blot: Blot = {
        id: blotSeq++,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: 8 + Math.random() * 7,
        rotate: Math.random() * 360,
        variant: Math.floor(Math.random() * 3) as 0 | 1 | 2,
      };

      setBlots((prev) => [...prev.slice(-14), blot]);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <AnimatePresence>
        {blots.map((b) => (
          <motion.svg
            key={b.id}
            viewBox="0 0 20 16"
            initial={{ opacity: 0.45, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            onAnimationComplete={() => handleRemove(b.id)}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: b.size,
              height: (b.size * 16) / 20,
              transform: `translate(-50%, -50%) rotate(${b.rotate}deg)`,
            }}
            className="text-ink"
          >
            <path d={BLOT_PATHS[b.variant]} fill="currentColor" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
}
