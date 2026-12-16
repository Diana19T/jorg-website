import { MenuColumn } from "./MenuColumn";
import {
  categoriesColumns,
  collectionsLeftColumn,
  collectionsRightColumn,
  giftTiles,
  highJewelryColumn,
} from "./megaMenuData";
import { ROUTES } from "@/components/routes";
import styles from "./MegaMenu.module.css";

export type MegaMenuKey = "categories" | "collections" | "gift" | "highJewelry";

// Image order within every panel verified pixel-for-pixel against the
// "Property 1=open, …" mega-menu design exports.
const categoryImages = [
  "/images/mega-menu/categories/category-1.png",
  "/images/mega-menu/categories/category-3.png",
  "/images/mega-menu/categories/category-2.png",
  "/images/mega-menu/categories/category-4.png",
];

// Row 1 then row 2, left to right
const collectionsGridImages = [
  "/images/mega-menu/collections/grid-2.png",
  "/images/mega-menu/collections/grid-5.png",
  "/images/mega-menu/collections/grid-6.png",
  "/images/mega-menu/collections/grid-4.png",
  "/images/mega-menu/collections/grid-1.png",
  "/images/mega-menu/collections/grid-3.png",
];

const giftImages = [
  "/images/mega-menu/gift/gift-2.png",
  "/images/mega-menu/gift/gift-1.png",
  "/images/mega-menu/gift/gift-3.png",
];

// left (x181), Frame 152 (x762), Frame 153 (x1184)
const highJewelryImages = [
  "/images/mega-menu/high-jewelry/image-3.png",
  "/images/mega-menu/high-jewelry/image-2.png",
  "/images/mega-menu/high-jewelry/image-1.png",
];

/** Categories panel — node 25:1125, height 553px */
function CategoriesPanel() {
  return (
    <div className={styles.panel} data-panel="categories">
      <div className={styles.categoriesRow}>
        {categoriesColumns.map((col, i) => (
          <div className={styles.categoriesItem} key={col.title}>
            <a href={ROUTES.category}>
              <img
                src={categoryImages[i]}
                alt={col.title}
                width={217}
                height={272}
                className={styles.categoriesImage}
              />
            </a>
            <MenuColumn title={col.title} items={col.items} align="center" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Collections panel — node 25:1184, height 555px */
function CollectionsPanel() {
  return (
    <div className={styles.panel} data-panel="collections">
      <div className={styles.collectionsRow}>
        <div className={styles.collectionsLeft}>
          <a href={ROUTES.collection}>
          <img
            src="/images/mega-menu/collections/hero.png"
            alt="Collection feature"
            width={394}
            height={496}
            className={styles.collectionsHeroImage}
          />
          </a>
          <MenuColumn title={collectionsLeftColumn.title} items={collectionsLeftColumn.items} />
        </div>
        <div className={styles.collectionsRight}>
          <div className={styles.collectionsGrid}>
            {collectionsGridImages.map((src, i) => (
              <a key={src} href={ROUTES.product}>
                <img
                  src={src}
                  alt={`Collection piece ${i + 1}`}
                  width={199}
                  height={234}
                  className={styles.collectionsGridImage}
                />
              </a>
            ))}
          </div>
          <MenuColumn title={collectionsRightColumn.title} items={collectionsRightColumn.items} />
        </div>
      </div>
    </div>
  );
}

/** Gift panel — node 25:1171, height 430px */
function GiftPanel() {
  return (
    <div className={styles.panel} data-panel="gift">
      <div className={styles.giftRow}>
        {giftTiles.map((tile, i) => (
          <div className={styles.giftItem} key={tile.caption}>
            <a href={tile.href}>
              <img
                src={giftImages[i]}
                alt={tile.caption}
                width={408}
                height={272}
                className={styles.giftImage}
              />
            </a>
            <a href={tile.href} className={styles.giftCaption}>
              {tile.caption}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

/** High Jewelry panel — node 25:1109, height 555px */
function HighJewelryPanel() {
  return (
    <div className={styles.panel} data-panel="highJewelry">
      <div className={styles.hjRow}>
        {/* x-positions match Figma exactly: image(181) -> text(603) -> Frame 152(762) -> Frame 153(1184) */}
        <a href={ROUTES.product}>
          <img
            src={highJewelryImages[0]}
            alt="High Jewelry feature"
            width={394}
            height={496}
            className={`${styles.hjImage} ${styles.hjImage1}`}
          />
        </a>
        <div className={styles.hjTextColumn}>
          <MenuColumn title={highJewelryColumn.title} items={highJewelryColumn.items} />
        </div>
        <a href={ROUTES.product}>
          <img
            src={highJewelryImages[1]}
            alt="High Jewelry feature (Frame 152)"
            width={394}
            height={496}
            className={`${styles.hjImage} ${styles.hjImage2}`}
          />
        </a>
        <a href={ROUTES.product}>
          <img
            src={highJewelryImages[2]}
            alt="High Jewelry feature (Frame 153)"
            width={394}
            height={496}
            className={`${styles.hjImage} ${styles.hjImage3}`}
          />
        </a>
      </div>
    </div>
  );
}

const panels: Record<MegaMenuKey, () => JSX.Element> = {
  categories: CategoriesPanel,
  collections: CollectionsPanel,
  gift: GiftPanel,
  highJewelry: HighJewelryPanel,
};

export function MegaMenu({ activeKey }: { activeKey: MegaMenuKey | null }) {
  if (!activeKey) return null;
  const Panel = panels[activeKey];
  return (
    <div className={styles.overlay} data-open="true">
      <Panel />
    </div>
  );
}
