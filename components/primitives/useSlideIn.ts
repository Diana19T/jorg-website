"use client";

import { useEffect, useState } from "react";

/** Length of the slide-in / slide-out animation of the side panels (bag, size guide), ms. */
export const SLIDE_MS = 400;

/**
 * Keeps a side panel mounted while it animates.
 * `mounted`: render the panel; `shown`: the panel is in place (drives the CSS transition).
 */
export function useSlideIn(open: boolean) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // Two frames so the panel is painted off-screen first and the transition runs.
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    setShown(false);
    const t = window.setTimeout(() => setMounted(false), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [open]);

  return { mounted, shown };
}
