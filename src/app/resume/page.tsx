import BackButton from "@/components/common/BackButton";
import { resumeConfig } from "@/config/Resume";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { Divider, Paper, SectionHeading, Tape } from "@/components/paper";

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

      <Paper tilt={-0.5} className="relative p-3 sm:p-4">
        <Tape className="left-1/2 -top-3 -translate-x-1/2" rotate={3} />
        <iframe
          src={resumeConfig.embedUrl}
          title="Kuntal Rathod — résumé"
          className="min-h-[80vh] w-full border border-ink/20 bg-paper-card"
        />
      </Paper>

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
