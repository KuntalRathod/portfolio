import { Link } from "next-view-transitions";

import SocialLinks from "@/components/common/SocialLinks";
import { PulseDot } from "@/components/paper";

const NAV = [
  { label: "home", href: "/#about" },
  { label: "work", href: "/#experience" },
  { label: "projects", href: "/#projects" },
  { label: "stack", href: "/#stack" },
  { label: "contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-ink bg-paper-2">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.2em] text-ink">
              © {year} Kuntal Rathod
            </p>
            <p className="mt-2 max-w-sm font-mono text-[0.72rem] leading-relaxed text-ink-soft">
              built by an engineer who still likes making things from scratch.
            </p>
            <p className="hand mt-4 text-ink-faint">
              thanks for scrolling this far.
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-10">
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

        <div aria-hidden className="rule-hand my-7" />

        <dl className="flex flex-wrap gap-x-8 gap-y-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-faint">
          <div className="flex items-center gap-2">
            <dt>status:</dt>
            <dd className="inline-flex items-center gap-1.5 text-green">
              <PulseDot />
              online
            </dd>
          </div>
          <div className="flex gap-2">
            <dt>location:</dt>
            <dd>internet</dd>
          </div>
          <div className="flex gap-2">
            <dt>version:</dt>
            <dd>2026.08</dd>
          </div>
          <div className="flex gap-2">
            <dt>built with:</dt>
            <dd>next.js + tailwind</dd>
          </div>
        </dl>
      </div>
    </footer>
  );
}
