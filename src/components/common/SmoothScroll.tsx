"use client";

import ReactLenis from "lenis/react";
import { useEffect, useState } from "react";

/** Lenis, unless the visitor asked for less motion. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return <>{children}</>;
  return <ReactLenis root>{children}</ReactLenis>;
}
