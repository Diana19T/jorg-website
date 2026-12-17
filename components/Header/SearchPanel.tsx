"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SearchIcon } from "@/components/icons/Icon";
import { useSlideIn } from "@/components/primitives/useSlideIn";
import { ROUTES } from "@/components/routes";
import styles from "./SearchPanel.module.css";

// Product counts are placeholders until the catalogue is connected.
const categories = [
  { label: "Collections", count: 126, href: ROUTES.collection },
  { label: "Rings", count: 84, href: ROUTES.category },
  { label: "Earrings", count: 52, href: ROUTES.category },
  { label: "Necklaces", count: 47, href: ROUTES.category },
  { label: "Bracelets", count: 38, href: ROUTES.category },
];

const popularSearches = ["solitaire ring", "diamond band", "halo ring", "rose gold", "pendant"];

const searchHref = (q: string) => `${ROUTES.category}?q=${encodeURIComponent(q)}`;

type SearchPanelProps = {
  open: boolean;
  onClose: () => void;
};

/** Search drop-down under the header; the rest of the page is dimmed. */
export function SearchPanel({ open, onClose }: SearchPanelProps) {
  const { mounted, shown } = useSlideIn(open);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Put the cursor in the field as soon as the panel is on screen.
  useEffect(() => {
    if (shown) inputRef.current?.focus();
  }, [shown]);

  if (!mounted) return null;

  const q = query.trim().toLowerCase();
  const matchingCategories = categories.filter((c) => c.label.toLowerCase().includes(q));
  const matchingSearches = popularSearches.filter((s) => s.includes(q));

  return (
    <>
      {/* The dimmed page sits under the header (z-index below it), so the header stays bright. */}
      {createPortal(<div className={styles.overlay} data-shown={shown} onClick={onClose} aria-hidden="true" />, document.body)}

      <div className={styles.panel} data-shown={shown} role="dialog" aria-label="Search">
        <form
          className={styles.field}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (q) window.location.href = searchHref(query.trim());
          }}
        >
          <SearchIcon size={20} alt="" className={styles.fieldIcon} />
          <input
            ref={inputRef}
            type="search"
            className={styles.input}
            placeholder="Search: ring, necklace, gold…"
            aria-label="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className={styles.columns}>
          <div className={styles.categories}>
            <p className={styles.heading}>Categories</p>
            <ul className={styles.list}>
              {matchingCategories.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className={styles.categoryRow}>
                    <span>{c.label}</span>
                    <span className={styles.count}>{c.count}</span>
                  </a>
                </li>
              ))}
              {matchingCategories.length === 0 && <li className={styles.empty}>No matching categories</li>}
            </ul>
          </div>

          <div className={styles.popular}>
            <p className={styles.heading}>Popular searches</p>
            <ul className={styles.list}>
              {matchingSearches.map((s) => (
                <li key={s}>
                  <a href={searchHref(s)} className={styles.searchRow}>
                    {s}
                  </a>
                </li>
              ))}
              {matchingSearches.length === 0 && q && (
                <li>
                  <a href={searchHref(query.trim())} className={styles.searchRow}>
                    Search for “{query.trim()}”
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
