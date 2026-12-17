"use client";

import { useState } from "react";
import styles from "./page.module.css";

export type Material = { label: string; src: string };

/** Metal swatches: clicking one moves the black outline to it and updates the label above. */
export function MaterialPicker({ materials }: { materials: Material[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.materialBlock}>
      <p className={styles.materialLabel}>{materials[active].label}</p>
      <div className={styles.swatchRow} role="radiogroup" aria-label="Metal">
        {materials.map((m, i) => (
          <button
            key={m.label}
            type="button"
            role="radio"
            aria-checked={i === active}
            className={styles.swatch}
            data-active={i === active}
            aria-label={m.label}
            onClick={() => setActive(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.src} alt="" width={68} height={68} />
          </button>
        ))}
      </div>
    </div>
  );
}
