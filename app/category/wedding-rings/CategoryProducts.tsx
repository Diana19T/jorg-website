"use client";

import { ProductGrid } from "@/components/primitives/ProductGrid";
import { ExploreMore } from "@/components/primitives/ExploreMore";
import { useActiveChip } from "@/components/primitives/chipStore";
import type { Product } from "@/components/primitives/ProductCard";
import styles from "./page.module.css";

export type TaggedProduct = Product & { tags: string[] };

const FIRST_PAGE = 16; // four rows of four
const MORE_PAGE = 12; // rows added by "Explore More"

type CategoryProductsProps = {
  /** cards for each chip, in display order */
  lists: Record<string, TaggedProduct[]>;
  defaultChip: string;
};

/**
 * Product grid + "Explore More" for the chip chosen in the FilterBar.
 * Switching chips swaps the cards (they fade in) and resets "Explore More".
 */
export function CategoryProducts({ lists, defaultChip }: CategoryProductsProps) {
  const chip = useActiveChip(defaultChip);
  const list = lists[chip] ?? lists[defaultChip];
  const first = list.slice(0, FIRST_PAGE);
  // next unseen products; small selections repeat their own cards, as the button did before
  const rest = list.slice(FIRST_PAGE, FIRST_PAGE + MORE_PAGE);
  const more = rest.length > 0 ? rest : list.slice(0, MORE_PAGE);
  const strip = (p: TaggedProduct): Product => ({ name: p.name, price: p.price, imageSrc: p.imageSrc, href: p.href });

  return (
    <div key={chip} className={styles.switchIn}>
      <div className={styles.gridSection}>
        <ProductGrid products={first.map(strip)} priceTop={40} />
      </div>

      <ExploreMore
        wrapClassName={styles.exploreMoreWrap}
        buttonClassName={styles.exploreMore}
        more={
          <div className={styles.gridSection}>
            <ProductGrid products={more.map(strip)} priceTop={40} />
          </div>
        }
      />
    </div>
  );
}
