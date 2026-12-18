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
 * Desktop: vertically stacked full-bleed gallery; the slide indicator (Component 44) stays fixed
 * on screen while the gallery scrolls and the dot of the photo in view is filled.
 * Mobile: the same photos become a horizontal slider with arrows and the dots below it.
 */
export function ImageGallery({ images }: ImageGalleryProps) {
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The track only scrolls sideways on mobile, where it is a slider.
  const isSlider = () => {
    const track = trackRef.current;
    return !!track && track.scrollWidth > track.clientWidth + 1;
  };

  const onTrackScroll = () => {
    const track = trackRef.current;
    if (track && isSlider()) setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  useEffect(() => {
    // The active photo is the one crossing the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        if (isSlider()) return; // the slider reports its own position
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [images]); // a new set of photos (e.g. another metal) means new slides to watch

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (track && isSlider()) {
      const next = (i + images.length) % images.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    } else {
      slideRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={styles.gallery}>
      <div ref={trackRef} className={styles.track} onScroll={onTrackScroll}>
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
      </div>

      <button type="button" className={styles.arrow} data-side="prev" aria-label="Previous photo" onClick={() => goTo(active - 1)}>
        <svg width="9" height="15" viewBox="0 0 9 15" fill="none" aria-hidden="true">
          <path d="M8 1 1.5 7.5 8 14" stroke="#1d1d1d" strokeWidth="1.4" />
        </svg>
      </button>
      <button type="button" className={styles.arrow} data-side="next" aria-label="Next photo" onClick={() => goTo(active + 1)}>
        <svg width="9" height="15" viewBox="0 0 9 15" fill="none" aria-hidden="true">
          <path d="M1 1l6.5 6.5L1 14" stroke="#1d1d1d" strokeWidth="1.4" />
        </svg>
      </button>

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
