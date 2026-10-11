import { skillCategories, skillsConfig } from "@/config/Skills";
import { Paper, SectionHeading, Tape, tiltAt } from "@/components/paper";

/** label-maker tape colours, one per shelf (same order as skillCategories) */
const STRIP_COLORS = [
  "var(--color-ink)",
  "var(--color-blue)",
  "var(--color-green)",
  "var(--color-mustard)",
  "var(--color-red)",
];

export default function Skills() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading
        index="03"
        kicker="toolbox"
        title={<span id="stack-title">Tools I keep around</span>}
        note="inventory sheet. no proficiency bars — they were never honest anyway."
      />

      <div className="rise">
        <Paper tilt={-0.4} className="relative px-5 py-8 sm:px-10 sm:py-10">
          <Tape className="left-1/2 -top-3 -translate-x-1/2" rotate={2} />

          <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
            <span className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-ink">
              inventory / workbench
            </span>
            <span className="label">{skillsConfig.length} items</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => {
              const items = skillsConfig.filter((s) => s.category === category);
              if (!items.length) return null;

              return (
                <div key={category} className="relative">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.2em] text-ink">
                      {category}
                    </h3>
                    <span aria-hidden className="font-mono text-[0.7rem] text-ink-faint">
                      ({items.length})
                    </span>
                  </div>
                  <div
                    aria-hidden
                    className="mt-1.5 h-px w-full bg-ink/20"
                  />

                  {/* each tool is a strip off a label maker, stuck on slightly crooked */}
                  <ul className="mt-4 flex flex-wrap gap-x-2.5 gap-y-3">
                    {items.map((skill) => (
                      <li key={skill.name}>
                        <span
                          className="label-strip cursor-default"
                          style={
                            {
                              "--strip": STRIP_COLORS[skillCategories.indexOf(category)],
                              "--label-tilt": `${tiltAt(skillsConfig.indexOf(skill))}deg`,
                            } as React.CSSProperties
                          }
                        >
                          {/* the logo sits on a small paper window, so dark logos stay visible */}
                          <span
                            aria-hidden
                            className="grid size-5 shrink-0 place-items-center rounded-[2px] bg-paper-card text-ink [&_svg]:size-3.5"
                          >
                            {skill.icon}
                          </span>
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="mt-10 border-t border-dashed border-ink/25 pt-4 font-mono text-[0.7rem] text-ink-faint">
            {"// the list is the boring part. what matters is which ones I reach for first, and why."}
          </p>
        </Paper>
      </div>
    </section>
  );
}
