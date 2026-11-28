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
 * Deliberately plain: a screenshot, a name, one sentence, a few links.
 * No tilt, tape, chips or stamps; the paper and the type do the work.
 */
export function ProjectList({ projects }: { projects: Projects[] }) {
  const link = "marker-link font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink";
  return (
    <ul className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
      {projects.map((project, i) => (
        <li key={project.name} className="group flex flex-col">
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
        </li>
      ))}
    </ul>
  );
}
