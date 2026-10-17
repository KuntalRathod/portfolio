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

/** the spring both the highlighter and the ruler needle glide on */
const GLIDE = { type: "spring", stiffness: 600, damping: 42, mass: 0.6 } as const;

/**
 * A ruler strip: ink tick marks run along the bottom edge, a yellow
 * highlighter swipe sits behind the current link, and a small red needle
 * slides along the ruler to point at it. Strobi hangs off the left end like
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
   * highlighter jumps straight to the clicked link instead of hopping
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
          {/* Strobi: full size, hanging a little over the bottom edge of the strip */}
          <div className="relative w-[52px] shrink-0">
            <div className="absolute left-0 top-0.5 z-10 drop-shadow-[1px_2px_0_rgba(28,25,23,0.18)]">
              <StrobiAvatar size={52} />
            </div>
          </div>

          <nav aria-label="Primary" className="hidden min-w-0 items-stretch sm:flex">
            <ul className="flex items-stretch sm:gap-1">
              {navLinks.map(({ href, label }) => {
                const id = href.split("#")[1];
                const isActive = active === id;
                return (
                  <li key={href} className="relative isolate flex">
                    {isActive && (
                      <>
                        {/* highlighter swipe behind the word */}
                        <motion.span
                          layoutId="nav-highlight"
                          aria-hidden
                          transition={GLIDE}
                          className="absolute inset-x-0.5 inset-y-2 -z-10 -skew-x-6 bg-[#f6e07a]"
                        />
                        {/* needle on the ruler */}
                        <motion.span
                          layoutId="nav-needle"
                          aria-hidden
                          transition={GLIDE}
                          className="pointer-events-none absolute bottom-0 left-1/2 z-10 -ml-1 h-0 w-0 border-x-[5px] border-b-[7px] border-x-transparent border-b-red"
                        />
                      </>
                    )}
                    <a
                      href={href}
                      data-sound="flip"
                      onClick={(e) => handleNavClick(e, href)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex items-center px-1 font-mono text-[0.74rem] capitalize transition-colors duration-150 sm:px-3 sm:text-[0.85rem]",
                        isActive ? "font-bold text-ink" : "text-ink-soft hover:text-ink",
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
