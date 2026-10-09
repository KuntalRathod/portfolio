import { Link } from "next-view-transitions";

/**
 * A fixed, known destination rather than router.back(). History-based
 * "back" is ambiguous here — the navbar's own hash navigation pushes
 * extra history entries for in-page anchor scrolling, which makes
 * router.back() need two presses and land in the wrong place. Each
 * caller knows exactly where "back" should go, so we just link there.
 */
export default function BackButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      data-sound="flip"
      className="marker-link font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-soft hover:text-ink"
    >
      ← back
    </Link>
  );
}
