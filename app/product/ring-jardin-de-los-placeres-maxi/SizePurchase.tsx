"use client";

import { useCallback, useState, type ReactNode } from "react";
import { ChevronRightSmallIcon } from "@/components/icons/Icon";
import { cart } from "@/components/cart/cartStore";
import { ROUTES } from "@/components/routes";
import { SizeGuide } from "./SizeGuide";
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
  const [guideOpen, setGuideOpen] = useState(false);
  const closeGuide = useCallback(() => setGuideOpen(false), []);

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
    cart.add({
      id: `ring-jardin-de-los-placeres-maxi/${size}`,
      name: "Ring Jardin de los Placeres Maxi",
      size,
      price: 19430,
      currency: "€",
      imageSrc:
        "/images/product/ring-jardin-de-los-placeres-maxi/gallery-1.png",
      href: ROUTES.product,
    });
    window.dispatchEvent(new Event("jorg:open-cart"));
  };

  return (
    <>
      <div className={styles.guideRow}>
        <span>Find your size</span>
        <button type="button" className={styles.guideLink} onClick={() => setGuideOpen(true)}>
          Size guide
        </button>
      </div>

      <div className={styles.sizeSection}>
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
          <div
            id="size-picker"
            className={styles.sizePicker}
            role="radiogroup"
            aria-label="Size"
          >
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
      </div>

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

      <SizeGuide open={guideOpen} onClose={closeGuide} size={size} onSelect={choose} />
    </>
  );
}
