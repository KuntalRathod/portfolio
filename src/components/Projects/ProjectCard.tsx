import Image from "next/image";
import { Link } from "next-view-transitions";

import { type Projects } from "@/config/Projects";
import { Paper, Stamp, Tape, tiltAt } from "@/components/paper";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Projects;
  index: number;
}

/** the config's colour themes, translated into ink-on-paper accents */
const ACCENT = {
  emerald: { text: "text-green", border: "border-green", wash: "bg-green/[0.07]" },
  blue: { text: "text-blue", border: "border-blue", wash: "bg-blue/[0.07]" },
  purple: { text: "text-red", border: "border-red", wash: "bg-red/[0.06]" },
  amber: { text: "text-mustard", border: "border-mustard", wash: "bg-mustard/[0.08]" },
  rose: { text: "text-red", border: "border-red", wash: "bg-red/[0.06]" },
  cyan: { text: "text-blue", border: "border-blue", wash: "bg-blue/[0.07]" },
} as const;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const accent = ACCENT[project.colorTheme ?? "emerald"];
  const num = String(index + 1).padStart(3, "0");

  return (
    <div className="rise h-full">
      <Paper
        tilt={tiltAt(index) * 0.7}
        className="group flex h-full flex-col p-5 sm:p-6"
      >
        <Tape
          className={cn("-top-3 w-16", index % 2 ? "right-8" : "left-8")}
          rotate={index % 2 ? 5 : -5}
        />

        {/* header */}
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-faint">
            project / {num}
          </span>
          {project.isCompleted ? (
            <Stamp tone="green" dot pulse>
              live
            </Stamp>
          ) : (
            <Stamp tone="mustard" dot>
              in progress
            </Stamp>
          )}
        </div>

        <h3 className="mt-3 text-[clamp(1.5rem,3.6vw,2.15rem)] uppercase leading-none text-ink">
          {project.name}
        </h3>
        {project.placeholderText && (
          <p
            className={cn(
              "mt-2 font-mono text-[0.72rem] uppercase tracking-[0.14em]",
              accent.text,
            )}
          >
            {project.placeholderText}
          </p>
        )}

        {/* the artifact: a screenshot if there is one, otherwise a spec sheet */}
        <div
          className={cn(
            "relative mt-5 overflow-hidden border",
            accent.border,
            project.image ? "border-ink/25" : accent.wash,
          )}
        >
          {project.image ? (
            <div className="flex aspect-[16/9] w-full items-center justify-center bg-paper-2">
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                width={800}
                height={450}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 560px"
                className="h-full w-full object-contain saturate-[0.9] contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
          ) : (
            <div className="grid-paper flex aspect-[16/9] flex-col justify-between p-4">
              <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-faint">
                <span>spec sheet</span>
                <span>rev. {num}</span>
              </div>
              <p
                className={cn(
                  "font-display text-[clamp(1.3rem,4.6vw,2.4rem)] uppercase leading-[0.92] tracking-[-0.02em]",
                  accent.text,
                )}
              >
                {project.name}
              </p>
              <div className="flex items-end justify-between gap-3">
                <span className="hand text-ink-soft">
                  {project.technologies.map((t) => t.name).join(" + ")}
                </span>
                <span aria-hidden className="font-mono text-[0.6rem] text-ink-faint">
                  ▚▚▚
                </span>
              </div>
            </div>
          )}
        </div>

        {/* built with — as a margin note */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="hand mr-1 text-ink-soft">built with</span>
          {project.technologies.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper-2 px-2 py-0.5 font-mono text-[0.68rem] text-ink-soft"
            >
              <span className="size-3.5 [&_svg]:size-3.5">{tech.icon}</span>
              {tech.name}
            </span>
          ))}
        </div>

        <p className="mt-4 font-serif text-[0.95rem] leading-[1.7] text-ink-soft">
          {project.description}
        </p>

        {/* links */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-ink/25 pt-4">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="marker-link font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink"
            >
              live ↗
            </a>
          )}
          {project.gitHub && (
            <a
              href={project.gitHub}
              target="_blank"
              rel="noreferrer"
              className="marker-link font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink"
            >
              source ↗
            </a>
          )}
          {project.caseStudy && project.slug && (
            <Link
              href={`/projects/${project.slug}`}
              data-sound="flip"
              className={cn(
                "marker-link font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em]",
                accent.text,
              )}
            >
              case study →
            </Link>
          )}
          <span className="reveal-note ml-auto hand text-[1.05rem] text-blue">
            go on, open it
          </span>
        </div>
      </Paper>
    </div>
  );
}
