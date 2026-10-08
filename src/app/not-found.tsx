import { Link } from "next-view-transitions";

import {
  Annotation,
  Arrow,
  Paper,
  Squiggle,
  Stamp,
  Tape,
} from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";
import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata = getMetadata("/404");

const CHECKED = [
  "searched the drawer marked \"misc\"",
  "checked under the tape on the last entry",
  "asked the intern (there is no intern)",
  "grepped the whole filing cabinet, twice",
];

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col items-center px-5 py-20 sm:px-8 md:py-28">
      <div className="rise w-full">
        <Paper tilt={-0.8} className="relative px-6 py-8 sm:px-10 sm:py-10">
          <Tape className="left-8 -top-3" rotate={-5} />
          <Tape className="right-10 -top-3" rotate={4} />

          {/* log line, same format as the experience entries */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <span className="font-mono text-[0.8rem] uppercase tracking-[0.16em] text-ink-soft">
              <span className="text-red">entry 404</span> — status: missing
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.8rem] text-ink-soft">
              <span aria-hidden className="text-red">
                ◈
              </span>
              nowhere in particular
            </span>
          </div>

          <div aria-hidden className="mt-3 h-px w-full bg-ink/15" />

          {/* the headline */}
          <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
            <div>
              <h1 className="inline-block font-display text-[clamp(3.5rem,12vw,6.5rem)] uppercase leading-[0.85] text-ink">
                404
                <Squiggle className="mt-1 h-2.5 w-[85%]" />
              </h1>
              <p className="mt-4 max-w-sm font-serif text-[1.05rem] leading-relaxed text-ink-soft">
                this page isn&apos;t in the drawer. it might&apos;ve been
                moved, renamed, or it never existed in the first place —
                notebooks are like that sometimes.
              </p>
            </div>

            <Stamp tone="red" className="rotate-[3deg]">
              not found
            </Stamp>
          </div>

          {/* the notes themselves, same "technical notes" pattern */}
          <div className="mt-9">
            <p className="font-mono text-[0.82rem] uppercase tracking-[0.16em] text-red">
              what i checked ({CHECKED.length})
            </p>

            <ol className="mt-5 space-y-3 border-l-2 border-dashed border-red/30 pl-5 sm:pl-6">
              {CHECKED.map((line, i) => (
                <li
                  key={line}
                  className="flex gap-3 font-serif text-[1rem] leading-[1.7] text-ink"
                >
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 font-mono text-[0.72rem] font-bold tracking-tight text-red"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
            <Annotation arrow="left" className="text-blue">
              <RevealText text="this is a dead end, not a trap door" />
            </Annotation>

            <Link
              href="/"
              className="border-2 border-ink bg-ink px-4 py-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-paper shadow-[3px_3px_0_rgba(28,25,23,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              back to home ↗
            </Link>
          </div>
        </Paper>
      </div>

      <div className="mt-10 flex items-start gap-2 self-start pl-2">
        <Arrow dir="up" className="mt-1 h-4 w-8 text-ink-faint" />
        <p className="hand max-w-[18rem] text-ink-soft">
          <RevealText text="or ask kuntal in the corner — he might know where you meant to go." />
        </p>
      </div>
    </div>
  );
}
