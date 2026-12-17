import { ROUTES } from "@/components/routes";
import styles from "./ProductCard.module.css";

export type Product = {
  name: string;
  price: string;
  imageSrc: string;
  href?: string;
};

export type ProductCardLayout = {
  imageHeight?: number; // Category: 533px; New Arrivals: 532/533px depending on row
  infoHeight?: number; // Wedding Rings: 95px; New Arrivals: 96px / 93px
  priceFontSize?: number; // Wedding Rings: 13px; New Arrivals: 12px
  nameTop?: number;
  priceTop?: number;
};

type ProductCardProps = Product & ProductCardLayout;

export function ProductCard({
  name,
  price,
  imageSrc,
  href = ROUTES.product,
  imageHeight = 533,
  infoHeight = 95,
  priceFontSize = 13,
  nameTop = 15,
  priceTop = 38,
}: ProductCardProps) {
  return (
    <a href={href} className={styles.card} style={{ height: imageHeight + infoHeight }}>
      <div className={styles.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageSrc} alt={name} width={427} height={imageHeight} className={styles.image} style={{ height: imageHeight }} />
      </div>
      <div className={styles.info} style={{ height: infoHeight }}>
        <p className={styles.name} style={{ top: nameTop }}>
          {name}
        </p>
        <p className={styles.price} style={{ fontSize: priceFontSize, top: priceTop }}>
          {price}
        </p>
      </div>
    </a>
  );
}
