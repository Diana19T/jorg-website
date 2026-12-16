import { ROUTES } from "@/components/routes";

// Verbatim text content from Figma Navigation component (25:1526).
// Node ids kept in comments for traceability back to the source.

export const categoriesColumns = [
  { title: "Shop by Type", items: [{ label: "Rings", href: ROUTES.category }, { label: "Earrings", href: ROUTES.category }, { label: "Necklaces", href: ROUTES.category }, { label: "Bracelets", href: ROUTES.category }, { label: "Pendants", href: ROUTES.category }] },
  { title: "Shop by Material", items: [{ label: "Yellow Gold", href: ROUTES.category }, { label: "White Gold", href: ROUTES.category }, { label: "Rose Gold", href: ROUTES.category }, { label: "Black Gold", href: ROUTES.category }, { label: "Diamonds", href: ROUTES.category }] },
  { title: "Shop by Design", items: [{ label: "Minimal", href: ROUTES.category }, { label: "Classic", href: ROUTES.category }, { label: "Statement", href: ROUTES.category }, { label: "Signet Rings", href: ROUTES.category }, { label: "Bridal", href: ROUTES.category }] },
  { title: "Shop by Occasion", items: [{ label: "Everyday Wear", href: ROUTES.category }, { label: "Wedding", href: ROUTES.category }, { label: "Evening", href: ROUTES.category }, { label: "Gifts", href: ROUTES.newArrivals }, { label: "New Arrivals", href: ROUTES.newArrivals }] },
];

export const collectionsLeftColumn = {
  title: "By Collection", // 25:1189
  items: [{ label: "Obsidian Drop", href: ROUTES.collection }, { label: "Pure Trace", href: ROUTES.collection }, { label: "Quiet Glow", href: ROUTES.collection }, { label: "Golden Pulse", href: ROUTES.collection }, { label: "Noir Element", href: ROUTES.collection }],
};

export const collectionsRightColumn = {
  title: "Shop by Design", // 25:1211
  items: [{ label: "Diamond Pieces", href: ROUTES.category }, { label: "Gold Essentials", href: ROUTES.category }, { label: "Sculptural Forms", href: ROUTES.category }, { label: "Timeless Classics", href: ROUTES.category }, { label: "Limited Edition", href: ROUTES.category }],
};

export const giftTiles = [
  { caption: "Everyday Elegance", href: ROUTES.newArrivals }, // 25:1181
  { caption: "Celebrate Love", href: ROUTES.category }, // 25:1182
  { caption: "Signature Gifts", href: ROUTES.collection }, // 25:1183
];

export const highJewelryColumn = {
  title: "High Jewelry", // 25:1111
  items: [{ label: "Exceptional Pieces", href: ROUTES.product }, { label: "High Jewelry Sets", href: ROUTES.product }, { label: "Diamond Creations", href: ROUTES.product }, { label: "One of a Kind", href: ROUTES.product }, { label: "Private Viewing", href: ROUTES.product }],
};
