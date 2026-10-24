import Image from "next/image";

import { type Experience, education, experiences } from "@/config/Experience";
import {
  Annotation,
  Divider,
  Paper,
  SectionHeading,
  Squiggle,
  Stamp,
  Tape,
} from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";
import { cn } from "@/lib/utils";

/** each entry is a different scrap of paper, same drawer */
const KINDS = [
  { surface: "grid-paper", tilt: -0.5, offset: "" },
  { surface: "paper-kraft", tilt: 0.7, offset: "md:ml-10" },
  { surface: "ruled-paper paper-mist", tilt: -0.9, offset: "md:mr-8" },
  { surface: "paper-sage", tilt: 1.1, offset: "md:ml-6" },
  { surface: "grid-paper paper-blush", tilt: -0.6, offset: "md:mr-12" },
  { surface: "paper-manila", tilt: 0.9, offset: "md:ml-4" },
  { surface: "ruled-paper paper-kraft", tilt: -1.1, offset: "" },
] as const;

export function ExperienceEntry({ exp, index }: { exp: Experience; index: number }) {
  const kind = KINDS[index % KINDS.length];
  const num = String(index + 1).padStart(2, "0");

  return (
    <div className={cn("rise", kind.offset)}>
    <Paper
      tilt={kind.tilt}
      className={cn("relative px-5 py-6 sm:px-8 sm:py-8", kind.surface)}
    >
      {index % 3 === 0 && <Tape className="left-6 -top-3" rotate={-6} />}

      {/* log line */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
        <span className="font-mono text-[0.8rem] uppercase tracking-[0.16em] text-ink-soft">
          <span className="text-red">entry {num}</span> — {exp.startDate} →{" "}
          {exp.isCurrent ? "now" : exp.endDate}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.8rem] text-ink-soft">
          <span aria-hidden className="text-red">◈</span>
          {exp.location}
        </span>
      </div>

      <div aria-hidden className="mt-3 h-px w-full bg-ink/15" />

      {/* company + role */}
      <div className="mt-5 flex items-start gap-4">
        <span className="relative mt-0.5 flex size-11 shrink-0 items-center justify-center border border-ink/30 bg-paper-card p-1.5">
          <Image
            src={exp.image}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            className="size-full object-contain saturate-[0.9]"
          />
        </span>

        <div className="min-w-0">
          <h3 className="inline-block text-[clamp(1.3rem,3.4vw,1.85rem)] uppercase leading-tight text-ink">
            {exp.company}
            <Squiggle className="mt-1 h-2.5 w-[92%]" />
          </h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.92rem] text-ink-soft">
            {exp.position}
            {exp.tag && (
              <span className="border border-mustard px-1.5 py-px text-[0.68rem] uppercase tracking-[0.12em] text-mustard">
                {exp.tag}
              </span>
            )}
          </p>
        </div>

        {exp.isCurrent && (
          <span className="ml-auto hidden sm:block">
            <Stamp tone="green" dot pulse>
              current
            </Stamp>
          </span>
        )}
      </div>

      {/* technologies */}
      <ul className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
        {exp.technologies.map((tech) => (
          <li key={tech.name}>
            <a
              href={tech.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper-2 px-2.5 py-1 font-mono text-[0.78rem] text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              <span className="size-4 [&_svg]:size-4">{tech.icon}</span>
              {tech.name}
            </a>
          </li>
        ))}
      </ul>

      {/* the notes themselves: closed by default. The whole summary is the click
          target, and while closed it shows a nudge to open it plus a faded peek
          at the first note, so it's obvious there's more underneath. */}
      <details className="group/notes mt-7">
        <summary className="group/summary block w-fit max-w-full cursor-pointer list-none marker:content-['']">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.82rem] uppercase tracking-[0.16em] text-red">
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className="relative inline-flex size-4 items-center justify-center border border-red text-[0.75rem] leading-none transition-transform group-open/notes:rotate-45"
              >
                +
                {/* a soft ring that pulses outward while the notes are closed */}
                <span className="pointer-events-none absolute inset-[-3px] animate-ping border border-red/50 group-open/notes:hidden" />
              </span>
              {/* highlighter swipe behind the label */}
              <span className="relative">
                <span
                  aria-hidden
                  className="absolute inset-x-[-3px] bottom-0 top-1/2 -z-0 -skew-x-6 bg-red/10 transition-colors group-hover/summary:bg-red/20 group-open/notes:bg-red/15"
                />
                <span className="relative z-10">
                  technical notes ({exp.description.length})
                </span>
              </span>
            </span>

            {/* handwritten nudge, gone once opened */}
            <span
              aria-hidden
              className="hand normal-case tracking-normal text-[1.05rem] text-blue transition-transform group-hover/summary:translate-x-1 group-open/notes:hidden"
            >
              tap to read the details →
            </span>
          </span>

          {/* faded peek at the first note, so the card visibly has more to say */}
          <span
            aria-hidden
            className="mt-3 block max-h-[3.6rem] max-w-prose overflow-hidden font-serif text-[1.0625rem] leading-[1.7] text-ink-soft [mask-image:linear-gradient(to_bottom,black_25%,transparent)] group-open/notes:hidden"
          >
            {exp.description[0]}
          </span>
        </summary>

        <ol className="mt-5 space-y-3.5 border-l-2 border-dashed border-red/30 pl-5 sm:pl-6">
          {exp.description.map((line, i) => (
            <li
              key={i}
              className="flex gap-3 font-serif text-[1.0625rem] leading-[1.7] text-ink"
            >
              <span
                aria-hidden
                className="mt-1 shrink-0 font-mono text-[0.72rem] font-bold tracking-tight text-red"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </details>

      {exp.website && (
        <div className="mt-6 flex justify-end">
          <a
            href={exp.website}
            target="_blank"
            rel="noreferrer"
            className="marker-link font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink"
          >
            visit website ↗
          </a>
        </div>
      )}
    </Paper>
    </div>
  );
}

/**
 * A small torn index card, same drawer as the job entries but deliberately
 * smaller and lighter — background, not competing with the work above it.
 */
export function EducationNote() {
  if (education.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-6">
      {education.map((ed) => (
        <div key={ed.institution} className="rise w-full max-w-xs">
          <Paper tilt={-1.2} className="grid-paper p-4" torn>
            <span className="label text-red">{"// education"}</span>
            <h4 className="mt-2 font-mono text-[0.86rem] font-bold uppercase leading-snug tracking-[0.04em] text-ink">
              {ed.degree}
            </h4>
            <p className="mt-1.5 font-serif text-[0.9rem] leading-relaxed text-ink-soft">
              {ed.institution}, {ed.location}
            </p>
            <div aria-hidden className="rule-hand my-3" />
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
              {ed.startYear} – {ed.endYear}
            </p>
          </Paper>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  if (experiences.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="relative">
        <SectionHeading
          index="02"
          kicker="field notes"
          title={<span id="experience-title">Where I&apos;ve been building</span>}
          note="logos, dates and notes exactly as they happened."
        />
        <Annotation className="absolute -top-2 right-0 hidden rotate-[-4deg] text-blue lg:block">
          <RevealText text="oldest at the bottom ↓" />
        </Annotation>
      </div>

      <div className="flex flex-col gap-10 md:gap-12">
        {experiences.map((exp, i) => (
          <ExperienceEntry key={exp.company} exp={exp} index={i} />
        ))}
      </div>

      <div className="mt-14">
        <EducationNote />
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <Divider className="max-w-[40%] flex-1" />
        <a
          href="/work-experience"
          className="marker-link font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink"
        >
          full work history ↗
        </a>
      </div>
    </section>
  );
}
