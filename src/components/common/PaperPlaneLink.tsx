"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { play } from "@/lib/paperSound";

/** the beat between the click and the mail app opening, while the plane takes off */
const OPEN_DELAY_MS = 650;
/** when the button comes back, after the plane has left the card */
const RESET_DELAY_MS = 1700;

/**
 * A mailto link that folds itself into a paper airplane and sends itself
 * off the card. The fold sound plays on click, and the mail app opens
 * shortly after, so the flight reads as "the message is on its way".
 *
 * The link stays a real <a href>: modified clicks (new tab, etc.) and
 * reduced-motion visitors get the plain, immediate mailto — no animation,
 * just the quiet rustle from the site-wide click sounds.
 */
export function PaperPlaneLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const [flying, setFlying] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    // already mid-flight: swallow repeat clicks so mail doesn't open twice
    if (flying) return;

    setFlying(true);
    play("fold");

    timers.current.push(
      window.setTimeout(() => {
        window.location.href = href;
      }, OPEN_DELAY_MS),
      window.setTimeout(() => setFlying(false), RESET_DELAY_MS),
    );
  };

  return (
    <span className="relative inline-block">
      {/* the button itself — creases shut and disappears as the plane appears */}
      <motion.span
        className="inline-block origin-center"
        animate={
          flying
            ? { scaleX: 0.18, scaleY: 0.7, opacity: 0, rotate: -8 }
            : { scaleX: 1, scaleY: 1, opacity: 1, rotate: 0 }
        }
        transition={{ duration: flying ? 0.22 : 0.4, ease: "easeOut" }}
      >
        <a
          href={href}
          onClick={onClick}
          // with motion on, the fold sound is played from the handler instead
          data-sound={reduceMotion ? "rustle" : undefined}
          className={className}
        >
          {children}
        </a>
      </motion.span>

      <AnimatePresence>
        {flying && (
          <motion.svg
            aria-hidden
            viewBox="0 0 64 64"
            width={56}
            height={56}
            className="pointer-events-none absolute z-20 overflow-visible drop-shadow-[2px_3px_0_rgba(28,25,23,0.18)]"
            style={{ left: "50%", top: "50%", marginLeft: -28, marginTop: -28 }}
            initial={{ opacity: 0, scale: 0.3, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.3, 1, 1, 0.8],
              x: [0, 30, 130, 300],
              y: [0, -24, -80, -210],
              rotate: [0, -6, -12, -20],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.1,
              times: [0, 0.18, 0.62, 1],
              ease: "easeOut",
            }}
          >
            {/* wing, underside, and the centre crease of a folded dart */}
            <path
              d="M4 30 L60 6 L40 58 L30 36 Z"
              fill="var(--color-paper-card)"
              stroke="var(--color-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M30 36 L40 58 L35 40 Z"
              fill="var(--color-ink)"
              opacity="0.25"
            />
            <path
              d="M30 36 L60 6"
              stroke="var(--color-ink)"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </span>
  );
}
