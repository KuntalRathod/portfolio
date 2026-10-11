import { StampReveal } from "@/components/paper/StampReveal";

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

/**
 * A rubber date stamp for the footer: "last updated" and the day of the
 * latest build. The date is frozen when the site is built (see
 * NEXT_PUBLIC_BUILD_DATE in next.config.ts), so it really does mean "the
 * last time this was deployed" and doesn't tick forward on its own.
 * It uses UTC so the day doesn't depend on where the build machine sits.
 *
 * It slams in like a fresh stamp when it scrolls into view, and a tiny
 * displacement filter roughens the edges so it reads as uneven ink.
 */
export function DateStamp() {
  const raw = process.env.NEXT_PUBLIC_BUILD_DATE;
  const built = raw ? new Date(raw) : null;
  // no (or unreadable) build date: say nothing rather than show a wrong one
  if (!built || Number.isNaN(built.getTime())) return null;

  const day = String(built.getUTCDate()).padStart(2, "0");
  const label = `${day} ${MONTHS[built.getUTCMonth()]} ${built.getUTCFullYear()}`;

  return (
    <>
      <svg width="0" height="0" aria-hidden className="absolute">
        <filter id="rubber-stamp-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
        </filter>
      </svg>

      <StampReveal>
        <time
          dateTime={built.toISOString().slice(0, 10)}
          className="inline-block rotate-[-2deg] whitespace-nowrap border-2 border-double border-blue px-2 py-[3px] font-mono text-[0.6rem] font-bold uppercase leading-none tracking-[0.14em] text-blue opacity-85 mix-blend-multiply"
          style={{ filter: "url(#rubber-stamp-rough)" }}
        >
          updated {label}
        </time>
      </StampReveal>
    </>
  );
}
