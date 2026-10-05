"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { PencilScribble } from "@/components/chat/PencilScribble";

/**
 * The embedded résumé iframe, with its own loading cover instead of
 * showing Google Drive's plain default spinner through the frame. The
 * pencil scribble sits on the paper-card background until the document
 * finishes loading, then fades out.
 */
export function ResumeFrame({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-[80vh] w-full border border-ink/20 bg-paper-card">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-paper-card"
          >
            <PencilScribble label="loading the résumé…" />
            <p className="hand text-ink-faint">pulling it up…</p>
          </motion.div>
        )}
      </AnimatePresence>

      <iframe
        src={src}
        title="Kuntal Rathod — résumé"
        onLoad={() => setLoaded(true)}
        className="h-full min-h-[80vh] w-full"
      />
    </div>
  );
}
