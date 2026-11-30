"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { type Projects } from "@/config/Projects";
import { cn } from "@/lib/utils";

/** first sentence only; the full text and the stack live in the case study */
const lead = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

/**
 * Plain rows, no boxes. On a mouse, hovering a row floats its screenshot next to the
 * cursor; on touch the screenshot sits under the text instead. The whole row opens the
 * case study (or the live site when there isn't one).
 */
export function ProjectIndex({ projects }: { projects: Projects[] }) {
  const [active, setActive] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);
  const link = "relative z-10 marker-link font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink";

  const move = (e: React.PointerEvent) => {
    if (float.current) float.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 90}px, 0)`;
  };

  return (
    <div onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-ink/40">
        {projects.map((project, i) => {
          const href = project.caseStudy && project.slug ? `/projects/${project.slug}` : project.liveLink;
          const external = !(project.caseStudy && project.slug);
          const name = (
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none">
              {project.name}
            </span>
          );
          const nameClass =
            "text-[clamp(1.7rem,3.4vw,2.6rem)] uppercase leading-none text-ink after:absolute after:inset-0 after:content-['']";
          return (
            <li
              key={project.name}
              onPointerEnter={() => project.image && setActive(i)}
              className="group relative border-b border-ink/40 py-6 transition-colors hover:bg-ink/[0.03]"
            >
              <div className="grid grid-cols-[2.2rem_1fr] items-baseline gap-x-3 gap-y-2 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:gap-x-6">
                <span className="font-mono text-[0.7rem] tracking-[0.18em] text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="md:col-start-2">
                  {href ? (
                    external ? (
                      <a href={href} target="_blank" rel="noreferrer" className={nameClass}>
                        {name}
                      </a>
                    ) : (
                      <Link href={href} data-sound="flip" className={nameClass}>
                        {name}
                      </Link>
                    )
                  ) : (
                    <span className={nameClass}>{name}</span>
                  )}
                </h3>
                <p className="col-start-2 font-serif text-[1rem] leading-[1.55] text-ink-soft md:col-start-3">
                  {lead(project.description)}
                </p>
                <div className="col-start-2 flex flex-wrap items-baseline gap-x-5 gap-y-1.5 md:col-start-4 md:justify-end">
                  <span
                    className={cn(
                      "font-mono text-[0.64rem] uppercase tracking-[0.18em]",
                      project.isCompleted ? "text-green" : "text-mustard",
                    )}
                  >
                    {project.isCompleted ? "● live" : "● in progress"}
                  </span>
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className={link}>
                      visit ↗
                    </a>
                  )}
                  {project.gitHub && (
                    <a href={project.gitHub} target="_blank" rel="noreferrer" className={link}>
                      source ↗
                    </a>
                  )}
                </div>
                {project.image && (
                  <div className={"col-start-2 mt-2 w-full max-w-[320px] [@media(hover:hover)_and_(pointer:fine)]:hidden"}>
                    <Image
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      width={640}
                      height={360}
                      loading="lazy"
                      sizes="320px"
                      className="aspect-video w-full border border-ink/30 bg-paper-card object-contain"
                    />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* mouse only: the screenshot follows the cursor */}
      <div
        ref={float}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-40 hidden aspect-video w-[340px] border border-ink/40 bg-paper-card shadow-[0_10px_24px_-12px_rgba(28,25,23,0.5)] transition-opacity duration-200",
          "[@media(hover:hover)_and_(pointer:fine)]:block",
          active === null ? "opacity-0" : "opacity-100",
        )}
      >
        {projects.map(
          (p, i) =>
            p.image && (
              <Image
                key={p.name}
                src={p.image}
                alt=""
                fill
                sizes="340px"
                className={cn("object-contain", active === i ? "opacity-100" : "opacity-0")}
              />
            ),
        )}
      </div>
    </div>
  );
}
