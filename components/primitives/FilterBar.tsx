"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FilterPanel, filteredCount } from "./FilterPanel";
import { SORT_OPTIONS, setSortOrder, useSortOrder } from "./sortStore";
import { setActiveChip, useActiveChip } from "./chipStore";
import styles from "./FilterBar.module.css";

type FilterBarProps = {
  chips?: string[]; // New Arrivals has no chip row at all — Wedding Rings does
  defaultActive?: string;
  productCount: number;
  /** Product count per chip; the number next to the sort icon follows the chosen chip. */
  counts?: Record<string, number>;
  buttonLetterSpacing?: number;
};

/** Time the bold sweep / underline takes, same as the header link underline. */
const SWITCH_MS = 200;

/**
 * Chip label: a hidden bold copy reserves the bold width (so neighbours never shift),
 * and each letter turns bold / regular in turn, sweeping in the direction of the switch.
 */
function ChipLabel({ text, dir }: { text: string; dir: "left" | "right" }) {
  const letters = Array.from(text);
  const n = letters.length;
  return (
    <span className={styles.label} aria-hidden="true">
      <span className={styles.sizer}>{text}</span>
      <span className={styles.letters}>
        {letters.map((ch, i) => {
          const step = dir === "right" ? i : n - 1 - i;
          return (
            <span key={i} className={styles.letter} style={{ "--d": `${Math.round((step / n) * SWITCH_MS)}ms` } as CSSProperties}>
              {ch}
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** Up / down arrows icon that opens the sort menu. */
function SortMenu() {
  const [open, setOpen] = useState(false);
  const order = useSortOrder();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.sort} ref={ref}>
      <button
        type="button"
        className={styles.sortButton}
        aria-label="Sort"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="#1d1d1d" strokeWidth="1.2" aria-hidden="true">
          <path d="M5 19V1.5M1.2 5.3 5 1.5l3.8 3.8M13 1v17.5M9.2 14.7l3.8 3.8 3.8-3.8" />
        </svg>
      </button>
      <ul className={styles.sortMenu} data-open={open} role="listbox" aria-label="Sort by">
        {SORT_OPTIONS.map((opt) => (
          <li key={opt.value} role="option" aria-selected={order === opt.value}>
            <button
              type="button"
              className={styles.sortOption}
              data-active={order === opt.value}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setSortOrder(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FilterBar({ chips = [], defaultActive, productCount, counts, buttonLetterSpacing = 0.84 }: FilterBarProps) {
  const active = useActiveChip(defaultActive ?? chips[0] ?? "");
  const baseCount = counts?.[active] ?? productCount;
  // share of products left after the filters in the side panel (1 = no filters)
  const [share, setShare] = useState(1);
  const count = filteredCount(baseCount, share);
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Which way the selection moved: the new line slides in from that side, the old one slides out the other.
  const [dir, setDir] = useState<"left" | "right">("right");

  const select = (chip: string) => {
    if (chip === active) return;
    setDir(chips.indexOf(chip) > chips.indexOf(active) ? "right" : "left");
    setActiveChip(chip);
  };

  return (
    <div className={styles.bar} data-has-chips={chips.length > 0} data-dir={dir}>
      {chips.length > 0 && (
        <ul className={styles.chips}>
          {chips.map((chip) => (
            <li key={chip}>
              <button
                type="button"
                className={styles.chip}
                data-active={active === chip}
                aria-pressed={active === chip}
                aria-label={chip}
                onClick={() => select(chip)}
              >
                <ChipLabel text={chip} dir={dir} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.right}>
        <span key={count} className={styles.count} aria-live="polite">
          {count} products
        </span>
        <div className={styles.controls}>
          <SortMenu />
          <button
            type="button"
            className={styles.filterButton}
            style={{ letterSpacing: buttonLetterSpacing }}
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((o) => !o)}
          >
            {filtersOpen ? "Hide filters" : "Filters"}
          </button>
        </div>
      </div>

      <FilterPanel
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        productCount={baseCount}
        onShareChange={setShare}
      />
    </div>
  );
}
