import BackButton from "@/components/common/BackButton";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { experiences } from "@/config/Experience";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { Divider, SectionHeading } from "@/components/paper";
import { EducationNote } from "@/components/landing/Experience";

export const metadata = getMetadata("/work-experience");

export default function WorkExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-8">
      <BackButton href="/#experience" />

      <SectionHeading
        index={String(experiences.length).padStart(2, "0")}
        kicker="field notes"
        title="Where I've been building"
        note="every entry, every note. newest first."
        className="mt-8"
      />

      <Divider className="mb-10" />

      <ExperienceList experiences={experiences} />

      <div className="mt-10">
        <EducationNote />
      </div>
    </div>
  );
}
