"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "next-view-transitions";
import { PaperImage } from "@/components/common/PaperImage";
import { type Projects } from "@/config/Projects";
import { Stamp } from "@/components/paper";
import { cn } from "@/lib/utils";

const ACCENT = {
  emerald: "text-green",
  blue: "text-blue",
  purple: "text-red",
  amber: "text-mustard",
  rose: "text-red",
  cyan: "text-blue",
} as const;

const pad = (n: number) => String(n + 1).padStart(3, "0");

/** first sentence only; the full text lives in the case study */
const lead = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

/** a row of square sprocket holes, punched out of the film */
const HOLES =
  "h-2 bg-[repeating-linear-gradient(90deg,var(--color-paper)_0_9px,transparent_9px_20px)] opacity-90";

function Frame({ project, index, total }: { project: Projects; index: number; total: number }) {
  const accent = ACCENT[project.colorTheme ?? "emerald"];
  const link = "marker-link font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em]";
  return (
    <li
      className="w-[min(84vw,470px)] shrink-0 snap-start"
      aria-label={`${project.name}, frame ${index + 1} of ${total}`}
    >
      {/* the film: sprocket holes, the picture, a frame number */}
      <div className="bg-ink px-0 py-3">
        <div aria-hidden className={cn(HOLES, "mb-3")} />
        <div className="px-4">
          {project.image ? (
            <div className="overflow-hidden bg-paper-card">
              <PaperImage
                src={project.image}
                alt={`${project.name} screenshot`}
                width={800}
                height={450}
                loading="lazy"
                sizes="(max-width: 640px) 84vw, 440px"
                wrapperClassName="flex aspect-[16/10] w-full items-center justify-center bg-paper-card"
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="grid-paper flex aspect-[16/10] flex-col justify-between bg-paper-card p-3">
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-faint">
                spec sheet · screenshot on the way
              </span>
              <span className="hand text-ink-soft">{project.technologies.map((t) => t.name).join(" + ")}</span>
            </div>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between px-4 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper">
          <span aria-hidden>▸ {pad(index)}</span>
          <span aria-hidden>{pad(index)}A</span>
        </div>
        <div aria-hidden className={cn(HOLES, "mt-3")} />
      </div>
      {/* the caption, written under the frame */}
      <div className="flex flex-col gap-2.5 px-4 pb-2 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[clamp(1.5rem,3.4vw,2rem)] uppercase leading-none text-ink">{project.name}</h3>
          {project.isCompleted ? (
            <Stamp tone="green" dot>
              live
            </Stamp>
          ) : (
            <Stamp tone="mustard" dot>
              in progress
            </Stamp>
          )}
        </div>
        {project.placeholderText && (
          <p className={cn("font-mono text-[0.66rem] uppercase tracking-[0.14em]", accent)}>{project.placeholderText}</p>
        )}
        <p className="font-serif text-[0.95rem] leading-[1.6] text-ink-soft">{lead(project.description)}</p>
        <p className="font-mono text-[0.66rem] text-ink-faint">
          {project.technologies.map((t) => t.name).join(" · ")}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-dashed border-ink/25 pt-3">
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer" className={cn(link, "text-ink")}>
              live ↗
            </a>
          )}
          {project.gitHub && (
            <a href={project.gitHub} target="_blank" rel="noreferrer" className={cn(link, "text-ink")}>
              source ↗
            </a>
          )}
          {project.caseStudy && project.slug && (
            <Link href={`/projects/${project.slug}`} data-sound="flip" className={cn(link, accent)}>
              case study →
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

/**
 * The projects as a strip of film: sprocket holes, one frame per project, a caption under each.
 * Swipe, drag the scrollbar, use the arrow keys or the two buttons to wind it along.
 */
export function ProjectFilm({ projects }: { projects: Projects[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);

  const frameWidth = () => track.current?.firstElementChild?.getBoundingClientRect().width ?? 1;

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAt(Math.min(projects.length - 1, Math.round(el.scrollLeft / frameWidth())));
  }, [projects.length]);

  useEffect(() => {
    onScroll();
  }, [onScroll]);

  const wind = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * frameWidth(), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid size-10 place-items-center border-2 border-ink bg-paper-card font-mono text-lg text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-35 disabled:hover:translate-y-0";

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="hand text-ink-soft" aria-live="polite">
          frame {at + 1} of {projects.length} — wind it along
        </p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => wind(-1)} disabled={at === 0} aria-label="previous project">
            ←
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => wind(1)}
            disabled={at === projects.length - 1}
            aria-label="next project"
          >
            →
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="projects, scroll sideways"
        className="-mx-5 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:thin] sm:-mx-8 sm:px-8"
      >
        {projects.map((p, i) => (
          <Frame key={p.name} project={p} index={i} total={projects.length} />
        ))}
      </ul>
    </div>
  );
}
