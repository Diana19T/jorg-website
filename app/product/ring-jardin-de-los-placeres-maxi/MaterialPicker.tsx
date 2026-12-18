"use client";

import { METALS, setMetal, useMetal } from "./metal";
import styles from "./page.module.css";

/** Metal swatches: the chosen one gets the black outline, the label above and the gallery photos follow it. */
export function MaterialPicker() {
  const metal = useMetal();
  const active = METALS.find((m) => m.metal === metal) ?? METALS[0];

  return (
    <div className={styles.materialBlock}>
      <p className={styles.materialLabel}>{active.label}</p>
      <div className={styles.swatchRow} role="radiogroup" aria-label="Metal">
        {METALS.map((m) => (
          <button
            key={m.metal}
            type="button"
            role="radio"
            aria-checked={m.metal === metal}
            className={styles.swatch}
            data-active={m.metal === metal}
            aria-label={m.label}
            onClick={() => setMetal(m.metal)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.swatch} alt="" width={68} height={68} />
          </button>
        ))}
      </div>
    </div>
  );
}
