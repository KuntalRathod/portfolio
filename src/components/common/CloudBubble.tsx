"use client";

import { useCallback, useState } from "react";

import { cn } from "@/lib/utils";

/** space (px) between the text and the cloud's edge: almost none, on purpose */
const PAD_X = 5;
const PAD_Y = 1;
/** target distance (px) between scallops along the outline */
const BUMP = 11;
/** room around the cloud inside the SVG, so the bumps and stroke aren't clipped */
const MARGIN = 6;

/**
 * Points spaced evenly around a rounded rectangle, walked clockwise
 * (in screen coordinates) from the top-left corner.
 */
function outlinePoints(w: number, h: number, rad: number, step: number) {
  type Seg = { len: number; at: (t: number) => [number, number] };
  const arc = (cx: number, cy: number, from: number): Seg => ({
    len: (Math.PI / 2) * rad,
    at: (t) => {
      const a = from + (t * Math.PI) / 2;
      return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    },
  });
  const line = (x0: number, y0: number, x1: number, y1: number): Seg => ({
    len: Math.hypot(x1 - x0, y1 - y0),
    at: (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t],
  });

  const segs: Seg[] = [
    line(rad, 0, w - rad, 0),
    arc(w - rad, rad, -Math.PI / 2),
    line(w, rad, w, h - rad),
    arc(w - rad, h - rad, 0),
    line(w - rad, h, rad, h),
    arc(rad, h - rad, Math.PI / 2),
    line(0, h - rad, 0, rad),
    arc(rad, rad, Math.PI),
  ];
  const total = segs.reduce((n, s) => n + s.len, 0);
  const count = Math.max(8, Math.round(total / step));
  const gap = total / count;

  const points: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    let d = i * gap;
    for (const seg of segs) {
      if (d <= seg.len || seg === segs[segs.length - 1]) {
        points.push(seg.at(seg.len === 0 ? 0 : Math.min(d / seg.len, 1)));
        break;
      }
      d -= seg.len;
    }
  }
  return { points, gap };
}

/** a cloud outline: a semicircle bump between each pair of neighbouring points */
function cloudPath(w: number, h: number) {
  const rad = Math.min(h / 2, 9);
  const { points, gap } = outlinePoints(w, h, rad, BUMP);
  const r = (gap * 0.6).toFixed(2);
  const [x0, y0] = points[0];
  let d = `M${x0.toFixed(2)} ${y0.toFixed(2)}`;
  for (let i = 1; i <= points.length; i++) {
    const [x, y] = points[i % points.length];
    // sweep 1 on a clockwise walk bulges every arc outward
    d += `A${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${d}Z`;
}

/**
 * Text wrapped in a comic-book cloud: a scalloped outline that follows the
 * text closely (no box, no padding to speak of). The outline is drawn from
 * the text's measured size, so it fits one word or three lines the same way.
 * Two tiny circles trail off the top-left toward whoever is speaking.
 * Purely decorative; mark the wrapper aria-hidden where it is used.
 */
export function CloudBubble({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  // Measure as soon as the text is attached (so the cloud is there on the first
  // paint), then keep it in step if the text or the screen width changes.
  // React 19 lets a ref callback return its own cleanup.
  const textRef = useCallback((el: HTMLSpanElement | null) => {
    if (!el) return;
    const measure = () =>
      setSize((prev) =>
        prev && prev.w === el.offsetWidth && prev.h === el.offsetHeight
          ? prev
          : { w: el.offsetWidth, h: el.offsetHeight },
      );
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const w = size ? size.w + PAD_X * 2 : 0;
  const h = size ? size.h + PAD_Y * 2 : 0;
  const path = size ? cloudPath(w, h) : "";

  return (
    <span className={cn("relative inline-block", className)}>
      {size && (
        <svg
          aria-hidden
          width={w + MARGIN * 2}
          height={h + MARGIN * 2}
          viewBox={`${-MARGIN} ${-MARGIN} ${w + MARGIN * 2} ${h + MARGIN * 2}`}
          className="pointer-events-none absolute overflow-visible"
          style={{ left: -(PAD_X + MARGIN), top: -(PAD_Y + MARGIN) }}
        >
          {/* offset copy underneath: the same hard shadow the paper cards have */}
          <path d={path} transform="translate(2 2)" fill="rgba(28,25,23,0.18)" />
          <path
            d={path}
            fill="var(--color-paper-card)"
            stroke="var(--color-ink)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* thought trail up to the speaker */}
          <circle cx={PAD_X + 9} cy={-PAD_Y - 6} r="2.4" fill="var(--color-paper-card)" stroke="var(--color-ink)" strokeWidth="1.1" />
          <circle cx={PAD_X + 13} cy={-PAD_Y - 11} r="1.4" fill="var(--color-paper-card)" stroke="var(--color-ink)" strokeWidth="1" />
        </svg>
      )}
      <span ref={textRef} className="relative inline-block">
        {children}
      </span>
    </span>
  );
}
