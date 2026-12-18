"use client";

import { useSyncExternalStore } from "react";
import type { GalleryImage } from "@/components/primitives/ImageGallery";

export type Metal = "white" | "yellow";

const BASE = "/images/product/ring-jardin-de-los-placeres-maxi";

/** Gallery photos for each metal, same three views in the same order (front, top, tilted). */
export const GALLERY: Record<Metal, GalleryImage[]> = {
  white: [
    { src: `${BASE}/gallery-1.png`, alt: "Ring Jardin de los Placeres Maxi in white gold, front view", background: "#e9e9e9" },
    { src: `${BASE}/gallery-2.png`, alt: "Ring Jardin de los Placeres Maxi in white gold, top view", background: "#dedede" },
    { src: `${BASE}/gallery-3.png`, alt: "Ring Jardin de los Placeres Maxi in white gold, side view", background: "#dedede" },
  ],
  yellow: [
    { src: `${BASE}/gold-1.jpg`, alt: "Ring Jardin de los Placeres Maxi in yellow gold, front view", background: "#e5e5e5" },
    { src: `${BASE}/gold-2.jpg`, alt: "Ring Jardin de los Placeres Maxi in yellow gold, top view", background: "#e5e5e5" },
    { src: `${BASE}/gold-3.jpg`, alt: "Ring Jardin de los Placeres Maxi in yellow gold, side view", background: "#e5e5e5" },
  ],
};

export const METALS: { metal: Metal; label: string; swatch: string }[] = [
  { metal: "white", label: "8KT white gold", swatch: `${BASE}/swatch-1.png` },
  { metal: "yellow", label: "8KT yellow gold", swatch: `${BASE}/swatch-2.png` },
];

// Metal chosen with the swatches; the gallery and the bag item follow it.
let current: Metal = "white";
const listeners = new Set<() => void>();

export function setMetal(metal: Metal) {
  if (metal === current) return;
  current = metal;
  listeners.forEach((l) => l());
}

export function useMetal(): Metal {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => "white",
  );
}
