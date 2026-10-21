"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import StrobiAvatar from "@/components/common/StrobiAvatar";
import ViewCounter from "@/components/common/ViewCounter";
import { SoundToggle } from "@/components/common/PaperSounds";
import { Tape } from "@/components/paper";

const navLinks = [
  { href: "/#about", label: "home" },
  { href: "/#experience", label: "work" },
  { href: "/#projects", label: "projects" },
  { href: "/#stack", label: "stack" },
  { href: "/#contact", label: "contact" },
];

const SECTION_IDS = navLinks.map((l) => l.href.split("#")[1]);

/**
 * A ruler strip: ink tick marks run along the bottom edge, a yellow
 * highlighter glows up behind the current link, and a small red needle
 * fades in on the ruler under it. Strobi hangs off the left end like
 * a sticker stuck over the edge. One slim row on every screen size.
 */
export default function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  /** which sections currently sit inside the "reading band" near the top */
  const inBandRef = useRef(new Set<string>());
  /**
   * While a nav click drives a smooth-scroll, ignore the observer so the
   * highlight lights straight on the clicked link instead of flickering
   * across every section on the way.
   */
  const navigatingRef = useRef(false);

  const pickActive = useCallback(() => {
    if (navigatingRef.current) return;
    // last section (in page order) that is inside the band wins
    let current = "";
    for (const id of SECTION_IDS) if (inBandRef.current.has(id)) current = id;
    // keep the previous link lit while scrolling through gaps between sections
    setActive((prev) => current || (window.scrollY < 80 ? "" : prev));
  }, []);

  // IntersectionObserver instead of a scroll listener: no per-scroll layout reads.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBandRef.current.add(entry.target.id);
          else inBandRef.current.delete(entry.target.id);
        }
        pickActive();
      },
      // thin band just under the header: a section is "current" when it crosses it
      { rootMargin: "-64px 0px -75% 0px", threshold: 0 },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pickActive]);

  // Escape closes the phone menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const id = href.split("#")[1];
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    setMenuOpen(false);
    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
    const offset = -(headerHeight + 16);

    navigatingRef.current = true;
    setActive(id);

    const release = () => {
      navigatingRef.current = false;
      pickActive();
    };

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 0.9, onComplete: release });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }

    // Lenis skips onComplete if the visitor grabs the wheel mid-jump, and the
    // native path has no callback at all, so always release after the jump.
    window.setTimeout(release, 1100);

    history.pushState(null, "", href);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-paper">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:border focus:border-ink focus:bg-paper-card focus:px-2 focus:py-1 focus:font-mono focus:text-xs"
      >
        skip to content
      </a>

      <div className="relative">
        <div className="mx-auto flex h-11 w-full max-w-[1240px] items-stretch justify-between gap-2 px-4 sm:px-8">
          {/* Strobi: full size, hanging a little over the bottom edge of the strip. */}
          <div className="relative w-[52px] shrink-0">
            {/* The original drop-shadow: it follows the sphere's real outline, so it always lines up.
                The wrapper is its own GPU layer, so the filter is applied by the compositor
                and Strobi's animation doesn't force the rest of the header to repaint. */}
            <div className="absolute left-0 top-0.5 z-10 transform-gpu will-change-transform drop-shadow-[1px_2px_0_rgba(28,25,23,0.18)]">
              <StrobiAvatar size={52} />
            </div>
          </div>

          <nav aria-label="Primary" className="hidden min-w-0 items-stretch sm:flex">
            <ul className="flex items-stretch sm:gap-1">
              {navLinks.map(({ href, label }) => {
                const id = href.split("#")[1];
                const isActive = active === id;
                return (
                  <li key={href} className="group relative isolate flex">
                    {/* highlighter: stays put and glows up in place (opacity + scale only, nothing slides) */}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0.5 inset-y-1.5 -z-10 origin-center -skew-x-6 bg-[#f6e07a] transition-[opacity,transform,box-shadow] duration-200 ease-out",
                        isActive
                          ? "scale-100 opacity-100 shadow-[0_0_14px_3px_rgba(246,224,122,0.75)]"
                          : "scale-x-50 scale-y-75 opacity-0 group-hover:scale-100 group-hover:opacity-60 group-hover:shadow-[0_0_10px_2px_rgba(246,224,122,0.55)]",
                      )}
                    />
                    {/* ruler needle fades up under the current link */}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-1/2 -ml-[5px] h-0 w-0 border-x-[5px] border-b-[7px] border-x-transparent border-b-red transition-[opacity,transform] duration-200 ease-out",
                        isActive ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                      )}
                    />
                    <a
                      href={href}
                      data-sound="flip"
                      onClick={(e) => handleNavClick(e, href)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        // same weight in every state: a bold swap resized the link and shoved its neighbours
                        "flex items-center px-1 font-mono text-[0.74rem] capitalize transition-colors duration-150 sm:px-3 sm:text-[0.85rem]",
                        isActive ? "text-ink" : "text-ink-soft group-hover:text-ink",
                      )}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* desktop: counter + mute sit in the strip */}
          <div className="hidden items-center gap-3 sm:flex">
            <ViewCounter />
            <SoundToggle />
          </div>

          {/* phones: one stamp-style button opens everything */}
          <button
            type="button"
            aria-label={menuOpen ? "close menu" : "open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            data-sound="flip"
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-10 my-auto flex size-9 flex-col items-center justify-center gap-[5px] border border-ink bg-paper-card shadow-[2px_2px_0_rgba(28,25,23,0.18)] transition-transform active:translate-x-px active:translate-y-px sm:hidden"
          >
            <span
              className={cn(
                "h-[2px] w-4 bg-ink transition-transform duration-200",
                menuOpen && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-[2px] w-4 bg-ink transition-opacity duration-150",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-[2px] w-4 bg-ink transition-transform duration-200",
                menuOpen && "-translate-y-[7px] -rotate-45",
              )}
            />
          </button>
        </div>

        {/* phone menu: a taped index card that drops from under the ruler */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-0 cursor-default sm:hidden"
              />
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -10, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, rotate: -0.6 }}
                exit={{ opacity: 0, y: -8, rotate: -1.2 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="paper absolute inset-x-3 top-full z-20 mt-3 origin-top px-5 pb-4 pt-5 sm:hidden"
              >
                <Tape className="-top-3 right-8 w-16" rotate={5} />

                <span className="label text-ink-faint">index</span>
                <nav aria-label="Menu">
                  <ul className="mt-1">
                    {navLinks.map(({ href, label }, i) => {
                      const isActive = active === href.split("#")[1];
                      return (
                        <motion.li
                          key={href}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * i + 0.05, duration: 0.18 }}
                          className="border-b border-dashed border-ink/25 last:border-b-0"
                        >
                          <a
                            href={href}
                            data-sound="flip"
                            onClick={(e) => handleNavClick(e, href)}
                            aria-current={isActive ? "true" : undefined}
                            className="relative isolate flex items-baseline gap-3 py-2.5"
                          >
                            {isActive && (
                              <span
                                aria-hidden
                                className="absolute inset-y-2 -left-1 -z-10 w-28 -skew-x-6 bg-[#f6e07a]"
                              />
                            )}
                            <span className="w-5 font-mono text-[0.65rem] tabular-nums text-blue">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="hand text-[1.5rem] capitalize leading-none text-ink">
                              {label}
                            </span>
                            {isActive && (
                              <span aria-hidden className="hand ml-auto text-red">
                                you are here ←
                              </span>
                            )}
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                {/* the extras that don't fit in the strip */}
                <div className="mt-2 flex items-center justify-between gap-3 border-t border-ink pt-3">
                  <ViewCounter />
                  <div className="flex items-center gap-2">
                    <span className="label text-ink-faint">paper sounds</span>
                    <SoundToggle />
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* the ruler: a baseline with a tick every 8px and a taller one every 40px */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2 border-b border-ink"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(28,25,23,0.75) 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, rgba(28,25,23,0.4) 0 1px, transparent 1px 8px)",
            backgroundSize: "100% 100%, 100% 50%",
            backgroundRepeat: "no-repeat, repeat-x",
            backgroundPosition: "0 100%, 0 100%",
          }}
        />
      </div>
    </header>
  );
}
