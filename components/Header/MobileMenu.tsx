"use client";

import { useState } from "react";
import { ROUTES } from "@/components/routes";
import {
  categoriesColumns,
  collectionsLeftColumn,
  collectionsRightColumn,
  giftTiles,
  highJewelryColumn,
} from "./megaMenuData";
import styles from "./MobileMenu.module.css";

type Link = { label: string; href: string };

const items: { label: string; href: string; children?: Link[] }[] = [
  { label: "New", href: ROUTES.newArrivals },
  { label: "Gift", href: ROUTES.newArrivals, children: giftTiles.map((t) => ({ label: t.caption, href: t.href })) },
  { label: "Collections", href: ROUTES.collection, children: [...collectionsLeftColumn.items, ...collectionsRightColumn.items] },
  { label: "Categories", href: ROUTES.category, children: categoriesColumns.flatMap((c) => c.items) },
  { label: "Classic Line", href: ROUTES.collection },
  { label: "High Jewelry", href: ROUTES.product, children: highJewelryColumn.items },
  { label: "About Us", href: "#" },
];

/** Full-screen menu under the mobile header (header_menu_mobile design). */
export function MobileMenu({ open }: { open: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  if (!open) return null;

  return (
    <div className={styles.menu} id="mobile-menu">
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.label} className={styles.item}>
            {item.children ? (
              <>
                <button
                  type="button"
                  className={styles.row}
                  aria-expanded={expanded === item.label}
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                >
                  {item.label}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/menu-chevron.svg" width={12} height={12} alt="" className={styles.chevron} />
                </button>
                {expanded === item.label && (
                  <ul className={styles.subList}>
                    <li>
                      <a href={item.href}>View all</a>
                    </li>
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a href={child.href}>{child.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <a href={item.href} className={styles.row}>
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className={styles.contacts}>
        <a href="tel:+34836950345">+34 836 950 35 45</a>
        <a href="mailto:sales@jorg.com">sales@jorg.com</a>
        <div className={styles.social}>
          <a href="#">Instagram</a>
          <a href="#">Pinterest</a>
          <a href="#">YouTube</a>
        </div>
      </div>
    </div>
  );
}
