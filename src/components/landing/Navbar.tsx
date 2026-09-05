"use client";

import { Link } from "next-view-transitions";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import ViewCounter from "@/components/common/ViewCounter";
import { PulseDot } from "@/components/paper";

const navLinks = [
  { href: "/#about", label: "home" },
  { href: "/#experience", label: "work" },
  { href: "/#projects", label: "projects" },
  { href: "/#stack", label: "stack" },
  { href: "/#contact", label: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const onScroll = () => {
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

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper/95 backdrop-blur-[2px]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:border focus:border-ink focus:bg-paper-card focus:px-2 focus:py-1 focus:font-mono focus:text-xs"
      >
        skip to content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 sm:px-8"
      >
        <div className="flex items-baseline gap-2">
          <Link href="/" className="font-mono text-[0.8rem] font-bold tracking-tight text-ink">
            kuntalrathod.dev
          </Link>
          <span className="hidden font-mono text-[0.7rem] text-ink-faint sm:inline">
            / index.html
          </span>
        </div>

        <ul className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 sm:order-none sm:w-auto sm:gap-x-5">
          {navLinks.map(({ href, label }) => {
            const isActive = active === href.split("#")[1];
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "marker-link font-mono text-[0.75rem] lowercase",
                    isActive ? "font-bold text-red" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {isActive && <span aria-hidden>*</span>}
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-green md:inline-flex">
            <PulseDot />
            [online]
          </span>
          <ViewCounter />
        </div>
      </nav>
    </header>
  );
}
