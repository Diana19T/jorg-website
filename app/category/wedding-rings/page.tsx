import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Breadcrumb } from "@/components/primitives/Breadcrumb";
import { PageHero } from "@/components/primitives/PageHero";
import { FilterBar } from "@/components/primitives/FilterBar";
import { ROUTES } from "@/components/routes";
import { CategoryProducts, type TaggedProduct } from "./CategoryProducts";
import styles from "./page.module.css";

const GRID = "/images/category/wedding-rings";
const NA = "/images/new-arrivals";
const REL = "/images/product/related";

// Tags drive the chips: "Diamond", "White Gold", "Yellow Gold", "Classic" ("View all" shows everything).
// The first 16 Diamond products are the design's grid, in on-page order (verified against Category.png).
const catalog: TaggedProduct[] = [
  { name: "Noir Signet Ring", price: "$2,450", imageSrc: `${GRID}/grid-8.png`, tags: ["Diamond", "White Gold"] },
  { name: "Luna Diamond Band", price: "$3,180", imageSrc: `${GRID}/grid-3.png`, tags: ["Diamond", "White Gold", "Classic"] },
  { name: "Obsidian Ring", price: "$4,900", imageSrc: `${GRID}/grid-5.png`, tags: ["Diamond", "White Gold", "Classic"] },
  { name: "Pure Trace Ring", price: "$2,780", imageSrc: `${GRID}/grid-1.png`, tags: ["Diamond", "White Gold"] },
  { name: "Silent Glow Ring", price: "$3,650", imageSrc: `${GRID}/grid-7.png`, tags: ["Diamond", "White Gold"] },
  { name: "Halo Ring", price: "$2,290", imageSrc: `${GRID}/grid-10.png`, tags: ["Diamond", "White Gold"] },
  { name: "Eclipse Ring", price: "$5,400", imageSrc: `${GRID}/grid-11.png`, tags: ["Diamond"] },
  { name: "Golden Pulse Ring", price: "$3,050", imageSrc: `${GRID}/grid-4.png`, tags: ["Diamond"] },
  { name: "Muse Ring", price: "$2,860", imageSrc: `${GRID}/grid-6.png`, tags: ["Diamond", "White Gold", "Classic"] },
  { name: "Aura Ring", price: "$3,920", imageSrc: `${GRID}/grid-12.png`, tags: ["Diamond", "White Gold"] },
  { name: "Celeste Ring", price: "$2,150", imageSrc: `${GRID}/grid-9.png`, tags: ["Diamond", "White Gold"] },
  { name: "Éclat Ring", price: "$4,300", imageSrc: `${GRID}/grid-2.png`, tags: ["Diamond", "Classic"] },
  { name: "Luna Chain", price: "$3,400", imageSrc: `${GRID}/grid-13.png`, tags: ["Diamond", "White Gold"] },
  { name: "Quiet Glow", price: "$2,650", imageSrc: `${GRID}/grid-14.png`, tags: ["Diamond"] },
  { name: "Soft Gravity", price: "$3,780", imageSrc: `${GRID}/grid-16.png`, tags: ["Diamond", "White Gold"] },
  { name: "Noir Element", price: "$4,150", imageSrc: `${GRID}/grid-15.png`, tags: ["Diamond"] },

  { name: "Étoile Solitaire Ring", price: "$2,150", imageSrc: `${NA}/product-2.png`, tags: ["Yellow Gold", "Diamond"] },
  { name: "Aurora Diamond Ring", price: "$2,780", imageSrc: `${NA}/product-1.png`, tags: ["Diamond", "White Gold", "Classic"] },
  { name: "Blossom Ring", price: "$4,900", imageSrc: `${NA}/product-10.png`, tags: ["Yellow Gold"] },
  { name: "Luna Pavé Ring", price: "$3,780", imageSrc: `${NA}/product-3.png`, tags: ["Diamond", "White Gold"] },
  { name: "Aurora Rose Gold Ring", price: "$2,450", imageSrc: `${NA}/product-9.png`, tags: ["Yellow Gold", "Classic"] },
  { name: "Celeste Diamond Ring", price: "$2,860", imageSrc: `${NA}/product-4.png`, tags: ["Diamond", "White Gold", "Classic"] },
  { name: "Harmony Ring", price: "$3,780", imageSrc: `${NA}/product-11.png`, tags: ["Yellow Gold"] },
  { name: "Infinity Halo Ring", price: "$3,650", imageSrc: `${NA}/product-5.png`, tags: ["Diamond", "White Gold"] },
  { name: "Rosé Diamond Band", price: "$2,780", imageSrc: `${NA}/product-12.png`, tags: ["Yellow Gold", "Diamond"] },
  { name: "Signature Halo Ring", price: "$2,650", imageSrc: `${NA}/product-6.png`, tags: ["Diamond", "White Gold"] },
  { name: "Solenne Gold Band", price: "$2,390", imageSrc: `${GRID}/gold-1.png`, tags: ["Yellow Gold", "Classic"] },
  { name: "Essence Diamond Band", price: "$2,150", imageSrc: `${NA}/product-7.png`, tags: ["Diamond", "White Gold"] },
  { name: "Ivy Gold Ring", price: "$4,450", imageSrc: `${GRID}/gold-2.png`, tags: ["Yellow Gold"] },
  { name: "Nova White Gold Ring", price: "$3,180", imageSrc: `${NA}/product-8.png`, tags: ["Diamond", "White Gold"] },
  { name: "Amber Diamond Band", price: "$2,980", imageSrc: `${GRID}/gold-3.png`, tags: ["Yellow Gold", "Diamond"] },
  { name: "Luna Chain Band", price: "$3,400", imageSrc: `${REL}/luna-chain.png`, tags: ["White Gold", "Classic"] },
  { name: "Quiet Glow Band", price: "$2,650", imageSrc: `${REL}/quiet-glow.png`, tags: ["White Gold", "Classic"] },
  { name: "Soft Gravity Band", price: "$3,780", imageSrc: `${REL}/soft-gravity.png`, tags: ["White Gold", "Classic"] },
  { name: "Noir Element Band", price: "$4,150", imageSrc: `${REL}/noir-element.png`, tags: ["White Gold", "Classic"] },
];

const tagged = (tag: string) => catalog.filter((p) => p.tags.includes(tag));
const DESIGN_GRID = 16; // the first 16 catalogue entries are the design's grid

// Card order per chip. Each chip opens with different cards, so a switch is visible straight away.
const LISTS: Record<string, TaggedProduct[]> = {
  // mixes metals instead of starting with sixteen white-gold bands
  "View all": [16, 0, 1, 18, 2, 3, 20, 4, 17, 5, 22, 6, 19, 7, 24, 8, 21, 9, 26, 10, 23, 11, 28, 12, 25, 13, 30, 14, 27, 15, 29, 31, 32, 33, 34].map(
    (i) => catalog[i],
  ),
  Diamond: tagged("Diamond"),
  // newer white-gold pieces first, then the white-gold bands of the design grid
  "White Gold": [
    ...tagged("White Gold").filter((p) => catalog.indexOf(p) >= DESIGN_GRID),
    ...tagged("White Gold").filter((p) => catalog.indexOf(p) < DESIGN_GRID),
  ],
  "Yellow Gold": tagged("Yellow Gold"),
  Classic: tagged("Classic").reverse(),
};

const CHIPS = ["View all", "Diamond", "White Gold", "Yellow Gold", "Classic"];
const COUNTS: Record<string, number> = { "View all": 126, Diamond: 84, "White Gold": 58, "Yellow Gold": 23, Classic: 31 };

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

      <FilterBar chips={CHIPS} defaultActive="Diamond" productCount={COUNTS.Diamond} counts={COUNTS} />

      <CategoryProducts lists={LISTS} defaultChip="Diamond" />

      <Footer />
    </main>
  );
}
