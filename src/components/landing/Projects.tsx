import { type Projects, projects } from "@/config/Projects";
import { ProjectFilm } from "@/components/Projects/ProjectFilm";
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

      <div className="flex flex-col gap-10">
        <ProjectFilm projects={projects} />
        {/* the gap at the end of an odd row gets the closing note */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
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
