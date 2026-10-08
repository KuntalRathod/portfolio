import * as React from "react";
import { cn } from "@/lib/utils";
import { HandwrittenText } from "@/components/paper/HandwrittenText";
import { RevealText } from "@/components/paper/RevealText";

/**
 * Physical primitives for the workbench.
 * Everything here is plain CSS + SVG — no motion library, no images.
 * Rotations come from a fixed table so server and client agree.
 */

const TILTS = [-1.1, 0.8, -0.5, 1.3, -0.9, 0.6, -1.4, 1] as const;
export const tiltAt = (i: number) => TILTS[i % TILTS.length];

type Div = React.HTMLAttributes<HTMLDivElement>;

/* ---------------------------------------------------------------- Paper */

export function Paper({
  tilt = 0,
  torn = false,
  flat = false,
  className,
  style,
  children,
  ...props
}: Div & { tilt?: number; torn?: boolean; flat?: boolean }) {
  return (
    <div
      {...props}
      style={{ ["--tilt" as string]: `${tilt}deg`, ...style }}
      className={cn(
        flat ? "paper-flat" : "paper",
        torn && "paper-torn",
        tilt !== 0 && "tilt",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------- Tape */

export function Tape({
  className,
  rotate = -4,
  style,
  ...props
}: Div & { rotate?: number }) {
  return (
    <span
      aria-hidden
      {...props}
      className={cn("tape", className)}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    />
  );
}

/* ---------------------------------------------------------------- Label */

export function Label({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span {...props} className={cn("label", className)}>
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- Stamp */

const STAMP_TONE = {
  green: "text-green",
  red: "text-red",
  blue: "text-blue",
  mustard: "text-mustard",
  ink: "text-ink-soft",
} as const;

export function Stamp({
  tone = "green",
  dot = false,
  pulse = false,
  className,
  children,
}: {
  tone?: keyof typeof STAMP_TONE;
  dot?: boolean;
  /** dot gets a live, breathing pulse — for real-time-feeling status */
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn("stamp", STAMP_TONE[tone], className)}>
      {dot && <PulseDot pulse={pulse} />}
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- PulseDot */

/** a small status LED — solid core, with an optional expanding "live" ring */
export function PulseDot({
  pulse = true,
  className,
}: {
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex size-1.5 shrink-0", className)}>
      {pulse && (
        <span
          aria-hidden
          className="pulse-ring absolute inset-0 -m-[3px] rounded-full bg-current opacity-40"
        />
      )}
      <span className="relative size-1.5 rounded-full bg-current" />
    </span>
  );
}

/* ----------------------------------------------------------- Annotation */

export function Annotation({
  className,
  arrow,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  arrow?: "left" | "right" | "down" | "up";
}) {
  return (
    <span
      {...props}
      className={cn("hand inline-flex items-center gap-1.5", className)}
    >
      {arrow === "left" && <Arrow dir="left" />}
      {arrow === "up" && <Arrow dir="up" />}
      <span>{children}</span>
      {arrow === "right" && <Arrow dir="right" />}
      {arrow === "down" && <Arrow dir="down" />}
    </span>
  );
}

/* ---------------------------------------------------------------- Doodle */

const ARROW_ROT = { right: 0, down: 90, left: 180, up: 270 } as const;

export function Arrow({
  dir = "right",
  className,
}: {
  dir?: keyof typeof ARROW_ROT;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 16"
      className={cn("h-4 w-9 shrink-0", className)}
      style={{ transform: `rotate(${ARROW_ROT[dir]}deg)` }}
      fill="none"
    >
      <path
        d="M1 9c8-3 16 2 24-1M25 3l7 4-7 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** the loop used by Circled — shared so DrawnCircled draws the exact same shape */
export const CIRCLE_PATH =
  "M100 4C40 4 6 16 6 30c0 15 40 26 96 26 52 0 92-11 92-26C194 15 156 5 104 4";

/** hand-drawn ellipse, for circling a word */
export function Circled({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] text-red"
        fill="none"
      >
        <path
          d={CIRCLE_PATH}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
    </span>
  );
}

/** hand-drawn zigzag/wavy underline — like a pen stroke under a heading */
export function Squiggle({
  className,
  variant = "wave",
}: {
  className?: string;
  variant?: "wave" | "zigzag";
}) {
  const d =
    variant === "zigzag"
      ? "M2 8 L18 3 L34 11 L50 3 L66 11 L82 3 L98 11 L114 3 L130 11 L146 3 L162 11 L178 4 L196 9"
      : "M2 9c14-9 26 7 40-1s26-9 40-1 26 7 40-1 26-9 42-2";
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 14"
      preserveAspectRatio="none"
      className={cn("h-2.5 w-full text-red", className)}
      fill="none"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* -------------------------------------------------------------- Divider */

export function Divider({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rule-hand w-full", className)} />;
}

/* -------------------------------------------------------- SectionLabel  */

export function SectionHeading({
  index,
  kicker,
  title,
  note,
  className,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  note?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-10 md:mb-14", className)}>
      <div className="flex items-baseline gap-3">
        <span className="label text-ink shrink-0">
          {kicker} / {index}
        </span>
        <span aria-hidden className="rule-hand mt-1 hidden flex-1 sm:block" />
      </div>
      <h2 className="mt-3 text-[clamp(2rem,6vw,3.75rem)] leading-[0.95] uppercase text-ink">
        {title}
      </h2>
      {note && (
        <p className="mt-3 max-w-xl font-mono text-sm text-ink-soft">
          {typeof note === "string" ? <RevealText text={note} /> : note}
        </p>
      )}
    </header>
  );
}

/* -------------------------------------------------------------- Polaroid */

export function Polaroid({
  caption,
  sub,
  tilt = -2,
  className,
  children,
  signature = false,
  signatureDelay = 0,
}: {
  caption: string;
  sub?: string;
  tilt?: number;
  className?: string;
  children: React.ReactNode;
  /** reveal the caption stroke-by-stroke, like it's being signed */
  signature?: boolean;
  signatureDelay?: number;
}) {
  return (
    <figure
      style={{ ["--tilt" as string]: `${tilt}deg` }}
      className={cn(
        "tilt relative bg-paper-card p-3 pb-4 shadow-[4px_5px_0_rgba(28,25,23,0.16)] ring-1 ring-ink/85",
        className,
      )}
    >
      <div className="relative overflow-hidden bg-paper-3">{children}</div>
      <figcaption className="mt-3 px-1">
        <span className="hand block text-ink">
          {signature ? (
            <HandwrittenText text={caption} delay={signatureDelay} stagger={0.06} />
          ) : (
            caption
          )}
        </span>
        {sub && (
          <span className="label mt-0.5 block text-[0.6rem]">{sub}</span>
        )}
      </figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------- TerminalNote */

export function TerminalNote({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "border border-ink bg-ink/[0.93] p-4 font-mono text-[0.7rem] leading-relaxed text-paper shadow-[3px_3px_0_rgba(28,25,23,0.2)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
