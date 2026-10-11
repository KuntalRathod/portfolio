"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import StrobiAvatar from "@/components/common/StrobiAvatar";
import ViewCounter from "@/components/common/ViewCounter";
import { SoundToggle } from "@/components/common/PaperSounds";
import { Divider } from "@/components/paper";
import { DrawnCircled } from "@/components/paper/DrawnCircled";

const navLinks = [
  { href: "/#about", label: "home" },
  { href: "/#experience", label: "work" },
  { href: "/#projects", label: "projects" },
  { href: "/#stack", label: "stack" },
  { href: "/#contact", label: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  /**
   * While a nav click is driving an in-flight smooth-scroll, the scroll
   * listener below would otherwise light up every section it passes
   * through on the way (work, projects, stack...) before landing on the
   * clicked one — the red circle visibly hops across each link in turn.
   * This flag mutes the listener until that scroll settles, so the
   * circle jumps straight to the clicked link instead.
   */
  const navigatingRef = useRef(false);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const onScroll = () => {
      if (navigatingRef.current) return;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Anchor links normally trigger the browser's native, instant hash-jump.
   * On mobile that abrupt jump is what makes the sticky header glitch —
   * it snaps up, then down, and occasionally re-sticks in the wrong spot.
   * Driving the scroll through Lenis instead keeps it smooth and animated,
   * which avoids the sticky-repaint bug entirely. We offset by the header's
   * own height so sections don't land tucked underneath it.
   */
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const id = href.split("#")[1];
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
    const offset = -(headerHeight + 16);

    // jump the circle straight to the clicked link, don't wait for scroll
    navigatingRef.current = true;
    setActive(id);

    if (lenis) {
      lenis.scrollTo(target, {
        offset,
        duration: 1.1,
        onComplete: () => {
          navigatingRef.current = false;
        },
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }

    // Safety net for both paths. Lenis only calls onComplete if its animation
    // runs to the end; if you grab the wheel mid-jump it never fires, which
    // left the lock on and froze the red circle on the clicked link while you
    // scrolled somewhere else. (The native path has no completion callback at
    // all.) So always release after the jump's duration, then nudge the scroll
    // listener to re-read where you actually are.
    window.setTimeout(() => {
      navigatingRef.current = false;
      window.dispatchEvent(new Event("scroll"));
    }, 1400);

    history.pushState(null, "", href);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-paper/95 backdrop-blur-[2px]"
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:border focus:border-ink focus:bg-paper-card focus:px-2 focus:py-1 focus:font-mono focus:text-xs"
      >
        skip to content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 sm:px-8 sm:py-2.5"
      >
        <div className="flex items-center gap-2">
          <StrobiAvatar />
        </div>

        <ul className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 sm:order-none sm:w-auto sm:gap-x-7">
          {navLinks.map(({ href, label }) => {
            const isActive = active === href.split("#")[1];
            const link = (
              <a
                href={href}
                data-sound="flip"
                onClick={(e) => handleNavClick(e, href)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "marker-link font-mono text-[0.78rem] capitalize sm:text-[0.85rem]",
                  isActive ? "font-bold text-red" : "text-ink-soft hover:text-ink",
                )}
              >
                {label}
              </a>
            );
            return (
              <li key={href}>
                {isActive ? (
                  <DrawnCircled className="text-red">{link}</DrawnCircled>
                ) : (
                  link
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ViewCounter />
          <SoundToggle />
        </div>
      </nav>

      <Divider />
    </header>
  );
}
