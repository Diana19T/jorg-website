"use client";

import { useState, type CSSProperties } from "react";
import styles from "./FilterBar.module.css";

type FilterBarProps = {
  chips?: string[]; // New Arrivals has no chip row at all — Wedding Rings does
  defaultActive?: string;
  productCount: number;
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

export function FilterBar({ chips = [], defaultActive, productCount, buttonLetterSpacing = 0.84 }: FilterBarProps) {
  const [active, setActive] = useState(defaultActive ?? chips[0]);
  // Which way the selection moved: the new line slides in from that side, the old one slides out the other.
  const [dir, setDir] = useState<"left" | "right">("right");

  const select = (chip: string) => {
    if (chip === active) return;
    setDir(chips.indexOf(chip) > chips.indexOf(active) ? "right" : "left");
    setActive(chip);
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
        <span className={styles.count}>{productCount} products</span>
        <button type="button" className={styles.filterButton} style={{ letterSpacing: buttonLetterSpacing }}>
          Filter and sort
        </button>
      </div>
    </div>
  );
}
