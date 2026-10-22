import { type Projects, projects } from "@/config/Projects";
import { ProjectCard } from "@/components/Projects/ProjectCard";
import { Annotation, SectionHeading } from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";

export default function Projects() {
  if (!projects.length) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative mx-auto w-full max-w-[1240px] scroll-mt-14 px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="relative">
        <SectionHeading
          index={`001 → ${String(projects.length).padStart(3, "0")}`}
          kicker="project archive"
          title={<span id="projects-title">Things I&apos;ve built</span>}
          note="some survived production. some taught me something."
        />
        <Annotation
          arrow="down"
          className="absolute right-0 top-14 hidden rotate-[3deg] text-blue xl:flex"
        >
          <RevealText text="pick one up" />
        </Annotation>
      </div>

      <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2">
        {projects.map((project: Projects, index: number) => (
          <div
            key={project.name}
            className={index === projects.length - 1 && projects.length % 2 === 1 ? "lg:mt-6" : ""}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}

        {/* the gap at the end of an odd row gets the closing note */}
        <div className="flex flex-col justify-end gap-4 pb-4 lg:pl-6">
          <p className="hand max-w-xs text-ink-soft">
            <RevealText
              text={`${projects.length} on file — each one shipped, broke, and got fixed at least once.`}
            />
          </p>
          <p className="max-w-md font-mono text-[0.72rem] leading-relaxed text-ink-faint">
            {"// archive is append-only. nothing here has been quietly deleted."}
          </p>
          <a
            href="/projects"
            className="marker-link w-fit font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink"
          >
            open the full archive ↗
          </a>
        </div>
      </div>
    </section>
  );
}
