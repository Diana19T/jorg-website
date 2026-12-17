"use client";

import { useEffect, useRef, useState } from "react";
import { ProductCard, type Product } from "@/components/primitives/ProductCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/Icon";
import styles from "./page.module.css";

const STEP = 428; // one 427px card + 1px gap

/** "Curated For You": cards scroll horizontally (trackpad / swipe / drag of the scrollbar area) or with the arrows. */
export function RelatedCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scroll = (dir: -1 | 1) => trackRef.current?.scrollBy({ left: dir * STEP, behavior: "smooth" });

  return (
    <div className={styles.relatedGridWrap}>
      <div ref={trackRef} className={styles.relatedTrack} onScroll={update}>
        {products.map((product, i) => (
          <div key={`${product.name}-${i}`} className={styles.relatedSlide}>
            <ProductCard {...product} infoHeight={93} priceTop={39} />
          </div>
        ))}
      </div>
      <button
        type="button"
        className={styles.carouselButton}
        data-side="prev"
        aria-label="Previous"
        disabled={edges.start}
        onClick={() => scroll(-1)}
      >
        <ChevronLeftIcon size={12} />
      </button>
      <button
        type="button"
        className={styles.carouselButton}
        data-side="next"
        aria-label="Next"
        disabled={edges.end}
        onClick={() => scroll(1)}
      >
        <ChevronRightIcon size={12} />
      </button>
    </div>
  );
}
