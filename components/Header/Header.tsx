"use client";

import { useEffect, useState } from "react";
import { SearchIcon, BagIcon, UserIcon } from "@/components/icons/Icon";
import { MegaMenu, type MegaMenuKey } from "./MegaMenu";
import { CartDrawer } from "@/components/CartDrawer/CartDrawer";
import { cartCount, useCart } from "@/components/cart/cartStore";
import { ROUTES } from "@/components/routes";
import styles from "./Header.module.css";

type NavItem = {

  label: string;

  href?: string;

  menuKey?: MegaMenuKey;

};

// Order + labels transcribed verbatim from Header Link nodes I25:1538;732:2523...2541
const navItems: NavItem[] = [
  { label: "NEW", href: ROUTES.newArrivals },
  { label: "Gift", href: ROUTES.newArrivals, menuKey: "gift" },
  { label: "Collections", href: ROUTES.collection, menuKey: "collections" },
  { label: "Categories", href: ROUTES.category, menuKey: "categories" },
  { label: "Classic Line", href: ROUTES.collection },
  { label: "High Jewelry", href: ROUTES.product, menuKey: "highJewelry" },
  { label: "About Us" },
];

export function Header({ bottomRule = false }: { bottomRule?: boolean } = {}) {
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const bagCount = cartCount(useCart());

  // "Add to Bag" on the product page opens the bag drawer via this event.
  useEffect(() => {
    const open = () => setCartOpen(true);
    window.addEventListener("jorg:open-cart", open);
    return () => window.removeEventListener("jorg:open-cart", open);
  }, []);

  return (
    <header className={styles.header} onMouseLeave={() => setActiveMenu(null)}>
      <div className={styles.bar} data-rule={bottomRule}>
        <a href={ROUTES.home} className={styles.logo} aria-label="JORG home">
          JORG
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li
                key={item.label}
                className={styles.navItem}
                onMouseEnter={() => setActiveMenu(item.menuKey ?? null)}
              >
                {/* Real destination becomes a Next.js <Link> once routing is wired up. */}
                <a href={item.href ?? "#"} aria-haspopup={item.menuKey ? "true" : undefined} aria-expanded={item.menuKey ? activeMenu === item.menuKey : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button type="button" aria-label="Search">
            <SearchIcon alt="" />
          </button>
          <button
            type="button"
            className={styles.bagButton}
            aria-label={bagCount ? `Bag, ${bagCount} items` : "Bag"}
            onClick={() => setCartOpen(true)}
          >
            <BagIcon alt="" />
            {bagCount > 0 && <span className={styles.bagCount}>{bagCount > 99 ? "99+" : bagCount}</span>}
          </button>
          <button type="button" aria-label="Account">
            <UserIcon alt="" />
          </button>
        </div>
      </div>

      <MegaMenu activeKey={activeMenu} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
