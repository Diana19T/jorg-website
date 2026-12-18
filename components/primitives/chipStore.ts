"use client";

import { useSyncExternalStore } from "react";

// Chip chosen in the FilterBar (View all / Diamond / …), read by the category product list.
let current: string | null = null;
const listeners = new Set<() => void>();

export function setActiveChip(chip: string) {
  if (chip === current) return;
  current = chip;
  listeners.forEach((l) => l());
}

/** The chosen chip, or `fallback` (the page's default) until one is picked. */
export function useActiveChip(fallback: string): string {
  const chip = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );
  return chip ?? fallback;
}
