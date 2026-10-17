"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UsersIcon } from "lucide-react";
import { PencilScribble } from "@/components/chat/PencilScribble";
import {
  getUniqueVisitors,
  incrementViews,
} from "@/app/actions/views";

const formatCount = (n: number) =>
  Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

export default function ViewCounter() {
  const [uniqueVisitors, setUniqueVisitors] = useState<number | null>(null);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("portfolio-visited");

    if (!hasVisited) {
      // still tracks a view + records this IP into the visitor set —
      // just not surfaced in the UI, "unique visitors" is the honest number
      // flag first, so a second counter mounting (the phone menu) can't count twice
      sessionStorage.setItem("portfolio-visited", "true");
      incrementViews().catch(() => {
        sessionStorage.removeItem("portfolio-visited");
      });
    }

    getUniqueVisitors().then(setUniqueVisitors);
  }, []);

  const loading = uniqueVisitors === null;
  // a bare "0" reads as "nobody's ever visited" — better to say nothing
  // once loading finishes, unless there's an actual count worth showing.
  const hasUniqueVisitors = uniqueVisitors !== null && uniqueVisitors > 0;

  return (
    <AnimatePresence>
      {(loading || hasUniqueVisitors) && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative flex cursor-default select-none items-center gap-1.5 overflow-hidden border border-ink/25 bg-paper-2 px-1.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft"
        >
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black/10 dark:bg-white/10" />
            <UsersIcon className="relative w-4 h-4" />
          </span>
          {loading ? (
            /* same pencil scribble as the résumé loader, scaled down to fit the chip */
            <span className="relative block h-3 w-10">
              <span className="absolute left-0 top-0 origin-top-left scale-[0.6]">
                <PencilScribble label="loading visitor count…" />
              </span>
            </span>
          ) : (
            <span className="tabular-nums tracking-tight">
              {formatCount(uniqueVisitors)} visitors
            </span>
          )}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
