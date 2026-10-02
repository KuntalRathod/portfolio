"use client";

import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect } from "react";

/**
 * Scrolls to top when the route changes. Works with Lenis smooth scroll when available.
 * Skipped when the new URL carries a hash (e.g. BackButton landing on
 * "/#projects") — otherwise this would snap straight back to the top
 * before the browser gets a chance to scroll to that anchor.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (window.location.hash) return;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}
