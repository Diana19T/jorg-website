"use client";

import { useCallback, useState, type ReactNode } from "react";
import { ChevronRightSmallIcon } from "@/components/icons/Icon";
import { cart } from "@/components/cart/cartStore";
import { ROUTES } from "@/components/routes";
import { SizeGuide } from "./SizeGuide";
import { GALLERY, METALS, useMetal } from "./metal";
import styles from "./page.module.css";

const SIZES = ["14", "15", "16", "17", "18"];

/**
 * "Find your size" spoiler with the size picker (Component 20: default / hover / active),
 * plus the Add to Bag / Buy Now buttons. Both need a size: without one they show a warning
 * and open the size picker. Buy Now puts the ring in the bag and goes straight to checkout.
 */
export function SizePurchase({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  // which button asked for a size: the warning wording follows it
  const [warn, setWarn] = useState<"bag" | "buy" | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const closeGuide = useCallback(() => setGuideOpen(false), []);

  const choose = (s: string) => {
    setSize(s);
    setWarn(null);
  };

  const metal = useMetal();
  // the bag line follows the chosen metal: its own id, name and photo
  const item = (s: string) => ({
    id: `ring-jardin-de-los-placeres-maxi/${metal}/${s}`,
    name: `Ring Jardin de los Placeres Maxi, ${METALS.find((m) => m.metal === metal)?.label.replace(/^8KT /, "") ?? ""}`,
    size: s,
    price: 19430,
    currency: "€",
    imageSrc: GALLERY[metal][0].src,
    href: ROUTES.product,
  });

  const needSize = (from: "bag" | "buy") => {
    setWarn(from);
    setOpen(true);
  };

  const addToBag = () => {
    if (!size) return needSize("bag");
    cart.add(item(size));
    window.dispatchEvent(new Event("jorg:open-cart"));
  };

  const buyNow = () => {
    if (!size) return needSize("buy");
    const it = item(size);
    // already in the bag: go to checkout without adding a second one
    if (!cart.has(it.id)) cart.add(it);
    window.location.href = ROUTES.checkout;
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
          <span>{size ? `Size ${size}` : "Select size"}</span>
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
            {warn === "buy" ? "Please select your size before buying" : "Please select your size before adding to bag"}
          </p>
        )}
        <div className={styles.buttonStack}>
          <button type="button" className={styles.addToBag} onClick={addToBag}>
            Add to Bag
          </button>
          <button type="button" className={styles.buyNow} onClick={buyNow}>
            Buy Now
          </button>
        </div>
        {children}
      </div>

      <SizeGuide open={guideOpen} onClose={closeGuide} size={size} onSelect={choose} />
    </>
  );
}
