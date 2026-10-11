"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

import { Paper, Tape } from "@/components/paper";
import { play } from "@/lib/paperSound";

/** `g` then one of these jumps to a section — same targets as the navbar */
const GO_TO: Record<string, { href: string; label: string }> = {
  h: { href: "/#about", label: "home" },
  w: { href: "/#experience", label: "work" },
  p: { href: "/#projects", label: "projects" },
  s: { href: "/#stack", label: "stack" },
  c: { href: "/#contact", label: "contact" },
};

/** how long after `g` the second key still counts, ms */
const SEQUENCE_MS = 1200;

const CHAT_EVENT = "ask-kuntal:open";
const TOGGLE_EVENT = "shortcuts:toggle";

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex min-w-6 items-center justify-center border border-ink/40 bg-paper-card px-1.5 py-0.5 font-mono text-[0.7rem] font-bold text-ink shadow-[0_2px_0_rgba(28,25,23,0.25)]">
      {children}
    </kbd>
  );
}

/**
 * Site-wide keyboard shortcuts for the people who try keys on a portfolio:
 *   /          open the chat and focus its input
 *   g then …   jump to a section (h home, w work, p projects, s stack, c contact)
 *   ?          show / hide the shortcuts card
 * Ignored while typing in a field and when any modifier key is held, so it
 * never fights browser shortcuts or the chat box. Section jumps click the
 * matching navbar link, so they get the same smooth scroll, active-link
 * circle and page-turn sound as a real click.
 */
export default function KeyboardShortcuts() {
  const router = useRouter();
  const [cardOpen, setCardOpen] = useState(false);
  const [pendingG, setPendingG] = useState(false);
  const pendingRef = useRef(false);
  const pendingTimer = useRef<number | null>(null);

  useEffect(() => {
    const clearPending = () => {
      pendingRef.current = false;
      setPendingG(false);
      if (pendingTimer.current !== null) {
        window.clearTimeout(pendingTimer.current);
        pendingTimer.current = null;
      }
    };

    const openCard = () => {
      play("unfold");
      setCardOpen(true);
    };
    const closeCard = () => {
      play("fold");
      setCardOpen(false);
    };

    const go = (href: string) => {
      const link = document.querySelector<HTMLAnchorElement>(
        `nav[aria-label="Primary"] a[href="${href}"]`,
      );
      if (link) link.click();
      else router.push(href);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (isTyping(e.target)) return;

      if (e.key === "Escape") {
        if (cardOpen) closeCard();
        clearPending();
        return;
      }

      if (e.key === "?") {
        e.preventDefault();
        clearPending();
        if (cardOpen) closeCard();
        else openCard();
        return;
      }

      // the card is up: leave every other key alone
      if (cardOpen) return;

      if (pendingRef.current) {
        const dest = GO_TO[e.key.toLowerCase()];
        clearPending();
        if (dest) {
          e.preventDefault();
          go(dest.href);
        }
        return;
      }

      if (e.key === "g") {
        pendingRef.current = true;
        setPendingG(true);
        pendingTimer.current = window.setTimeout(clearPending, SEQUENCE_MS);
        return;
      }

      if (e.key === "/") {
        // also stops Firefox's quick-find from stealing the key
        e.preventDefault();
        play("unfold");
        window.dispatchEvent(new Event(CHAT_EVENT));
      }
    };

    const onToggle = () => (cardOpen ? closeCard() : openCard());

    window.addEventListener("keydown", onKey);
    window.addEventListener(TOGGLE_EVENT, onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(TOGGLE_EVENT, onToggle);
      if (pendingTimer.current !== null) window.clearTimeout(pendingTimer.current);
    };
  }, [cardOpen, router]);

  return (
    <>
      {/* a small reminder of what can follow `g` while the sequence is live */}
      <AnimatePresence>
        {pendingG && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1.5 border border-ink/50 bg-paper-card px-3 py-2 shadow-[3px_3px_0_rgba(28,25,23,0.2)]"
          >
            <Kbd>g</Kbd>
            <span className="font-mono text-[0.68rem] text-ink-faint">then</span>
            {Object.entries(GO_TO).map(([key, { label }]) => (
              <span key={key} className="flex items-center gap-1">
                <Kbd>{key}</Kbd>
                <span className="font-mono text-[0.68rem] text-ink-soft">{label}</span>
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cardOpen && (
          <ShortcutsCard
            onClose={() => {
              play("fold");
              setCardOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function ShortcutsCard({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // move focus into the card, and give it back when the card goes away
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/25 p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        initial={{ opacity: 0, y: 12, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        // the only focusable thing is the close button, so keep Tab on it
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            e.preventDefault();
            closeRef.current?.focus();
          }
        }}
        className="w-full max-w-sm"
      >
        <Paper className="grid-paper relative px-6 py-7">
          <Tape className="left-1/2 -top-3 -translate-x-1/2" rotate={-3} />

          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.22em] text-ink">
              keyboard shortcuts
            </h2>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="close shortcuts"
              className="-mr-1 px-1 font-mono text-sm text-ink-faint hover:text-red"
            >
              ✕
            </button>
          </div>

          <ul className="mt-5 space-y-3">
            <li className="flex items-center justify-between gap-4">
              <Kbd>/</Kbd>
              <span className="font-serif text-[0.95rem] text-ink-soft">ask kuntal</span>
            </li>
            {Object.entries(GO_TO).map(([key, { label }]) => (
              <li key={key} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5">
                  <Kbd>g</Kbd>
                  <span className="font-mono text-[0.68rem] text-ink-faint">then</span>
                  <Kbd>{key}</Kbd>
                </span>
                <span className="font-serif text-[0.95rem] text-ink-soft">
                  jump to {label}
                </span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-4">
              <Kbd>?</Kbd>
              <span className="font-serif text-[0.95rem] text-ink-soft">this card</span>
            </li>
            <li className="flex items-center justify-between gap-4">
              <Kbd>esc</Kbd>
              <span className="font-serif text-[0.95rem] text-ink-soft">close it</span>
            </li>
          </ul>

          <div aria-hidden className="rule-hand mt-6" />
          <p className="mt-3 font-hand text-[1.3rem] leading-tight text-blue">
            psst — you found it.
          </p>
        </Paper>
      </motion.div>
    </motion.div>
  );
}

/** A visible way to open the card for people who don't know the key. */
export function ShortcutsHint() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(TOGGLE_EVENT))}
      className="hidden items-center gap-1.5 font-mono text-[0.68rem] text-ink-faint hover:text-ink md:inline-flex"
    >
      press <Kbd>?</Kbd> for shortcuts
    </button>
  );
}
