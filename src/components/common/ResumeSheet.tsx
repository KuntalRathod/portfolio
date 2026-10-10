"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Scissors } from "lucide-react";

import { Paper, Tape } from "@/components/paper";
import { ResumeFrame } from "@/components/common/ResumeFrame";

/** how long the strip takes to rip off and fall away */
const TEAR_MS = 1000;

type Phase = "idle" | "tearing" | "torn";

/**
 * The résumé "sheet": the embedded PDF with a perforated tear-off strip
 * along the bottom edge. Clicking the strip rips it off (tear sound plus
 * a fall animation) while the browser starts the PDF download. Once it's
 * gone the sheet is left with a ragged torn edge, and a small note offers
 * to tear another.
 *
 * The strip is a real <a href download>, so the download is started by the
 * browser straight from the click — never from a timer — and keyboard users
 * can activate it too. Reduced-motion visitors get the same link with no
 * tearing: the strip simply stays put.
 */
export function ResumeSheet({
  embedUrl,
  downloadUrl,
}: {
  embedUrl: string;
  downloadUrl: string;
}) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const onTear = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    // mid-rip: swallow repeat clicks so the file isn't downloaded twice
    if (phase !== "idle") {
      e.preventDefault();
      return;
    }
    setPhase("tearing");
    timer.current = window.setTimeout(() => setPhase("torn"), TEAR_MS);
  };

  return (
    <>
      <Paper tilt={-0.5} torn={phase === "torn"} className="relative p-3 sm:p-4">
        <Tape className="left-1/2 -top-3 -translate-x-1/2" rotate={3} />
        <ResumeFrame src={embedUrl} />

        <AnimatePresence initial={false}>
          {phase !== "torn" && (
            <motion.div
              key="strip"
              className="relative z-10 -mx-3 -mb-3 mt-3 sm:-mx-4 sm:-mb-4"
              style={{ transformOrigin: "left top" }}
              animate={
                phase === "tearing"
                  ? {
                      rotate: [0, 3, 9, 22],
                      x: [0, 0, 8, 30],
                      y: [0, 2, 6, 150],
                      opacity: [1, 1, 1, 0],
                    }
                  : { rotate: 0, x: 0, y: 0, opacity: 1 }
              }
              transition={{
                duration: TEAR_MS / 1000,
                times: [0, 0.25, 0.55, 1],
                ease: "easeIn",
              }}
              // by now the strip has fallen and faded; this just closes the gap
              exit={{ height: 0, marginTop: 0, marginBottom: 0 }}
            >
              <a
                href={downloadUrl}
                download
                onClick={onTear}
                data-sound="tear"
                className="group flex origin-left items-center gap-3 border-t-2 border-dashed border-ink/50 bg-paper-card px-4 py-3 transition-[rotate] duration-200 hover:rotate-[0.6deg] sm:px-5"
              >
                <Scissors
                  aria-hidden
                  className="size-4 shrink-0 -rotate-90 text-ink-faint"
                />
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink">
                  tear here
                </span>
                <span
                  aria-hidden
                  className="hidden flex-1 border-t border-dotted border-ink/25 sm:block"
                />
                <span className="ml-auto font-hand text-[1.25rem] leading-none text-blue sm:ml-0">
                  take a copy ↓
                </span>
                <span className="sr-only">download the résumé as a PDF</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>

      <AnimatePresence>
        {phase === "torn" && (
          <motion.p
            key="note"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-5 font-hand text-[1.3rem] leading-tight text-blue"
          >
            copy&apos;s on its way to your downloads.{" "}
            <button
              type="button"
              onClick={() => setPhase("idle")}
              className="underline decoration-dotted underline-offset-4 hover:text-red"
            >
              tear another
            </button>
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
