import { Link } from "next-view-transitions";
import { Icon } from "@/components/common/Icon";

import { FrostCloud } from "@/components/common/FrostCloud";
import SocialLinks from "@/components/common/SocialLinks";
import { ShortcutsHint } from "@/components/common/KeyboardShortcuts";
import { DateStamp } from "@/components/landing/DateStamp";
import { RevealText } from "@/components/paper/RevealText";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const NAV = [
  { label: "home", href: "/#about" },
  { label: "work", href: "/#experience" },
  { label: "projects", href: "/#projects" },
  { label: "stack", href: "/#stack" },
  { label: "contact", href: "/#contact" },
];

const BUILT_WITH = [
  { name: "Next.js", icon: "logos:nextjs-icon" },
  { name: "React", icon: "logos:react" },
  { name: "TypeScript", icon: "logos:typescript-icon" },
  { name: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
  { name: "shadcn/ui", icon: "simple-icons:shadcnui" },
  { name: "Motion", icon: "devicon:motion" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-ink bg-paper-2">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-start">
          <div>
            {/* the stamp shares the copyright line, so it adds no height of its own */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.2em] text-ink">
                © {year} Kuntal Rathod
              </p>
              <DateStamp />
            </div>
            <p className="mt-2 max-w-sm font-mono text-[0.72rem] leading-relaxed text-ink-soft">
              built by an engineer who still likes making things from scratch.
            </p>
            <p className="hand mt-4 text-ink-faint">
              <RevealText text="thanks for scrolling this far." />
            </p>

            <div className="mt-4 flex items-center gap-2">
              <span className="label">built with</span>
              <div className="flex items-center gap-1.5">
                {BUILT_WITH.map(({ name, icon }) => (
                  <Tooltip key={name}>
                    <TooltipTrigger asChild>
                      <span
                        tabIndex={0}
                        className="flex size-7 cursor-default items-center justify-center rounded-md text-ink-faint transition hover:text-ink hover:bg-ink/[0.06]"
                      >
                        <Icon icon={icon} className="size-4" />
                        <span className="sr-only">{name}</span>
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>{name}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>

            <p className="mt-3 font-mono text-[0.72rem] leading-relaxed text-ink-soft">
              this site is open source.{" "}
              <a
                href="https://github.com/KuntalRathod/portfolio"
                target="_blank"
                rel="noreferrer"
                className="marker-link text-ink"
              >
                read the code ↗
              </a>
            </p>

            <div className="mt-3">
              <ShortcutsHint />
            </div>
          </div>

          <div className="w-40 shrink-0 self-center justify-self-center">
            <FrostCloud background={false} />
          </div>

          <nav aria-label="Footer" className="flex gap-10 sm:justify-self-end">
            <div>
              <span className="label">index</span>
              <ul className="mt-2 space-y-1">
                {NAV.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="marker-link font-mono text-[0.74rem] capitalize text-ink-soft hover:text-ink"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="label">elsewhere</span>
              <SocialLinks size="sm" className="mt-3" />
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
}
