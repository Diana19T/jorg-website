"use client";

import { useState, type ReactNode } from "react";
import { ROUTES } from "@/components/routes";
import {
  categoriesColumns,
  categoryImages,
  collectionsGridImages,
  collectionsLeftColumn,
  collectionsRightColumn,
  giftImages,
  giftTiles,
  highJewelryColumn,
  highJewelryImages,
} from "./megaMenuData";
import styles from "./MobileMenu.module.css";

type Link = { label: string; href: string };
type PanelKey = "gift" | "collections" | "categories" | "highJewelry";

const items: { label: string; href: string; panel?: PanelKey }[] = [
  { label: "New", href: ROUTES.newArrivals },
  { label: "Gift", href: ROUTES.newArrivals, panel: "gift" },
  { label: "Collections", href: ROUTES.collection, panel: "collections" },
  { label: "Categories", href: ROUTES.category, panel: "categories" },
  { label: "Classic Line", href: ROUTES.collection },
  { label: "High Jewelry", href: ROUTES.product, panel: "highJewelry" },
  { label: "About Us", href: "#" },
];

function Group({ title, links }: { title: string; links: Link[] }) {
  return (
    <div className={styles.group}>
      <p className={styles.groupTitle}>{title}</p>
      <ul className={styles.groupList}>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Thumbs({ images, href, className }: { images: string[]; href: string; className: string }) {
  return (
    <div className={className}>
      {images.map((src) => (
        <a key={src} href={href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" />
        </a>
      ))}
    </div>
  );
}

/** Contents of the open sections (open_Gift / Collections / Categories / High_Jewelry mobile designs). */
const panels: Record<PanelKey, ReactNode> = {
  gift: (
    <div className={styles.giftTiles}>
      {giftTiles.map((tile, i) => (
        <a key={tile.caption} href={tile.href} className={styles.giftTile}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={giftImages[i]} alt="" />
          <span>{tile.caption}</span>
        </a>
      ))}
    </div>
  ),
  collections: (
    <>
      <a href={ROUTES.collection} className={styles.collectionsHero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mega-menu/collections/hero.png" alt="" />
      </a>
      <Group title={collectionsLeftColumn.title} links={collectionsLeftColumn.items} />
      <Thumbs images={collectionsGridImages.slice(0, 3)} href={ROUTES.collection} className={styles.collectionsThumbs} />
      <Group title={collectionsRightColumn.title} links={collectionsRightColumn.items} />
    </>
  ),
  categories: (
    <>
      <Thumbs images={categoryImages.slice(0, 2)} href={ROUTES.category} className={styles.categoriesThumbs} />
      <div className={styles.categoriesGroups}>
        {categoriesColumns.map((column) => (
          <Group key={column.title} title={column.title} links={column.items} />
        ))}
      </div>
    </>
  ),
  highJewelry: (
    <>
      <Thumbs images={highJewelryImages} href={ROUTES.product} className={styles.highJewelryThumbs} />
      <Group title={highJewelryColumn.title} links={highJewelryColumn.items} />
    </>
  ),
};

/** Full-screen menu under the mobile header (header_menu_mobile design). */
export function MobileMenu({ open }: { open: boolean }) {
  const [expanded, setExpanded] = useState<PanelKey | null>(null);
  if (!open) return null;

  return (
    <div className={styles.menu} id="mobile-menu">
      <ul className={styles.list}>
        {items.map((item) => {
          const panel = item.panel;
          return (
            <li key={item.label} className={styles.item}>
              {panel ? (
                <>
                  <button
                    type="button"
                    className={styles.row}
                    aria-expanded={expanded === panel}
                    onClick={() => setExpanded(expanded === panel ? null : panel)}
                  >
                    {item.label}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/icons/menu-chevron.svg" width={12} height={12} alt="" className={styles.chevron} />
                  </button>
                  {expanded === panel && (
                    <div className={styles.panel} data-panel={panel}>
                      {panels[panel]}
                    </div>
                  )}
                </>
              ) : (
                <a href={item.href} className={styles.row}>
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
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
