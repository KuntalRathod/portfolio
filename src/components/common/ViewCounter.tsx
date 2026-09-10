"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EyeIcon, UsersIcon } from "lucide-react";
import {
  getViews,
  incrementViews,
  getUniqueVisitors,
} from "@/app/actions/views";
import SkillNote from "../svgs/SkillNote";

const formatCount = (n: number) =>
  Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);
  const [uniqueVisitors, setUniqueVisitors] = useState<number | null>(null);
  const [showUnique, setShowUnique] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("portfolio-visited");

    if (!hasVisited) {
      incrementViews().then((v) => {
        setViews(v);
        sessionStorage.setItem("portfolio-visited", "true");
      });
    } else {
      getViews().then(setViews);
    }
  }, []);

  const handleMouseEnter = useCallback(async () => {
    const count = await getUniqueVisitors();
    setUniqueVisitors(count);
    setShowUnique(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setShowUnique(false);
  }, []);

  // a bare "0" reads as "nobody's ever visited" — better to say nothing
  // until there's an actual count worth showing.
  const hasViews = views !== null && views > 0;
  const hasUniqueVisitors = uniqueVisitors !== null && uniqueVisitors > 0;

  return (
    <AnimatePresence>
      {hasViews && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative flex cursor-default select-none items-center gap-1.5 overflow-hidden border border-ink/25 bg-paper-2 px-1.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft"
        >
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black/10 dark:bg-white/10" />
            <AnimatePresence mode="wait">
              {showUnique && hasUniqueVisitors ? (
                <motion.span
                  key="users"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <UsersIcon className="relative w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="eye"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <EyeIcon className="relative w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <AnimatePresence mode="wait">
            {showUnique && hasUniqueVisitors ? (
              <motion.span
                key="unique"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="tabular-nums tracking-tight"
              >
                {formatCount(uniqueVisitors)} unique
              </motion.span>
            ) : (
              <motion.span
                key="views"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="tabular-nums tracking-tight"
              >
                {formatCount(views)} views
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      )}
    </AnimatePresence>
  );
}
