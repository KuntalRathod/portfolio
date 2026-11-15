import { Link } from "next-view-transitions";

import { type Projects } from "@/config/Projects";
import {
  Annotation,
  Divider,
  Paper,
  SectionHeading,
  Squiggle,
  Stamp,
  Tape,
} from "@/components/paper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PaperImage } from "@/components/common/PaperImage";
import { RevealText } from "@/components/paper/RevealText";
import { TickerNumber } from "@/components/paper/TickerNumber";
import { ApprovalDemo } from "@/components/Projects/ApprovalDemo";
import { PhotoStack } from "@/components/Projects/PhotoStack";
import { cn } from "@/lib/utils";

/** "380+" -> counts up to 380 and keeps the "+"; "100%" and "8%" work the same */
function CountValue({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      <TickerNumber value={m[1]} duration={1} />
      {m[2]}
    </>
  );
}

export default function CaseStudyView({ project }: { project: Projects }) {
  const cs = project.caseStudy;
  if (!cs) return null;

  // the pile needs real screenshots; until a project has them, show placeholders
  const hasScreens = cs.images.some((img) => img.src);

  return (
    <div className="mt-8">
      {/* ------------------------------------------------------- masthead */}
      <SectionHeading
        index="case file"
        kicker="project archive"
        title={
          <span className="relative inline-block">
            {project.name}
            <Squiggle className="mt-1 h-2.5 w-[90%]" />
          </span>
        }
        note={cs.tagline}
      />

      <div className="flex flex-wrap items-center gap-3">
        {project.isCompleted ? (
          <Stamp tone="green" dot pulse>
            shipped
          </Stamp>
        ) : (
          <Stamp tone="mustard" dot>
            in progress
          </Stamp>
        )}
        <span className="label">{cs.role}</span>
        <span className="label">{cs.timeline}</span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-ink/25 pt-4">
        {cs.demoUrl && (
          <a
            href={cs.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="marker-link font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink"
          >
            live app ↗
          </a>
        )}
        {project.gitHub && (
          <a
            href={project.gitHub}
            target="_blank"
            rel="noreferrer"
            className="marker-link font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink"
          >
            source ↗
          </a>
        )}
        {cs.apiUrl && (
          <a
            href={cs.apiUrl}
            target="_blank"
            rel="noreferrer"
            className="marker-link font-mono text-[0.75rem] text-ink-faint"
          >
            api ↗
          </a>
        )}
      </div>

      {/* ------------------------------------------------------ hero shot */}
      <ImageFrame
        caption={project.name + " — hero shot"}
        src={project.image || undefined}
        className="mt-8"
        wide
      />

      {/* --------------------------------------------------------- stats */}
      {cs.stats.length > 0 && (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cs.stats.map((s) => (
            <div
              key={s.label}
              className="border border-ink/20 bg-paper-card px-3 py-4 text-center shadow-[2px_2px_0_rgba(28,25,23,0.1)]"
            >
              <p className="font-display text-[clamp(1.5rem,4vw,2.1rem)] leading-none text-ink">
                <CountValue value={s.value} />
              </p>
              <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-faint">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ------------------------------------------------------ problem */}
      <section className="mt-14">
        <Header index="01" label="the real problem" />
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {cs.problem.map((p, i) => (
            <Paper
              key={p.label}
              tilt={i % 2 === 0 ? -0.6 : 0.6}
              className="px-4 py-5"
            >
              <span className="label text-red">{`0${i + 1}`}</span>
              <p className="mt-2 font-display text-[1rem] uppercase leading-tight text-ink">
                {p.label}
              </p>
              <p className="mt-2 font-serif text-[0.92rem] leading-[1.55] text-ink-soft">
                {p.detail}
              </p>
            </Paper>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------- approach */}
      <section className="mt-14">
        <Header index="02" label="the approach" note="build log, in order" />
        <ol className="mt-6 space-y-5 border-l-2 border-dashed border-blue/30 pl-5 sm:pl-6">
          {cs.approach.map((step, i) => (
            <li key={step.title} className="relative">
              <span
                aria-hidden
                className="absolute -left-[calc(1.25rem+7px)] top-0.5 flex size-5 items-center justify-center border border-blue bg-paper text-[0.6rem] font-bold text-blue sm:-left-[calc(1.5rem+7px)]"
              >
                {i + 1}
              </span>
              <p className="font-display text-[1.05rem] uppercase leading-tight text-ink">
                {step.title}
              </p>
              <p className="mt-1.5 font-serif text-[0.95rem] leading-[1.6] text-ink-soft">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------- try the approval step */}
      {project.slug === "paynudge" && (
        <section className="mt-14">
          <Header index="try it" label="the approval step" note="nothing is actually sent" />
          <ApprovalDemo className="mt-5" />
        </section>
      )}

      {/* -------------------------------------------------- architecture */}
      {cs.stack.length > 0 && (
        <section className="mt-14">
          <Header index="03" label="how it's built" />
          <Paper tilt={-0.4} className="grid-paper mt-5 px-5 py-6 sm:px-7">
            <dl className="grid gap-3 sm:grid-cols-2">
              {cs.stack.map((row) => (
                <div key={row.layer} className="flex items-baseline gap-3">
                  <dt className="w-20 shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-red">
                    {row.layer}
                  </dt>
                  <dd className="font-mono text-[0.82rem] leading-relaxed text-ink-soft">
                    {row.tech}
                  </dd>
                </div>
              ))}
            </dl>
          </Paper>
        </section>
      )}

      {/* -------------------------------------------------- feature drawers */}
      {cs.features.length > 0 && (
        <section className="mt-14">
          <Header index="04" label="what it does" note="click a drawer" />
          <div className="mt-5 border border-ink/20 bg-paper-card px-1 shadow-[3px_3px_0_rgba(28,25,23,0.1)] sm:px-3">
            <Accordion type="multiple" className="w-full">
              {cs.features.map((group, i) => (
                <AccordionItem
                  key={group.title}
                  value={group.title}
                  className="border-ink/15"
                >
                  <AccordionTrigger className="font-mono text-[0.8rem] uppercase tracking-[0.1em] text-ink hover:no-underline">
                    <span className="text-ink-faint">{`0${i + 1}`}</span>
                    {group.title}
                    <span className="ml-auto mr-2 font-mono text-[0.65rem] text-ink-faint">
                      {group.items.length}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 pl-1">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 font-serif text-[0.92rem] leading-[1.55] text-ink-soft"
                        >
                          <span aria-hidden className="mt-1.5 text-[0.5rem] text-green">
                            ●
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------- gallery */}
      {cs.images.length > 0 && (
        <section className="mt-14">
          <Header
            index="05"
            label="a few screens"
            note={hasScreens ? "a clipped pile of prints" : "images land here"}
          />
          {hasScreens ? (
            // key by project so moving between case studies starts a fresh pile
            <PhotoStack key={project.slug} images={cs.images} />
          ) : (
            // nothing to stack yet: keep the taped placeholders
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {cs.images.map((img) => (
                <ImageFrame key={img.caption} caption={img.caption} src={img.src} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* --------------------------------------------------- decisions */}
      {cs.decisions.length > 0 && (
        <section className="mt-14">
          <Header index="06" label="why, not just what" />
          <div className="mt-5 space-y-4">
            {cs.decisions.map((d) => (
              <div key={d.question} className="border-l-2 border-mustard pl-4">
                <p className="hand text-[1.1rem] text-mustard">
                  <RevealText text={d.question} />
                </p>
                <p className="mt-1 font-serif text-[0.95rem] leading-[1.6] text-ink-soft">
                  {d.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------- closing */}
      <Divider className="mt-16 mb-8" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Annotation arrow="left" className="text-blue">
          <RevealText text="that's the whole file" />
        </Annotation>
        <Link
          href="/projects"
          className="marker-link font-mono text-[0.75rem] uppercase tracking-[0.16em] text-ink"
        >
          ← back to the archive
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- sub-parts */

function Header({
  index,
  label,
  note,
}: {
  index: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="label shrink-0 text-red">
        {index} / {label}
      </span>
      <span aria-hidden className="rule-hand mt-1 hidden flex-1 sm:block" />
      {note && (
        <span className="hand shrink-0 text-ink-faint">
          <RevealText text={note} />
        </span>
      )}
    </div>
  );
}

/** a taped-up placeholder frame — drop a screenshot in `src` once it exists */
function ImageFrame({
  caption,
  src,
  wide = false,
  className,
}: {
  caption: string;
  src?: string;
  wide?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Tape className="left-1/2 -top-3 z-10 -translate-x-1/2" rotate={-3} />
      <figure className="bg-paper-card p-2.5 pb-3 shadow-[3px_4px_0_rgba(28,25,23,0.14)] ring-1 ring-ink/70">
        {src ? (
          <PaperImage
            src={src}
            alt={caption}
            fill
            sizes="(max-width: 640px) 100vw, 560px"
            wrapperClassName={cn(
              "w-full border border-ink/10 bg-paper-2",
              wide ? "aspect-[16/9]" : "aspect-[4/3]",
            )}
            className="object-contain"
          />
        ) : (
          <div
            className={cn(
              "grid-paper flex w-full flex-col items-center justify-center gap-2 border border-dashed border-ink/30 bg-paper-2 text-center",
              wide ? "aspect-[16/9]" : "aspect-[4/3]",
            )}
          >
            <span aria-hidden className="font-mono text-[1.4rem] text-ink-faint">
              ⌗
            </span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-faint">
              image coming soon
            </span>
          </div>
        )}
        <figcaption className="mt-2.5 px-1 font-mono text-[0.7rem] lowercase text-ink-soft">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}
