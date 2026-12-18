"use client";

import { ProductCard, type Product, type ProductCardLayout } from "./ProductCard";
import { priceValue, useSortOrder } from "./sortStore";
import styles from "./ProductGrid.module.css";

type ProductGridProps = ProductCardLayout & {
  products: Product[];
};

/** Product grid; follows the sort order picked in the FilterBar sort menu. */
export function ProductGrid({ products, ...layout }: ProductGridProps) {
  const order = useSortOrder();
  const list =
    order === "recommended"
      ? products
      : [...products].sort((a, b) =>
          order === "price-asc" ? priceValue(a.price) - priceValue(b.price) : priceValue(b.price) - priceValue(a.price),
        );

  return (
    <div className={styles.grid}>
      {list.map((product) => (
        <ProductCard key={product.name} {...product} {...layout} />
      ))}
    </div>
  );
}
