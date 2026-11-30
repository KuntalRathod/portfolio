import { Link } from "next-view-transitions";
import { PaperImage } from "@/components/common/PaperImage";
import { type Projects } from "@/config/Projects";
import { cn } from "@/lib/utils";

/** first sentence only; the full text and the stack live in the case study */
const lead = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

/**
 * Small and quiet: a thumbnail, a name, one line, a few words as links.
 * No boxes, no icons, no decoration; the hairlines and the type do the work.
 */
export function ProjectCompact({ projects }: { projects: Projects[] }) {
  const link =
    "relative z-10 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink";
  return (
    <ul className="border-t border-ink/25">
      {projects.map((p) => {
        const caseHref = p.caseStudy && p.slug ? `/projects/${p.slug}` : null;
        const primary = caseHref ?? p.liveLink ?? p.gitHub;
        const nameClass =
          "text-[1.05rem] uppercase leading-none text-ink after:absolute after:inset-0 after:content-['']";
        return (
          <li
            key={p.name}
            className="group relative grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-ink/25 py-3.5 transition-colors hover:bg-ink/[0.025] md:grid-cols-[112px_minmax(0,1fr)_auto] md:gap-x-6"
          >
            {p.image ? (
              <PaperImage
                src={p.image}
                alt=""
                width={224}
                height={140}
                loading="lazy"
                sizes="112px"
                wrapperClassName="aspect-[8/5] w-full rounded-[3px] border border-ink/20 bg-paper-card"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="grid-paper aspect-[8/5] w-full rounded-[3px] border border-ink/20" />
            )}

            <div className="min-w-0">
              <h3 className="flex items-center gap-2">
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", p.isCompleted ? "bg-green" : "bg-mustard")}
                />
                <span className="sr-only">{p.isCompleted ? "live: " : "in progress: "}</span>
                {!primary ? (
                  <span className={nameClass}>{p.name}</span>
                ) : caseHref ? (
                  <Link href={caseHref} data-sound="flip" className={nameClass}>
                    {p.name}
                  </Link>
                ) : (
                  <a href={primary} target="_blank" rel="noreferrer" className={nameClass}>
                    {p.name}
                  </a>
                )}
              </h3>
              <p className="mt-1.5 font-serif md:truncate text-[0.92rem] leading-snug text-ink-soft">
                {lead(p.description)}
              </p>
            </div>

            <div className="col-start-2 flex items-center gap-x-4 md:col-start-3 md:justify-end">
              {caseHref && (
                <Link href={caseHref} data-sound="flip" className={link}>
                  case study
                </Link>
              )}
              {p.liveLink && (
                <a href={p.liveLink} target="_blank" rel="noreferrer" className={link}>
                  live ↗
                </a>
              )}
              {p.gitHub && (
                <a href={p.gitHub} target="_blank" rel="noreferrer" className={link}>
                  code ↗
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
