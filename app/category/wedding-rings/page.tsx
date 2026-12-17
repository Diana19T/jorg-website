import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Breadcrumb } from "@/components/primitives/Breadcrumb";
import { PageHero } from "@/components/primitives/PageHero";
import { FilterBar } from "@/components/primitives/FilterBar";
import { ProductGrid } from "@/components/primitives/ProductGrid";
import { ExploreMore } from "@/components/primitives/ExploreMore";
import type { Product } from "@/components/primitives/ProductCard";
import { ROUTES } from "@/components/routes";
import styles from "./page.module.css";

// Products transcribed in on-page order (left-to-right, top-to-bottom) from Category.png.
// Image-to-product pairing verified pixel-for-pixel against the Category page design export.
const products: Product[] = [
  { name: "Noir Signet Ring", price: "$2,450", imageSrc: "/images/category/wedding-rings/grid-8.png" },
  { name: "Luna Diamond Band", price: "$3,180", imageSrc: "/images/category/wedding-rings/grid-3.png" },
  { name: "Obsidian Ring", price: "$4,900", imageSrc: "/images/category/wedding-rings/grid-5.png" },
  { name: "Pure Trace Ring", price: "$2,780", imageSrc: "/images/category/wedding-rings/grid-1.png" },
  { name: "Silent Glow Ring", price: "$3,650", imageSrc: "/images/category/wedding-rings/grid-7.png" },
  { name: "Halo Ring", price: "$2,290", imageSrc: "/images/category/wedding-rings/grid-10.png" },
  { name: "Eclipse Ring", price: "$5,400", imageSrc: "/images/category/wedding-rings/grid-11.png" },
  { name: "Golden Pulse Ring", price: "$3,050", imageSrc: "/images/category/wedding-rings/grid-4.png" },
  { name: "Muse Ring", price: "$2,860", imageSrc: "/images/category/wedding-rings/grid-6.png" },
  { name: "Aura Ring", price: "$3,920", imageSrc: "/images/category/wedding-rings/grid-12.png" },
  { name: "Celeste Ring", price: "$2,150", imageSrc: "/images/category/wedding-rings/grid-9.png" },
  { name: "Éclat Ring", price: "$4,300", imageSrc: "/images/category/wedding-rings/grid-2.png" },
  { name: "Luna Chain", price: "$3,400", imageSrc: "/images/category/wedding-rings/grid-13.png" },
  { name: "Quiet Glow", price: "$2,650", imageSrc: "/images/category/wedding-rings/grid-14.png" },
  { name: "Soft Gravity", price: "$3,780", imageSrc: "/images/category/wedding-rings/grid-16.png" },
  { name: "Noir Element", price: "$4,150", imageSrc: "/images/category/wedding-rings/grid-15.png" },
];

export default function WeddingRingsPage() {
  return (
    <main className={styles.page}>
      <Header />

      <Breadcrumb
        items={[
          { label: "Home", href: ROUTES.home },
          { label: "Rings", href: ROUTES.category },
          { label: "Wedding Rings" },
        ]}
      />

      <PageHero
        eyebrow="Exquisite Jewelry"
        title="Wedding Rings"
        imageSrc="/images/category/wedding-rings/hero.png"
        imageAlt="Wedding Rings"
        mobileImageSrc="/images/mobile/category-hero.jpg"
        mobileTone="light"
      />

      <p className={styles.intro}>
        Discover rings that blend exquisite craftsmanship with modern design. From delicate
        styles to striking pieces with sculptural forms, each one is created to become part of
        your personal story.
      </p>

      <FilterBar
        chips={["View all", "Diamond", "White Gold", "Yellow Gold", "Classic"]}
        defaultActive="Diamond"
        productCount={84}
      />

      <div className={styles.gridSection}>
        <ProductGrid products={products} priceTop={40} />
      </div>

      <ExploreMore
        wrapClassName={styles.exploreMoreWrap}
        buttonClassName={styles.exploreMore}
        more={
          <div className={styles.gridSection}>
            {/* three more rows: copies of the first 12 cards */}
            <ProductGrid products={products.slice(0, 12)} priceTop={40} />
          </div>
        }
      />

      <Footer />
    </main>
  );
}
