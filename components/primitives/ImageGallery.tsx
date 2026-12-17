"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ImageGallery.module.css";

export type GalleryImage = {
  src: string;
  alt: string;
  background: string; // Figma sets a distinct placeholder bg per image slot
};

type ImageGalleryProps = {
  images: GalleryImage[];
};

/**
 * Vertically stacked full-bleed gallery. The slide indicator (Component 44) stays fixed
 * on screen while the gallery scrolls; the dot of the photo in view is filled.
 */
export function ImageGallery({ images }: ImageGalleryProps) {
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // The active photo is the one crossing the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [images.length]);

  const goTo = (i: number) => slideRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className={styles.gallery}>
      {images.map((image, i) => (
        <div
          key={image.src}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          data-index={i}
          className={styles.slide}
          style={{ background: image.background }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} className={styles.image} />
        </div>
      ))}

      <div className={styles.dotsTrack}>
        <div className={styles.dots}>
          {images.map((image, d) => (
            <button
              key={d}
              type="button"
              className={styles.dot}
              data-active={d === active}
              aria-label={`Show photo ${d + 1}`}
              aria-current={d === active ? "true" : undefined}
              onClick={() => goTo(d)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
