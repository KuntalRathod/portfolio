import { Link } from "next-view-transitions";
import { PaperImage } from "@/components/common/PaperImage";
import { type Projects } from "@/config/Projects";
import { ProjectShot } from "@/components/Projects/ProjectShot";
import { cn } from "@/lib/utils";

/** first sentence only; the full text and the stack live in the case study */
const lead = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};


/**
 * Decorative copper rope that sags between the pins.
 * Pure SVG, behind the cards, ignores the pointer. Each column draws one 640-wide span so
 * neighbouring columns join into a single rope.
 */
function Rope({ id }: { id: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 640 44"
      className="pointer-events-none absolute -inset-x-4 top-0 z-0 w-[calc(100%+2rem)] overflow-visible"
    >
      {/* rope: two soft scallops, ends level so rows join; pins sit on the peak */}
      <path d="M0 10 Q160 36 320 10 Q480 36 640 10" fill="none" stroke="#6b4a2f" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M0 10 Q160 36 320 10 Q480 36 640 10" fill="none" stroke="#b87a45" strokeWidth="1.1" strokeDasharray="3 3" strokeLinecap="round" />
      {/* a small curl of slack rope on each scallop */}
      <path d="M150 20 c-5 -2 -6 7 0 6 c6 -1 5 -9 -1 -7" fill="none" stroke="#8a5e3a" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M470 20 c-5 -2 -6 7 0 6 c6 -1 5 -9 -1 -7" fill="none" stroke="#8a5e3a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
/**
 * Deliberately plain: a screenshot, a name, one sentence, a few links.
 * No tilt, tape, chips or stamps; the paper and the type do the work.
 */
export function ProjectList({ projects }: { projects: Projects[] }) {
  const link = "marker-link font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink";
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <li key={project.name} className="group relative pt-10">
          <Rope id={i} />
          <div
            className="sway flex flex-col border border-ink/15 bg-paper-card p-3 pb-5 shadow-[0_6px_14px_-8px_rgba(28,25,23,0.45)]"
            style={{ animationDelay: `${-i * 1.7}s`, animationDuration: `${7 + (i % 3)}s` }}
          >
            <span aria-hidden className="absolute -top-[34px] left-1/2 z-10 h-[46px] w-3 -translate-x-1/2">
              <span className="absolute inset-0 rounded-[2px] border border-ink/70 bg-mustard shadow-[0_2px_3px_rgba(28,25,23,0.35)]" />
              <span className="absolute inset-x-0 bottom-0 top-[56%] border-t border-ink/70 bg-ink/15" />
              <span className="absolute left-1/2 top-[30%] h-[14%] w-[140%] -translate-x-1/2 rounded-full bg-ink/70" />
            </span>
          {project.image ? (
            (() => {
              const shot = (
                <PaperImage
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={800}
                  height={450}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 560px"
                  wrapperClassName="flex aspect-[16/9] w-full items-center justify-center"
                  className="h-full w-full object-contain"
                />
              );
              if (project.caseStudy && project.slug)
                return (
                  <ProjectShot href={`/projects/${project.slug}`} label={["case", "study"]} name={project.name}>
                    {shot}
                  </ProjectShot>
                );
              if (project.liveLink)
                return (
                  <ProjectShot href={project.liveLink} external label={["visit", "site"]} name={project.name}>
                    {shot}
                  </ProjectShot>
                );
              return <div className="overflow-hidden border border-ink/30 bg-paper-card">{shot}</div>;
            })()
          ) : (
            <div className="grid-paper flex aspect-[16/9] items-end border border-dashed border-ink/30 p-3">
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-ink-faint">
                screenshot soon
              </span>
            </div>
          )}
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="text-[1.5rem] uppercase leading-none text-ink">{project.name}</h3>
            <span
              className={cn(
                "shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.18em]",
                project.isCompleted ? "text-green" : "text-mustard",
              )}
            >
              {project.isCompleted ? "● live" : "● in progress"}
            </span>
          </div>
          <p className="mt-2 font-serif text-[1rem] leading-[1.6] text-ink-soft">{lead(project.description)}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noreferrer" className={link}>
                live ↗
              </a>
            )}
            {project.gitHub && (
              <a href={project.gitHub} target="_blank" rel="noreferrer" className={link}>
                source ↗
              </a>
            )}
            {project.caseStudy && project.slug && (
              <Link href={`/projects/${project.slug}`} data-sound="flip" className={link}>
                case study →
              </Link>
            )}
          </div>
          <span className="sr-only">project {i + 1} of {projects.length}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
