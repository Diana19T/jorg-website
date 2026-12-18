import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Breadcrumb } from "@/components/primitives/Breadcrumb";
import { Accordion } from "@/components/primitives/Accordion";
import type { Product } from "@/components/primitives/ProductCard";
import { CalendarIcon, MapMarkerIcon } from "@/components/icons/Icon";
import { ROUTES } from "@/components/routes";
import { SizePurchase } from "./SizePurchase";
import { MaterialPicker } from "./MaterialPicker";
import { ProductGallery } from "./ProductGallery";
import { RelatedCarousel } from "./RelatedCarousel";
import { payment, productDetails, shippingAndReturns } from "./productInfo";
import styles from "./page.module.css";

const accordionItems = [
  { label: "Product details", content: productDetails },
  { label: "Shipping & Returns", content: shippingAndReturns },
  { label: "Payment", content: payment },
];

const relatedProducts: Product[] = [
  { name: "Luna Chain", price: "$3,400", imageSrc: "/images/product/related/luna-chain.png" },
  { name: "Quiet Glow", price: "$2,650", imageSrc: "/images/product/related/quiet-glow.png" },
  { name: "Soft Gravity", price: "$3,780", imageSrc: "/images/product/related/soft-gravity.png" },
  { name: "Noir Element", price: "$4,150", imageSrc: "/images/product/related/noir-element.png" },
];

export default function ProductDetailPage() {
  return (
    <main className={styles.page}>
      <Header bottomRule />
      <div className={styles.headerSpacer} aria-hidden="true" />

      <div className={styles.crumbs}>
        <Breadcrumb
          items={[
            { label: "Jewelry", href: ROUTES.newArrivals },
            { label: "Rings", href: ROUTES.category },
            { label: "Ring Jardin de los Placeres Maxi" },
          ]}
        />
      </div>

      <div className={styles.mainRow}>
        <ProductGallery />

        <div className={styles.infoPanel}>
          <div className={styles.titleBlock}>
            <h1 className={styles.title}>Ring Jardin de los Placeres Maxi</h1>
            <div className={styles.priceRow}>
              <p className={styles.price}>€19,430 EUR</p>
            </div>
          </div>

          <div className={styles.detailsBlock}>
            <MaterialPicker />

            <SizePurchase>
              <div className={styles.linksRow}>
                <a href="#" className={styles.linkWithIcon}>
                  <CalendarIcon />
                  Book an appointment
                </a>
                <a href="#" className={styles.linkWithIcon}>
                  <MapMarkerIcon />
                  Find a store
                </a>
              </div>
            </SizePurchase>

            <div className={styles.accordionWrap}>
              <Accordion items={accordionItems} />
            </div>
          </div>
        </div>
      </div>

      <section className={styles.related}>
        <p className={styles.relatedTitle}>Curated For You</p>
        <a href={ROUTES.category} className={styles.relatedSeeAll}>
          see all
        </a>

        <RelatedCarousel products={[...relatedProducts, ...relatedProducts]} />
      </section>

      <Footer />
    </main>
  );
}
