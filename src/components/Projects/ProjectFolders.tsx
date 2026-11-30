import { Link } from "next-view-transitions";
import { PaperImage } from "@/components/common/PaperImage";
import { type Projects } from "@/config/Projects";
import { cn } from "@/lib/utils";

/** first sentence only; the full text and the stack live in the case study */
const lead = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

// the front edge of a folder, tab included (321 x 241)
const FLAP =
  "M0 25C0 11.19 11.19 0 25 0H136.08C143.04 0 149.69 2.9 154.42 8L178.08 33.53C182.81 38.64 189.46 41.54 196.42 41.54H296C309.81 41.54 321 52.73 321 66.54V216C321 229.81 309.81 241 296 241H25C11.19 241 0 229.81 0 216V25Z";

const lift = "transition-[translate,rotate] duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] motion-reduce:transition-none";

/** A small paper folder. Hover or focus opens the flap and the screenshot slides up. */
function Folder({ image }: { image?: string }) {
  return (
    <div className="relative h-[162px] w-[193px]" aria-hidden>
      <div className="absolute left-0 top-0 h-[270px] w-[321px] origin-top-left scale-[0.6] [perspective:800px]">
        <div className="absolute inset-0 rounded-[25px] border border-ink/25 bg-paper-3 shadow-[inset_0_0_6px_2px_rgba(255,255,255,0.4)]" />

        {/* one sheet: the landing page at its real 16:10 shape, nothing cropped */}
        <div
          className={cn(
            "absolute left-[20px] top-3 aspect-[8/5] w-[281px] overflow-hidden rounded-[10px] border border-ink/25 bg-paper-card shadow-[0_2px_8px_rgba(28,25,23,0.12)]",
            lift,
            "-translate-y-[18px] group-hover:-translate-y-[142px] group-focus-within:-translate-y-[142px]",
          )}
        >
          {image ? (
            <PaperImage
              src={image}
              alt=""
              width={562}
              height={351}
              loading="lazy"
              sizes="281px"
              wrapperClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid-paper h-full w-full" />
          )}
        </div>

        <svg
          viewBox="0 0 321 241"
          width="321"
          height="241"
          fill="none"
          className="absolute bottom-0 left-0 origin-bottom transition-transform duration-500 ease-out [transform:rotateX(-12deg)] group-hover:[transform:rotateX(-42deg)] group-focus-within:[transform:rotateX(-42deg)] motion-reduce:transition-none"
        >
          <path d={FLAP} className="fill-paper-2 stroke-ink" strokeOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

export function ProjectFolders({ projects }: { projects: Projects[] }) {
  const base = "relative inline-flex items-center gap-1.5 font-mono text-[0.62rem] transition-colors";
  const caseLink = cn(base, "rounded-full bg-ink px-2.5 py-1 uppercase tracking-[0.08em] text-paper-card hover:bg-ink-soft");
  const liveLink = cn(base, "uppercase tracking-[0.08em] text-ink-soft hover:text-green");
  const codeLink = cn(base, "rounded-[3px] border border-ink/30 px-1.5 py-1 text-ink-soft hover:border-ink hover:text-ink");

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-6 gap-y-12 pt-24">
      {projects.map((p) => {
        const caseHref = p.caseStudy && p.slug ? `/projects/${p.slug}` : null;
        const primary = caseHref ?? p.liveLink ?? p.gitHub;
        const folder = <Folder image={p.image} />;

        return (
          <li key={p.name} className="group flex flex-col gap-4">
            {caseHref ? (
              <Link href={caseHref} data-sound="flip" aria-label={`${p.name} case study`} className="w-fit">
                {folder}
              </Link>
            ) : primary ? (
              <a href={primary} target="_blank" rel="noreferrer" aria-label={p.name} className="w-fit">
                {folder}
              </a>
            ) : (
              <div className="w-fit">{folder}</div>
            )}

            <div className="min-w-0">
              <h3 className="flex items-center gap-2 text-[1.05rem] uppercase leading-none text-ink">
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", p.isCompleted ? "bg-green" : "bg-mustard")}
                />
                <span className="sr-only">{p.isCompleted ? "live: " : "in progress: "}</span>
                {p.name}
              </h3>
              <p className="mt-1.5 font-serif text-[0.9rem] leading-snug text-ink-soft">{lead(p.description)}</p>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/20 pt-3">
              {caseHref && (
                <Link href={caseHref} data-sound="flip" className={caseLink}>
                  case study
                </Link>
              )}
              {p.liveLink && (
                <a href={p.liveLink} target="_blank" rel="noreferrer" className={liveLink}>
                  <span aria-hidden className="size-1.5 rounded-full bg-green" />
                  live
                </a>
              )}
              {p.gitHub && (
                <a href={p.gitHub} target="_blank" rel="noreferrer" className={codeLink}>
                  <span aria-hidden>&lt;/&gt;</span> code
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
