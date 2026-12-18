"use client";

import { useEffect, useState } from "react";
import { cart, cartCount, clampQty, formatMoney, useCart, type CartItem } from "@/components/cart/cartStore";
import { useSlideIn } from "@/components/primitives/useSlideIn";
import { ROUTES } from "@/components/routes";
import styles from "./CartDrawer.module.css";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

/** Quantity box: minus / editable number / plus. Typed values are applied on blur or Enter. */
function QuantityControl({ item }: { item: CartItem }) {
  // While the field is being edited it shows the typed text, otherwise the cart value.
  const [draft, setDraft] = useState<string | null>(null);

  const commit = () => {
    if (draft === null) return;
    const n = clampQty(Number(draft));
    setDraft(null);
    if (n !== item.quantity) cart.setQuantity(item.id, n);
  };

  return (
    <div className={styles.quantity}>
      <button
        type="button"
        className={styles.qtyMinus}
        aria-label="Decrease quantity"
        disabled={item.quantity <= 1}
        onClick={() => cart.setQuantity(item.id, item.quantity - 1)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/qty-minus.svg" width={12} height={12} alt="" />
      </button>
      <input
        className={styles.qtyValue}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={`Quantity of ${item.name}`}
        value={draft ?? String(item.quantity)}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 2))}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
      />
      <button
        type="button"
        className={styles.qtyPlus}
        aria-label="Increase quantity"
        onClick={() => cart.setQuantity(item.id, item.quantity + 1)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/qty-plus.svg" width={12} height={12} alt="" />
      </button>
    </div>
  );
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCart();
  const { mounted, shown } = useSlideIn(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  const count = cartCount(items);
  const currency = items[0]?.currency ?? "$";
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <>
      <div className={styles.overlay} data-shown={shown} onClick={onClose} aria-hidden="true" />
      <aside className={styles.panel} data-shown={shown} role="dialog" aria-modal="true" aria-label="Shopping bag">
        <p className={styles.title}>{count} Product</p>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/close.svg" width={12} height={12} alt="" />
        </button>

        {items.length === 0 ? (
          <p className={styles.empty}>Your bag is empty</p>
        ) : (
          <>
            <ul className={styles.items}>
              {items.map((item, i) => (
                <li key={item.id} className={styles.item}>
                  <a href={item.href}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.imageSrc} alt={item.name} width={134} height={167} className={styles.image} />
                  </a>
                  <a href={item.href} className={styles.name}>
                    {item.name}
                  </a>
                  <p className={styles.price}>{formatMoney(item.price * item.quantity, item.currency)}</p>
                  {item.size && <p className={styles.sku}>Size {item.size}</p>}
                  <QuantityControl item={item} />
                  <button type="button" className={styles.remove} onClick={() => cart.remove(item.id)}>
                    Remove
                  </button>
                  {i < items.length - 1 && <hr className={styles.divider} />}
                </li>
              ))}
            </ul>

            <div className={styles.footer}>
              <hr className={styles.footerDivider} />
              <p className={styles.subtotalLabel}>Subtotal</p>
              <p className={styles.subtotalValue}>{formatMoney(subtotal, currency)}</p>
              <a href={ROUTES.checkout} className={styles.checkout}>
                Checkout
              </a>
              <button type="button" className={styles.viewBag} onClick={onClose}>
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
