"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { Briefcase, FolderOpen, House, Mail, Wrench, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import StrobiAvatar from "@/components/common/StrobiAvatar";

const navLinks: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/#about", label: "home", Icon: House },
  { href: "/#experience", label: "work", Icon: Briefcase },
  { href: "/#projects", label: "projects", Icon: FolderOpen },
  { href: "/#stack", label: "stack", Icon: Wrench },
  { href: "/#contact", label: "contact", Icon: Mail },
];

const SECTION_IDS = navLinks.map((l) => l.href.split("#")[1]);

/** resting size of a dock icon, and how big it grows under the cursor */
const BASE = 36;
const MAX = 60;
/** how far (px) from the cursor an icon still feels it */
const REACH = 110;

function DockItem({
  href,
  label,
  Icon,
  isActive,
  mouseX,
  onClick,
}: {
  href: string;
  label: string;
  Icon: LucideIcon;
  isActive: boolean;
  mouseX: MotionValue<number>;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  // distance from the cursor to this icon's centre -> size, smoothed by a spring
  const distance = useTransform(mouseX, (x) => {
    const rect = ref.current?.getBoundingClientRect();
    return rect ? x - rect.x - rect.width / 2 : REACH * 2;
  });
  const target = useTransform(distance, [-REACH, 0, REACH], [BASE, MAX, BASE]);
  const size = useSpring(target, { stiffness: 420, damping: 30, mass: 0.4 });

  return (
    <li className="group relative">
      {/* label floats above the hovered / focused icon */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap border border-ink bg-ink px-2 py-0.5 font-mono text-[0.7rem] lowercase text-paper opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100"
      >
        {label}
      </span>

      <motion.a
        ref={ref}
        href={href}
        data-sound="flip"
        aria-label={label}
        aria-current={isActive ? "true" : undefined}
        onClick={onClick}
        style={{ width: size, height: size }}
        className={cn(
          "flex items-center justify-center rounded-lg border transition-colors duration-150",
          isActive
            ? "border-red/60 bg-red/10 text-red"
            : "border-transparent text-ink-soft hover:bg-paper-2 hover:text-ink",
        )}
      >
        <Icon aria-hidden strokeWidth={1.8} className="size-[48%]" />
      </motion.a>

      {/* ink dot marks the section you're in */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-red transition-transform duration-150",
          isActive ? "scale-100" : "scale-0",
        )}
      />
    </li>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("");
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();

  // cursor x for the dock magnification; Infinity = cursor is not over the dock
  const mouseX = useMotionValue(Infinity);

  /** which sections currently sit inside the "reading band" near the top */
  const inBandRef = useRef(new Set<string>());
  /**
   * While a click drives a smooth-scroll, ignore the observer so the
   * active marker jumps straight to the clicked icon instead of hopping
   * across every section on the way.
   */
  const navigatingRef = useRef(false);

  const pickActive = useCallback(() => {
    if (navigatingRef.current) return;
    // last section (in page order) that is inside the band wins
    let current = "";
    for (const id of SECTION_IDS) if (inBandRef.current.has(id)) current = id;
    // keep the previous one lit while scrolling through gaps between sections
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
      // thin band near the top: a section is "current" when it crosses it
      { rootMargin: "-80px 0px -75% 0px", threshold: 0 },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pickActive]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const id = href.split("#")[1];
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    const offset = -24;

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
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:border focus:border-ink focus:bg-paper-card focus:px-2 focus:py-1 focus:font-mono focus:text-xs"
      >
        skip to content
      </a>

      {/* Strobi, full size, pinned bottom-left. Mounted in the layout so it is on every page.
          It mirrors the Ask Kuntal button in the bottom-right corner. */}
      <div className="fixed bottom-4 left-2 z-40 sm:bottom-6 sm:left-4">
        <StrobiAvatar size={52} />
      </div>

      {/* the dock: a small paper pill at bottom centre (on phones it sits
          between Strobi on the left and the Ask Kuntal button on the right) */}
      <nav
        aria-label="Primary"
        onPointerMove={(e) => {
          if (!reduceMotion && e.pointerType === "mouse") mouseX.set(e.clientX);
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="fixed bottom-4 left-[4.25rem] z-40 sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2"
      >
        <ul className="flex h-[3.75rem] items-end gap-0.5 rounded-xl border border-ink bg-paper-card px-1.5 pb-2 sm:gap-1 sm:px-2 shadow-[3px_3px_0_rgba(28,25,23,0.14)]">
          {navLinks.map((link) => (
            <DockItem
              key={link.href}
              {...link}
              isActive={active === link.href.split("#")[1]}
              mouseX={mouseX}
              onClick={(e) => handleNavClick(e, link.href)}
            />
          ))}
        </ul>
      </nav>
    </>
  );
}
