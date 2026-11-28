"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Link } from "next-view-transitions";
import { cn } from "@/lib/utils";

interface ProjectShotProps {
  href: string;
  external?: boolean;
  /** two short lines printed on the stamp, e.g. "case|study" */
  label: [string, string];
  name: string;
  children: ReactNode;
}

const FINE = "(hover: hover) and (pointer: fine)";
const CALM = "(prefers-reduced-motion: reduce)";
const readFine = () => window.matchMedia(FINE).matches && !window.matchMedia(CALM).matches;
const subscribeFine = (notify: () => void) => {
  const lists = [window.matchMedia(FINE), window.matchMedia(CALM)];
  lists.forEach((l) => l.addEventListener("change", notify));
  return () => lists.forEach((l) => l.removeEventListener("change", notify));
};

/**
 * The screenshot is a link, and a small red rubber stamp follows the pointer over it.
 * Press and it thunks down; release and the page opens. Mouse only: touch screens and
 * reduced-motion users get a plain link, and the real links under each project stay.
 */
export function ProjectShot({ href, external, label, name, children }: ProjectShotProps) {
  const box = useRef<HTMLElement | null>(null);
  const follow = useRef<HTMLSpanElement>(null);
  const fine = useSyncExternalStore(subscribeFine, readFine, () => false);
  const [over, setOver] = useState(false);
  const [down, setDown] = useState(false);

  const move = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r || !follow.current) return;
    follow.current.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0)`;
  };

  const shared = {
    ref: (el: HTMLElement | null) => {
      box.current = el;
    },
    "aria-label": `${name}: ${label.join(" ")}`,
    className: cn(
      "relative block overflow-hidden border border-ink/30 bg-paper-card",
      fine && "cursor-none",
    ),
    onPointerEnter: (e: React.PointerEvent) => {
      if (!fine) return;
      move(e);
      setOver(true);
    },
    onPointerMove: (e: React.PointerEvent) => fine && move(e),
    onPointerLeave: () => {
      setOver(false);
      setDown(false);
    },
    onPointerDown: () => fine && setDown(true),
    onPointerUp: () => setDown(false),
  };

  const stamp = fine ? (
    <span
      ref={follow}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-10 transition-transform duration-100 ease-out"
    >
      <span
        className={cn(
          "-ml-10 -mt-10 flex size-20 flex-col items-center justify-center rounded-full border-2 border-red bg-paper-card/90 font-mono text-[0.6rem] font-bold uppercase leading-tight tracking-[0.16em] text-red shadow-[0_0_0_3px_var(--color-paper-card),0_0_0_4px_var(--color-red)] transition-[transform,opacity] duration-150",
          over ? "opacity-100" : "opacity-0",
          over && !down && "-rotate-12 scale-100",
          over && down && "-rotate-6 scale-[0.86]",
          !over && "-rotate-24 scale-50",
        )}
      >
        <span>{label[0]}</span>
        <span>{label[1]}</span>
      </span>
    </span>
  ) : null;

  return external ? (
    <a {...shared} href={href} target="_blank" rel="noreferrer" tabIndex={-1}>
      {children}
      {stamp}
    </a>
  ) : (
    <Link {...shared} href={href} data-sound="flip" tabIndex={-1}>
      {children}
      {stamp}
    </Link>
  );
}
