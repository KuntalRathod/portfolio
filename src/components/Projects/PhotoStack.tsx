"use client";

import { useEffect, useRef, useState } from "react";
import { PaperImage } from "@/components/common/PaperImage";
import { Paperclip } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { ImageSlot } from "@/config/Projects";
import { play } from "@/lib/paperSound";
import { cn } from "@/lib/utils";

/** where each print rests, by how deep it is in the pile (0 = on top) */
const PILE = [
  { x: 0, y: 0, rotate: -0.6 },
  { x: 12, y: 9, rotate: 2.2 },
  { x: -10, y: 16, rotate: -2.8 },
  { x: 14, y: 22, rotate: 3 },
] as const;

/** where the top print slides to on its way round to the back of the pile */
const SLIDE_OUT = { x: 340, y: -14, rotate: 12 };
const SLIDE_MS = 280;

/**
 * A pile of paperclipped prints. Click the top one and it slides out to the
 * side, then tucks in behind the rest, revealing the next. Rustle plays as
 * it slides off and a soft fold as it lands at the back.
 *
 * The top print is the only focusable thing (a role="button" that also
 * answers Enter and Space), the rest of the pile is hidden from assistive
 * tech, and a live region announces which screenshot is showing.
 */
export function PhotoStack({ images }: { images: ImageSlot[] }) {
  const reduceMotion = useReducedMotion();
  // order[0] is the index of the print on top
  const [order, setOrder] = useState(() => images.map((_, i) => i));
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const rotateOrder = () => setOrder((o) => [...o.slice(1), o[0]]);

  const next = () => {
    if (leaving || images.length < 2) return;
    play("rustle");

    if (reduceMotion) {
      rotateOrder();
      return;
    }

    setLeaving(true);
    timer.current = window.setTimeout(() => {
      rotateOrder();
      setLeaving(false);
      play("fold");
    }, SLIDE_MS);
  };

  const current = order[0];

  return (
    <div className="overflow-x-clip px-4 pb-6 pt-4">
      <div className="relative isolate mx-auto aspect-[4/3] w-full max-w-2xl">
        {images.map((img, i) => {
          const depth = order.indexOf(i);
          const isTop = depth === 0;
          const rest = PILE[Math.min(depth, PILE.length - 1)];
          const target = isTop && leaving ? SLIDE_OUT : rest;

          return (
            <motion.div
              key={img.caption}
              role="button"
              tabIndex={isTop ? 0 : -1}
              aria-hidden={!isTop}
              aria-label={
                isTop
                  ? `${img.caption}. Show the next screenshot (${current + 1} of ${images.length})`
                  : undefined
              }
              onClick={isTop ? next : undefined}
              onKeyDown={
                isTop
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        next();
                      }
                    }
                  : undefined
              }
              initial={false}
              animate={{ x: target.x, y: target.y, rotate: target.rotate }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 26 }
              }
              style={{ zIndex: images.length - depth }}
              className={cn(
                "absolute inset-0 bg-paper-card p-2.5 pb-3 shadow-[3px_4px_0_rgba(28,25,23,0.14)] ring-1 ring-ink/70",
                isTop ? "cursor-pointer" : "pointer-events-none",
              )}
            >
              <figure className="flex h-full flex-col">
                <div className="relative min-h-0 flex-1 border border-ink/10 bg-paper-2">
                  {img.src ? (
                    <PaperImage
                      src={img.src}
                      alt={img.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      wrapperClassName="absolute inset-0"
                      className="object-contain"
                    />
                  ) : (
                    <div className="grid-paper flex h-full flex-col items-center justify-center gap-2 border border-dashed border-ink/30 text-center">
                      <span aria-hidden className="font-mono text-[1.4rem] text-ink-faint">
                        ⌗
                      </span>
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-faint">
                        image coming soon
                      </span>
                    </div>
                  )}
                </div>
                {/* only the top print shows its caption — the others' peek out under it as clutter */}
                <figcaption
                  className={cn(
                    "mt-2.5 px-1 font-mono text-[0.7rem] lowercase text-ink-soft",
                    !isTop && "invisible",
                  )}
                >
                  {img.caption}
                </figcaption>
              </figure>
            </motion.div>
          );
        })}

        {/* the clip holding the whole pile together */}
        <Paperclip
          aria-hidden
          strokeWidth={1.6}
          className="pointer-events-none absolute -top-3 left-8 z-50 size-9 -rotate-12 text-ink-faint drop-shadow-[1px_2px_1px_rgba(28,25,23,0.3)]"
        />
      </div>

      {/* the pile spills ~40px below its box (offset + tilted corners), so leave room for that */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-2xl items-center justify-between gap-4 px-1">
        <p className="font-hand text-[1.15rem] leading-none text-blue">
          click the top print for the next one
        </p>
        <span aria-hidden className="label tabular-nums">
          {current + 1} / {images.length}
        </span>
      </div>

      <p className="sr-only" aria-live="polite">
        Screenshot {current + 1} of {images.length}: {images[current].caption}
      </p>
    </div>
  );
}
