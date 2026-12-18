"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  id: string; // product + size
  name: string;
  size?: string;
  price: number; // in whole currency units
  currency: string; // symbol shown before the amount
  quantity: number;
  imageSrc: string;
  href: string;
};

// The bag lives for the browsing session only: sessionStorage is wiped when the tab / browser
// is closed, so a visitor who leaves the site comes back to an empty bag.
const STORAGE_KEY = "jorg-cart";
const MAX_QTY = 99;
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    // bags saved by earlier versions in localStorage never expired: drop them
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) items = JSON.parse(raw);
  } catch {
    items = EMPTY;
  }
}

function set(next: CartItem[]) {
  items = next;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep the cart in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  load();
  return items;
}

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));

export const cart = {
  add(item: Omit<CartItem, "quantity">, quantity = 1) {
    load();
    const existing = items.find((i) => i.id === item.id);
    set(
      existing
        ? items.map((i) => (i.id === item.id ? { ...i, quantity: clampQty(i.quantity + quantity) } : i))
        : [...items, { ...item, quantity: clampQty(quantity) }],
    );
  },
  setQuantity(id: string, quantity: number) {
    set(items.map((i) => (i.id === id ? { ...i, quantity: clampQty(quantity) } : i)));
  },
  remove(id: string) {
    set(items.filter((i) => i.id !== id));
  },
  has(id: string) {
    load();
    return items.some((i) => i.id === id);
  },
  clear() {
    set(EMPTY);
  },
};

export const cartCount = (list: CartItem[]) => list.reduce((n, i) => n + i.quantity, 0);

export function formatMoney(amount: number, currency: string) {
  return `${currency} ${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
