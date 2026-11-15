"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { Paper, Tape } from "@/components/paper";
import { cn } from "@/lib/utils";

/**
 * A tiny, local-only demo of PayNudge's one big rule: the AI drafts, a human
 * approves. Nothing here is sent anywhere. The three tones are the same tiers
 * the case study describes (polite, firm, final notice); the draft text is a
 * made-up sample.
 */
const TONES = [
  {
    id: "polite",
    label: "polite",
    subject: "Quick reminder: invoice #1042",
    body: "Hi Maya, hope the launch went well. A quick note that invoice #1042 for the brand site was due last Friday. Could you let me know when to expect it? Thanks so much.",
  },
  {
    id: "firm",
    label: "firm",
    subject: "Invoice #1042 is now 14 days overdue",
    body: "Hi Maya, invoice #1042 is now two weeks past its due date. Please arrange payment this week, or tell me if something is blocking it so we can sort it out.",
  },
  {
    id: "final",
    label: "final notice",
    subject: "Final notice: invoice #1042",
    body: "Hi Maya, this is a final notice for invoice #1042, now 30 days overdue. Unless payment arrives within 5 days, I will have to pause further work on the project.",
  },
] as const;

type ToneId = (typeof TONES)[number]["id"];

export function ApprovalDemo({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [tone, setTone] = useState<ToneId>("polite");
  const [approved, setApproved] = useState(false);
  const draft = TONES.find((t) => t.id === tone) ?? TONES[0];

  return (
    <div className={className}>
      <Paper tilt={-0.5} className="relative max-w-xl px-5 py-6 sm:px-7">
        <Tape className="left-8 -top-3" rotate={-4} />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="label text-red">sample draft · nothing is sent</span>
          <div role="group" aria-label="tone of the draft" className="flex gap-1.5">
            {TONES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tone === t.id}
                disabled={approved}
                onClick={() => setTone(t.id)}
                className={cn(
                  "border border-ink/40 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors disabled:opacity-50",
                  tone === t.id ? "bg-ink text-paper" : "bg-paper-card text-ink hover:bg-paper-2",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <dl className="mt-4 space-y-1 border-b border-dashed border-ink/30 pb-3 font-mono text-[0.72rem] text-ink-soft">
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-ink-faint">to</dt>
            <dd>maya@example-client.com</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-ink-faint">subject</dt>
            <dd className="text-ink">{draft.subject}</dd>
          </div>
        </dl>

        <p className="mt-4 min-h-[5.5rem] font-serif text-[1rem] leading-[1.65] text-ink-soft">
          {draft.body}
        </p>

        {/* a blank spot for the stamp, like the signature line on a form */}
        <div className="relative mt-2 h-14 sm:h-16">
          {approved && (
            <motion.div
              aria-hidden
              initial={reduceMotion ? false : { opacity: 0, scale: 2.2, rotate: -16 }}
              animate={{ opacity: 0.92, scale: 1, rotate: -6 }}
              transition={{ type: "spring", stiffness: 380, damping: 17 }}
              className="pointer-events-none absolute right-1 top-1 border-[3px] border-green px-3 py-1 font-display text-[1.35rem] uppercase tracking-[0.16em] text-green sm:right-4 sm:text-[1.7rem]"
            >
              approved
            </motion.div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled={approved}
            data-sound="flip"
            onClick={() => setApproved(true)}
            className="border-2 border-ink bg-ink px-4 py-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-paper shadow-[3px_3px_0_rgba(28,25,23,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 disabled:opacity-40 disabled:shadow-none"
          >
            approve &amp; send
          </button>
          <p role="status" aria-live="polite" className="hand text-blue">
            {approved
              ? "approved by a human. emails sent without a click: 0."
              : "the AI wrote it. only your click sends it."}
          </p>
        </div>

      </Paper>

      {approved && (
        <button
          type="button"
          onClick={() => setApproved(false)}
          className="mt-3 pl-2 font-hand text-[1.2rem] text-blue underline decoration-dotted underline-offset-4 hover:text-red"
        >
          try another draft
        </button>
      )}
    </div>
  );
}
