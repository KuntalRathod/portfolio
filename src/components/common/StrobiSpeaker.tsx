"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import StrobiAvatar from "@/components/common/StrobiAvatar";
import { strobiQuotes } from "@/config/Strobi";

/** how long a bubble stays up, out of the 7s each mood lasts */
const SHOW_MS = 4200;
/** wait before the first line, so the page can settle first */
const FIRST_DELAY_MS = 1400;
const MOOD_DELAY_MS = 250;

/* ---------------------------------------------- on/off, remembered per browser */

const KEY = "portfolio-strobi-bubbles";
const EVENT = "strobi-bubbles-change";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const getSnapshot = () => {
  try {
    return window.localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
const getServerSnapshot = () => true;

/**
 * Strobi plus its comic-style speech bubble.
 *
 * Each time Strobi changes mood, a bubble drops below it with a line that
 * matches (see config/Strobi.ts), then fades before the next mood. Clicking
 * Strobi turns the bubbles off or on, and the choice is remembered.
 *
 * The bubble is decoration only: it is hidden from screen readers, never
 * takes clicks, and visitors who prefer reduced motion get a plain fade.
 */
export default function StrobiSpeaker() {
  const reduceMotion = useReducedMotion();
  const talking = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [line, setLine] = useState<{ text: string; id: number } | null>(null);
  const talkingRef = useRef(talking);
  const lastText = useRef("");
  const idRef = useRef(0);
  const firstRef = useRef(true);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    talkingRef.current = talking;
  }, [talking]);

  const clearTimers = useCallback(() => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const show = useCallback((text: string) => {
    lastText.current = text;
    idRef.current += 1;
    setLine({ text, id: idRef.current });
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setLine(null), SHOW_MS);
  }, []);

  const onMood = useCallback(
    (mood: string) => {
      const options = (strobiQuotes[mood] ?? []).filter((q) => q !== lastText.current);
      if (options.length === 0) return;

      clearTimers();
      setLine(null);
      const delay = firstRef.current ? FIRST_DELAY_MS : MOOD_DELAY_MS;
      firstRef.current = false;

      showTimer.current = setTimeout(() => {
        // stay quiet when switched off, or when nobody is looking at the tab
        if (!talkingRef.current || document.hidden) return;
        show(options[Math.floor(Math.random() * options.length)]);
      }, delay);
    },
    [clearTimers, show],
  );

  const toggle = () => {
    const next = !talking;
    try {
      window.localStorage.setItem(KEY, next ? "on" : "off");
    } catch {
      // private mode etc.: the choice just won't persist
    }
    talkingRef.current = next;
    window.dispatchEvent(new Event(EVENT));
    clearTimers();
    if (next) show("okay, I'll talk again!");
    else setLine(null);
  };

  return (
    <>
      {/* Strobi, with its drop-shadow. Its own GPU layer, so the animation loop
          doesn't make the rest of the header repaint. Click to mute or unmute. */}
      <div className="absolute left-0 top-0 z-10 transform-gpu will-change-transform drop-shadow-[1px_2px_0_rgba(28,25,23,0.18)]">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={talking}
          aria-label="Strobi's speech bubbles"
          title={talking ? "click Strobi to quiet it" : "click Strobi to hear it talk"}
          className="block cursor-pointer rounded-full"
        >
          <StrobiAvatar size={60} onMood={onMood} />
        </button>
      </div>

      <AnimatePresence>
        {talking && line && (
          <motion.div
            key={line.id}
            aria-hidden
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: -6 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -3 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            style={{ transformOrigin: "24px 0" }}
            className="pointer-events-none absolute left-0 top-[calc(100%+12px)] z-20 w-max max-w-[11.5rem] sm:max-w-[15rem]"
          >
            <div className="relative -rotate-[1.5deg] border border-ink bg-paper-card px-3 py-2 shadow-[2px_3px_0_rgba(28,25,23,0.18)]">
              {/* the tail, pointing up at Strobi */}
              <span
                aria-hidden
                className="absolute -top-[6px] left-5 size-3 rotate-45 border-l border-t border-ink bg-paper-card"
              />
              <p className="hand relative text-[1rem] leading-tight text-ink sm:text-[1.1rem]">
                {line.text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
