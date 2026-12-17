"use client";

import { useState, type ReactNode } from "react";
import { ChevronRightSmallIcon } from "@/components/icons/Icon";
import styles from "./page.module.css";

const SIZES = ["14", "15", "16", "17", "18"];

/**
 * "Find your size" spoiler with the size picker (Component 20: default / hover / active),
 * plus the Add to Bag / Buy Now buttons. Adding to the bag without a size shows a warning
 * and opens the size picker.
 */
export function SizePurchase({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  const [warn, setWarn] = useState(false);

  const choose = (s: string) => {
    setSize(s);
    setWarn(false);
  };

  const addToBag = () => {
    if (!size) {
      setWarn(true);
      setOpen(true);
      return;
    }
    window.dispatchEvent(new Event("jorg:open-cart"));
  };

  return (
    <>
      <button
        type="button"
        className={styles.sizeRow}
        aria-expanded={open}
        aria-controls="size-picker"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{size ? `Size ${size}` : "Find your size"}</span>
        <ChevronRightSmallIcon className={styles.sizeIcon} data-open={open} />
      </button>

      {open && (
        <div id="size-picker" className={styles.sizePicker} role="radiogroup" aria-label="Size">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              className={styles.sizeOption}
              onClick={() => choose(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className={styles.buyBlock}>
        {warn && (
          <p className={styles.sizeWarning} role="alert">
            Please select your size before adding to bag
          </p>
        )}
        <div className={styles.buttonStack}>
          <button type="button" className={styles.addToBag} onClick={addToBag}>
            Add to Bag
          </button>
          <button type="button" className={styles.buyNow}>
            Buy Now
          </button>
        </div>
        {children}
      </div>
    </>
  );
}
