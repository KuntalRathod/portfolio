import BackButton from "@/components/common/BackButton";
import { resumeConfig } from "@/config/Resume";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { Divider, SectionHeading } from "@/components/paper";
import { ResumeSheet } from "@/components/common/ResumeSheet";

export const metadata = getMetadata("/resume");

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-8">
      <BackButton href="/" />

      <SectionHeading
        index="00"
        kicker="one page"
        title="Résumé"
        note="the same story, compressed onto a single sheet."
        className="mt-8"
      />

      <Divider className="mb-10" />

      <ResumeSheet
        embedUrl={resumeConfig.embedUrl}
        downloadUrl={resumeConfig.downloadUrl}
      />

      <p className="mt-6 font-mono text-[0.72rem] text-ink-faint">
        {"// "}
        <a
          href={resumeConfig.url}
          target="_blank"
          rel="noreferrer"
          className="ink-link"
        >
          open in a new tab ↗
        </a>
      </p>
    </div>
  );
}
