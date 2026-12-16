import { ProductCard, type Product, type ProductCardLayout } from "./ProductCard";
import styles from "./ProductGrid.module.css";

type ProductGridProps = ProductCardLayout & {
  products: Product[];
};

export function ProductGrid({ products, ...layout }: ProductGridProps) {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.name} {...product} {...layout} />
      ))}
    </div>
  );
}
