import BackButton from "@/components/common/BackButton";
import { ProjectList } from "@/components/Projects/ProjectGrid";
import { projects } from "@/config/Projects";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { Divider, SectionHeading } from "@/components/paper";

export const metadata = getMetadata("/projects");

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-8">
      <BackButton href="/#projects" />

      <SectionHeading
        index={`001 → ${String(projects.length).padStart(3, "0")}`}
        kicker="project archive"
        title="Things I've built"
        note="the complete file. same entries as the front page, nothing trimmed."
        className="mt-8"
      />

      <Divider className="mb-10" />

      <ProjectList projects={projects} />
    </div>
  );
}
