import type { CSSProperties } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductCard } from "@/components/primitives/ProductCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/Icon";
import { ROUTES } from "@/components/routes";
import { ResponsiveImage } from "@/components/primitives/ResponsiveImage";
import styles from "./page.module.css";

const IMG = "/images/home";
const MOBILE = "/images/mobile";

/** Positions below are in px from the top of each section, measured on the Home Page design export. */
type BannerProps = {
  image: string;
  alt: string;
  title: string;
  linkLabel: string;
  href: string;
  dark?: boolean;
  titleTop?: number;
  linkTop?: number;
  /** extra underline length past the end of the label */
  underlineExtra?: number;
  /** phone layout: text block aligned left instead of centred */
  mobileAlignLeft?: boolean;
  /** phone layout: banner height */
  mobileHeight?: number;
};

function Banner({
  image,
  alt,
  title,
  linkLabel,
  href,
  dark,
  titleTop = 838.5,
  linkTop = 893.75,
  underlineExtra = 0,
  mobileAlignLeft,
  mobileHeight = 350,
}: BannerProps) {
  return (
    <section
      className={styles.banner}
      data-dark={dark ? "true" : undefined}
      data-mobile-align={mobileAlignLeft ? "left" : undefined}
      style={
        {
          "--title-top": `${titleTop}px`,
          "--link-top": `${linkTop}px`,
          "--m-height": `${mobileHeight}px`,
        } as CSSProperties
      }
    >
      <ResponsiveImage
        src={`${IMG}/${image}.jpg`}
        mobileSrc={`${MOBILE}/home-${image}.jpg`}
        alt={alt}
        className={styles.bannerImage}
      />
      <h2 className={styles.bannerTitle}>{title}</h2>
      <a href={href} className={`${styles.textLink} ${styles.bannerLink}`} style={{ "--ul-extra": `${underlineExtra}px` } as CSSProperties}>
        {linkLabel}
      </a>
    </section>
  );
}

type SectionHeadProps = {
  title: string;
  href: string;
  underlineTop: number;
  linkTop?: number;
  linkSize?: number;
  /** horizontal offset of SEE ALL from the page centre */
  dx?: number;
};

function SectionHead({ title, href, underlineTop, linkTop = 41.5, linkSize = 14, dx = 0 }: SectionHeadProps) {
  return (
    <div className={styles.sectionHead}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <a href={href} className={styles.seeAll} style={
          {
            "--ul-top": `${underlineTop}px`,
            "--top": `${linkTop}px`,
            "--fs": `${linkSize}px`,
            "--dx": `${dx}px`,
          } as CSSProperties
        }>
        See all
      </a>
    </div>
  );
}

const categories = [
  { label: "Rings", image: "rings", href: ROUTES.category },
  { label: "Bracelets", image: "bracelets", href: ROUTES.category },
  { label: "Earrings", image: "earrings", href: ROUTES.category },
  { label: "Necklaces", image: "necklaces", href: ROUTES.category },
  { label: "Brooches", image: "brooches", href: ROUTES.category },
  { label: "Signet Ring", image: "signet-ring", href: ROUTES.category },
  { label: "Black Gold Ring", image: "black-gold-ring", href: ROUTES.category },
  { label: "Pendants", image: "pendants", href: ROUTES.category },
];

const bestsellers = [1, 2, 3, 4].map((n) => ({
  name: "Luna Diamond Band",
  price: "$3,180",
  imageSrc: `${IMG}/bestseller-${n}.jpg`,
}));

export default function HomePage() {
  return (
    <main className={styles.page}>
      <Header />

      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <ResponsiveImage
          src={`${IMG}/hero.jpg`}
          mobileSrc={`${MOBILE}/home-hero.jpg`}
          alt="Handmade luxury for women"
          className={styles.bannerImage}
        />
        <h1 className={styles.heroTitle}>Handmade Luxury For Women</h1>
        <a href={ROUTES.collection} className={`${styles.textLink} ${styles.heroLink}`}>
          Discover the collection
        </a>
        <div className={styles.heroDots} aria-hidden="true">
          <span className={styles.dot} />
          <span className={`${styles.dot} ${styles.dotActive}`} />
        </div>
      </section>

      {/* ---------- Intro ---------- */}
      <section className={styles.intro}>
        <p className={styles.introText}>
          Jewelry is a quiet expression of individuality, created for women who value presence{" "}
          <br />
          over perfection. Every piece is designed to become part of your personal story
        </p>
      </section>

      <Banner
        image="special-events"
        alt="Selection for special events"
        title="Selection For Special Events"
        linkLabel="For him"
        href={ROUTES.newArrivals}
      />

      {/* ---------- Categories ---------- */}
      <section className={styles.categories}>
        <SectionHead title="Categories" href={ROUTES.category} underlineTop={15} />
        <div className={styles.categoryGrid}>
          {categories.map((c) => (
            <a key={c.label} href={c.href} className={styles.categoryTile}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/category-${c.image}.jpg`} alt={c.label} className={styles.categoryImage} />
              <span className={styles.categoryLabel}>{c.label}</span>
            </a>
          ))}
        </div>
      </section>

      <Banner
        image="new-collection"
        alt="New collection"
        title="New Collection"
        linkLabel="For him"
        href={ROUTES.collection}
        dark
        titleTop={838}
      />

      {/* ---------- Our Bestsellers ---------- */}
      <section className={styles.bestsellers}>
        <SectionHead title="Our Bestsellers" href={ROUTES.newArrivals} underlineTop={18.5} dx={-3.5} />
        <div className={styles.bestsellerTrack}>
          {bestsellers.map((p, i) => (
            <div key={i} className={styles.bestsellerCard}>
              <ProductCard {...p} imageHeight={603} infoHeight={93} priceTop={39} />
            </div>
          ))}
          <button type="button" className={styles.carouselButton} data-side="prev" aria-label="Previous">
            <ChevronLeftIcon />
          </button>
          <button type="button" className={styles.carouselButton} data-side="next" aria-label="Next">
            <ChevronRightIcon />
          </button>
        </div>
      </section>

      <Banner
        image="tradition"
        alt="More than 50 years of jewelry tradition"
        title="More Than 50 Years Of Jewelry Tradition"
        linkLabel="Search for stores"
        href="#"
        titleTop={838}
        mobileHeight={384}
      />

      {/* ---------- Service In JORG ---------- */}
      <section className={styles.service}>
        <SectionHead title="Service In JORG" href="#" underlineTop={17.25} linkTop={41.5} linkSize={16} dx={-1} />
        <div className={styles.serviceRow}>
          <a href="#" className={styles.serviceItem}>
            <ResponsiveImage
              src={`${IMG}/service-packaging.jpg`}
              mobileSrc={`${MOBILE}/home-service-packaging.jpg`}
              alt="Signature packaging"
              className={styles.serviceImage}
            />
            <span className={styles.serviceLabel}>Signature Packaging</span>
          </a>
          <a href="#" className={styles.serviceItem}>
            <ResponsiveImage
              src={`${IMG}/service-engraving.jpg`}
              mobileSrc={`${MOBILE}/home-service-engraving.jpg`}
              alt="Custom engraving"
              className={styles.serviceImage}
            />
            <span className={styles.serviceLabel}>Custom Engraving</span>
          </a>
        </div>
      </section>

      <Banner
        image="boutiques"
        alt="Discover our boutiques"
        title="Discover Our Boutiques"
        linkLabel="Search for stores"
        href="#"
        titleTop={835.5}
        linkTop={891.75}
        underlineExtra={5.5}
        mobileAlignLeft
        mobileHeight={384}
      />

      <div className={styles.beforeFooter} />
      <Footer />
    </main>
  );
}
