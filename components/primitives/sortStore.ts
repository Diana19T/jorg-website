"use client";

import { useSyncExternalStore } from "react";

export type SortOrder = "recommended" | "price-asc" | "price-desc";

export const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price low to high" },
  { value: "price-desc", label: "Price high to low" },
];

// Page-wide sort order: set by the sort menu in FilterBar, read by the product grids.
let current: SortOrder = "recommended";
const listeners = new Set<() => void>();

export function setSortOrder(order: SortOrder) {
  if (order === current) return;
  current = order;
  listeners.forEach((l) => l());
}

export function useSortOrder(): SortOrder {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => "recommended",
  );
}

/** "$2,450" / "€19,430 EUR" → 2450 / 19430 */
export function priceValue(price: string): number {
  return Number(price.replace(/[^0-9.]/g, "")) || 0;
}
