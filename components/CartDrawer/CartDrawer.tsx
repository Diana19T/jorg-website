"use client";

import { ROUTES } from "@/components/routes";
import styles from "./CartDrawer.module.css";

type CartItem = {
  name: string;
  sku: string;
  price: string;
  quantity: number;
  imageSrc: string;
};

// Contents transcribed from the "Frame 21" (open bag) design export.
const items: CartItem[] = [
  { name: "Noir Signet Ring", sku: "0110.3", price: "$ 1,750.00", quantity: 1, imageSrc: "/images/cart/noir-signet-ring.png" },
  { name: "Golden Pulse Ring", sku: "0110.3", price: "$ 1,000.00", quantity: 1, imageSrc: "/images/cart/golden-pulse-ring.png" },
];

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  if (!open) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <aside className={styles.panel} role="dialog" aria-modal="true" aria-label="Shopping bag">
        <p className={styles.title}>{items.length} Product</p>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/close.svg" width={12} height={12} alt="" />
        </button>

        <ul className={styles.items}>
          {items.map((item, i) => (
            <li key={item.name} className={styles.item}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <a href={ROUTES.product}>
                <img src={item.imageSrc} alt={item.name} width={134} height={167} className={styles.image} />
              </a>
              <a href={ROUTES.product} className={styles.name}>
                {item.name}
              </a>
              <p className={styles.price}>{item.price}</p>
              <p className={styles.sku}>{item.sku}</p>
              <div className={styles.quantity}>
                <button type="button" className={styles.qtyMinus} aria-label="Decrease quantity">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/qty-minus.svg" width={12} height={12} alt="" />
                </button>
                <span className={styles.qtyValue}>{item.quantity}</span>
                <button type="button" className={styles.qtyPlus} aria-label="Increase quantity">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/qty-plus.svg" width={12} height={12} alt="" />
                </button>
              </div>
              <button type="button" className={styles.remove}>
                Remove
              </button>
              {i < items.length - 1 && <hr className={styles.divider} />}
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <hr className={styles.footerDivider} />
          <p className={styles.subtotalLabel}>Subtotal</p>
          <p className={styles.subtotalValue}>$ 2,750.00</p>
          <button type="button" className={styles.checkout}>
            Checkout
          </button>
          <button type="button" className={styles.viewBag}>
            View shopping bag
          </button>
        </div>
      </aside>
    </>
  );
}
