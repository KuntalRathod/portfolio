import { Annotation, Paper, Stamp, Tape } from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";
import { StampReveal } from "@/components/paper/StampReveal";
import MusicSticker from "@/components/common/MusicSticker";

const BRANCHES = ["web apps", "ai", "backend systems", "architecture", "humans"];

export default function About() {
  return (
    <section
      id="notes"
      aria-labelledby="notes-title"
      className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* the notebook page */}
        <div className="rise lg:col-span-8">
          <Paper
            tilt={-0.6}
            className="ruled-paper relative px-6 pb-10 pt-12 sm:px-10 md:px-14"
          >
            <Tape className="left-8 -top-3" rotate={-5} />
            <Tape className="right-10 -top-3" rotate={4} />

            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="notes-title"
                className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.24em] text-ink"
              >
                Engineering notes / 01
              </h2>
              <span className="label hidden sm:inline">page 01 of 01</span>
            </div>

            {/* red margin line, like a real notebook */}
            <div
              aria-hidden
              className="absolute inset-y-0 left-4 w-px bg-red/25 sm:left-7"
            />

            <blockquote className="mt-8 font-cormorant text-[clamp(1.6rem,4vw,2.6rem)] leading-[1.25] text-ink">
              “I don&apos;t just build web apps —
              <br className="hidden sm:block" /> I build software that
              interacts with{" "}
              <span className="bg-[#f6e07a]/60 px-1 box-decoration-clone">
                the real world.
              </span>
              ”
            </blockquote>

            {/* the branch doodle */}
            <ul className="mt-7 space-y-1 pl-6 font-mono text-[0.8rem] text-ink-soft sm:pl-16">
              {BRANCHES.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span aria-hidden className="text-red">
                    ↳
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <p className="mt-9 max-w-2xl font-serif text-[1.02rem] leading-[1.75] text-ink-soft">
              My work spans{" "}
              <strong className="font-semibold text-ink underline decoration-blue/50 decoration-2 underline-offset-4">
                full-stack web development, backend engineering, system design, and AI
              </strong>{" "}
              — products that hold up in production, from the interface down to the
              architecture behind it, including financial systems and business
              software. I care about clean architecture, performance, and
              building systems that{" "}
              <strong className="font-semibold text-ink">
                scale beyond the first release.
              </strong>
            </p>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <Annotation className="text-blue">
                <RevealText text="— architecture is just the part you can't refactor later" />
              </Annotation>
              <StampReveal>
                <Stamp tone="red" className="rotate-[3deg]">
                  read twice
                </Stamp>
              </StampReveal>
            </div>
          </Paper>
        </div>

        {/* margin column: an index card */}
        <aside className="rise relative lg:col-span-4 lg:pt-16">
          <Paper tilt={1.4} className="grid-paper p-5" torn>
            <span className="label text-red">{"// note"}</span>
            <p className="mt-3 font-mono text-[0.78rem] leading-relaxed text-ink-soft">
              The interesting problems are rarely in the UI. They live in the
              seams — where the app, the backend, the model and the device have
              to agree on what just happened.
            </p>
            <div aria-hidden className="rule-hand my-4" />
            <p className="hand text-ink">
              <RevealText text="this is the part nobody screenshots." />
            </p>
          </Paper>

          {/* a small hidden easter egg, well below the fold */}
          <MusicSticker className="mt-10" />
        </aside>
      </div>
    </section>
  );
}
