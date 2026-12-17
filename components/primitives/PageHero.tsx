import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  titleWidth?: number; // Figma value differs per page: Wedding Rings 305px, New Arrivals 243px
  imageSrc: string;
  imageAlt: string;
  /** phone crop of the hero image */
  mobileImageSrc?: string;
  /** phone layout: text colour over the photo */
  mobileTone?: "light" | "dark";
};

export function PageHero({
  eyebrow,
  title,
  titleWidth = 305,
  imageSrc,
  imageAlt,
  mobileImageSrc,
  mobileTone = "dark",
}: PageHeroProps) {
  return (
    <div className={styles.hero} data-mobile-tone={mobileTone}>
      <ResponsiveImage
        src={imageSrc}
        mobileSrc={mobileImageSrc}
        alt={imageAlt}
        width={1710}
        height={534}
        className={styles.image}
      />
      <div className={styles.textBlock}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title} style={{ width: titleWidth }}>
          {title}
        </h1>
      </div>
    </div>
  );
}
