import { Link } from "next-view-transitions";
import { projects } from "@/config/Projects";
import { ProjectCompact } from "@/components/Projects/ProjectCompact";
import { SectionHeading } from "@/components/paper";

export default function Projects() {
  if (!projects.length) return null;
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative mx-auto w-full max-w-[1240px] scroll-mt-14 px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading
        index={`001 → ${String(projects.length).padStart(3, "0")}`}
        kicker="project archive"
        title={<span id="projects-title">Things I&apos;ve built</span>}
        note="some survived production. some taught me something."
      />
      <div className="flex flex-col gap-8">
        <ProjectCompact projects={projects} />
        <Link
          href="/projects"
          className="marker-link w-fit font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink"
        >
          open the full archive ↗
        </Link>
      </div>
    </section>
  );
}
