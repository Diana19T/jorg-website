"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useSlideIn } from "./useSlideIn";
import styles from "./FilterPanel.module.css";

type Option = { label: string; icon?: ReactNode };
type Group = { id: string; title: string; options: Option[]; visible?: number };

/** Outline of each stone cut, drawn in an 18×18 box. */
const cut = (shape: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#1d1d1d" strokeWidth="1" aria-hidden="true">
    {shape}
  </svg>
);

const GROUPS: Group[] = [
  {
    id: "gemstones",
    title: "Gemstones",
    visible: 5,
    options: ["Am+n", "Qtz+n+ag", "Qtz+n+c", "Rhodolite", "Diamond", "Sapphire", "Emerald", "Ruby", "Pearl"].map((label) => ({ label })),
  },
  {
    id: "cut",
    title: "Stone cut",
    options: [
      { label: "Round", icon: cut(<circle cx="9" cy="9" r="7.5" />) },
      { label: "Oval", icon: cut(<ellipse cx="9" cy="9" rx="5.5" ry="7.5" />) },
      { label: "Pear", icon: cut(<path d="M9 1.5C6 6 3.5 8.6 3.5 11.2a5.5 5.5 0 0 0 11 0C14.5 8.6 12 6 9 1.5Z" />) },
      { label: "Marquise", icon: cut(<path d="M9 1.2C12.6 4.6 13.8 7 13.8 9s-1.2 4.4-4.8 7.8C5.4 13.4 4.2 11 4.2 9S5.4 4.6 9 1.2Z" />) },
      { label: "Baguette", icon: cut(<rect x="5" y="1.5" width="8" height="15" />) },
      { label: "Cushion", icon: cut(<rect x="2" y="2" width="14" height="14" rx="4" />) },
    ],
  },
  {
    id: "selection",
    title: "Selection for",
    options: ["Women", "Men", "Unisex"].map((label) => ({ label })),
  },
  {
    id: "metal",
    title: "Metal colour",
    options: ["Rose and White", "White", "Yellow", "Yellow and White"].map((label) => ({ label })),
  },
  {
    id: "price",
    title: "Price",
    visible: 5,
    options: [
      "€1,290 - €10,000",
      "€10,000 - €20,000",
      "€20,000 - €30,000",
      "€30,000 - €40,000",
      "€40,000 - €50,000",
      "€50,000 - €100,000",
      "€100,000 +",
    ].map((label) => ({ label })),
  },
];

const fmt = (n: number) => `€${n.toLocaleString("en-US")}`;

/** Share of products left after one filter (0.5–0.8), fixed per option so the numbers stay the same. */
function keepShare(key: string) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return 0.5 + (h % 31) / 100;
}

/**
 * Share of products still shown for the chosen filters. Every extra filter narrows the list,
 * so the count only goes down as more are ticked.
 */
export function filterShare(checked: Iterable<string>, customPrice: boolean) {
  let share = customPrice ? 0.55 : 1;
  for (const key of checked) share *= keepShare(key);
  return share;
}

export const filteredCount = (base: number, share: number) => (share >= 1 ? base : Math.max(1, Math.round(base * share)));

type FilterPanelProps = {
  open: boolean;
  onClose: () => void;
  /** products before filtering (the chosen chip's count) */
  productCount: number;
  /** reports the share of products left, see filterShare */
  onShareChange?: (share: number) => void;
};

/** "Filters" panel: slides in from the right over a dimmed page, like the size guide (512px wide). */
export function FilterPanel({ open, onClose, productCount, onShareChange }: FilterPanelProps) {
  const { mounted, shown } = useSlideIn(open);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [customPrice, setCustomPrice] = useState<[number, number] | null>(null);

  const share = filterShare(checked, customPrice !== null);
  useEffect(() => {
    onShareChange?.(share);
  }, [share, onShareChange]);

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

  if (!mounted) return null;

  const toggleIn = (set: Set<string>, key: string) => {
    const next = new Set(set);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    return next;
  };

  const applyPrice = () => {
    const from = Number(priceFrom.replace(/\D/g, ""));
    const to = Number(priceTo.replace(/\D/g, ""));
    if (!priceFrom && !priceTo) {
      setCustomPrice(null);
      return;
    }
    let lo = priceFrom ? from : 0;
    let hi = priceTo ? to : Infinity;
    if (lo > hi) [lo, hi] = [hi, lo];
    const range: [number, number] = [lo, hi];
    setCustomPrice(range);
    setPriceFrom(String(range[0]));
    setPriceTo(Number.isFinite(range[1]) ? String(range[1]) : "");
    // a typed range replaces the preset price ranges
    setChecked((prev) => new Set([...prev].filter((k) => !k.startsWith("price:"))));
  };

  const clearAll = () => {
    setChecked(new Set());
    setCustomPrice(null);
    setPriceFrom("");
    setPriceTo("");
  };

  return createPortal(
    <>
      <div className={styles.overlay} data-shown={shown} onClick={onClose} aria-hidden="true" />
      <aside className={styles.panel} data-shown={shown} role="dialog" aria-modal="true" aria-labelledby="filters-title">
        <div className={styles.head}>
          <p className={styles.headTitle} id="filters-title">
            Filters
          </p>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 1l10 10M11 1 1 11" stroke="#1d1d1d" strokeWidth="1.2" />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          {GROUPS.map((group) => {
            const isOpen = !collapsed.has(group.id);
            const showAll = expanded.has(group.id) || !group.visible;
            const options = showAll ? group.options : group.options.slice(0, group.visible);
            return (
              <section key={group.id} className={styles.group}>
                <button
                  type="button"
                  className={styles.groupHead}
                  aria-expanded={isOpen}
                  onClick={() => setCollapsed((c) => toggleIn(c, group.id))}
                >
                  {group.title}
                  <svg className={styles.chevron} width="16" height="9" viewBox="0 0 16 9" fill="none" aria-hidden="true">
                    <path d="M1 1l7 7 7-7" stroke="#1d1d1d" strokeWidth="1.1" />
                  </svg>
                </button>

                <div className={styles.groupBody} data-open={isOpen}>
                  <div className={styles.groupInner}>
                    <ul className={styles.options}>
                      {options.map((opt) => {
                        const key = `${group.id}:${opt.label}`;
                        return (
                          <li key={key}>
                            <label className={styles.option}>
                              <input
                                type="checkbox"
                                className={styles.check}
                                checked={checked.has(key)}
                                onChange={() => {
                                  setChecked((c) => toggleIn(c, key));
                                  if (group.id === "price") setCustomPrice(null);
                                }}
                              />
                              {opt.icon && <span className={styles.cutIcon}>{opt.icon}</span>}
                              {opt.label}
                            </label>
                          </li>
                        );
                      })}
                    </ul>

                    {group.visible && group.options.length > group.visible && (
                      <button
                        type="button"
                        className={styles.more}
                        onClick={() => setExpanded((e) => toggleIn(e, group.id))}
                      >
                        {showAll ? "Less" : "More"}
                      </button>
                    )}

                    {group.id === "price" && (
                      <form
                        className={styles.priceForm}
                        onSubmit={(e) => {
                          e.preventDefault();
                          applyPrice();
                        }}
                      >
                        <label className={styles.priceField}>
                          <span className={styles.priceLabel}>From</span>
                          <span className={styles.priceInputWrap}>
                            €
                            <input
                              className={styles.priceInput}
                              inputMode="numeric"
                              placeholder="0"
                              aria-label="Price from, euro"
                              value={priceFrom}
                              onChange={(e) => setPriceFrom(e.target.value.replace(/\D/g, "").slice(0, 7))}
                            />
                          </span>
                        </label>
                        <span className={styles.priceDash} aria-hidden="true">
                          –
                        </span>
                        <label className={styles.priceField}>
                          <span className={styles.priceLabel}>To</span>
                          <span className={styles.priceInputWrap}>
                            €
                            <input
                              className={styles.priceInput}
                              inputMode="numeric"
                              placeholder="100,000"
                              aria-label="Price to, euro"
                              value={priceTo}
                              onChange={(e) => setPriceTo(e.target.value.replace(/\D/g, "").slice(0, 7))}
                            />
                          </span>
                        </label>
                        <button type="submit" className={styles.priceOk}>
                          OK
                        </button>
                      </form>
                    )}
                    {group.id === "price" && customPrice && (
                      <p className={styles.priceApplied}>
                        Price: {fmt(customPrice[0])}
                        {Number.isFinite(customPrice[1]) ? ` - ${fmt(customPrice[1])}` : " +"}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className={styles.foot}>
          <button type="button" className={styles.clear} onClick={clearAll}>
            Clear all
          </button>
          <button type="button" className={styles.apply} onClick={onClose}>
            Show <span key={filteredCount(productCount, share)} className={styles.applyCount}>{filteredCount(productCount, share)}</span> products
          </button>
        </div>
      </aside>
    </>,
    document.body,
  );
}
