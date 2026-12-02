import { Annotation, Paper, Stamp, Tape } from "@/components/paper";
import { StampReveal } from "@/components/paper/StampReveal";
import { openSource } from "@/config/OpenSource";

/** a merged pull request, filed like a slip of paper clipped under the activity log */
export function OpenSourceSlip() {
  return (
    <div className="mt-10 flex flex-col gap-8">
      {openSource.map((pr) => (
        <Paper key={pr.url} tilt={-0.8} className="relative max-w-[640px] px-6 py-6 sm:px-8">
          <Tape className="absolute -top-3 left-8" rotate={-3} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="label">open source · first merged pr</span>
            <StampReveal>
              <Stamp tone="green" dot>
                merged
              </Stamp>
            </StampReveal>
          </div>

          <h3 className="mt-3 font-mono text-[0.9rem] font-bold leading-snug text-ink">{pr.title}</h3>
          <p className="mt-1 font-mono text-[0.72rem] text-ink-soft">
            <a href={pr.repoUrl} target="_blank" rel="noreferrer" className="marker-link text-ink">
              {pr.repo}
            </a>{" "}
            · {pr.stars} stars
          </p>

          {/* the bug, as two lines of code */}
          <ul className="mt-4 space-y-1.5 border-y border-dashed border-ink/30 py-3 font-mono text-[0.78rem]">
            {pr.cases.map((c) => (
              <li key={c} className="flex flex-wrap items-baseline gap-x-3">
                <code className="min-w-[8.5rem] text-ink">{c}</code>
                <span className="text-red line-through decoration-1">no call edge</span>
                <span aria-hidden className="text-ink-faint">
                  →
                </span>
                <span className="text-green">call resolved</span>
              </li>
            ))}
          </ul>

          <p className="mt-3 max-w-[52ch] font-serif text-[0.92rem] leading-snug text-ink-soft">{pr.summary}</p>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-faint">
              +{pr.additions} −{pr.deletions} · {pr.files} files · {pr.mergedOn}
            </span>
            <a
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              className="marker-link font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink"
            >
              read the pull request ↗
            </a>
          </div>

          <Annotation className="mt-3 text-blue">my first one. more to come.</Annotation>
        </Paper>
      ))}
    </div>
  );
}
