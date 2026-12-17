"use client";

import { useCallback, useEffect, useState } from "react";
import { SearchIcon, BagIcon, UserIcon } from "@/components/icons/Icon";
import { MegaMenu, type MegaMenuKey } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { SearchPanel } from "./SearchPanel";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const bagCount = cartCount(useCart());

  // "Add to Bag" on the product page opens the bag drawer via this event.
  useEffect(() => {
    const open = () => setCartOpen(true);
    window.addEventListener("jorg:open-cart", open);
    return () => window.removeEventListener("jorg:open-cart", open);
  }, []);

  // The mobile menu covers the page: stop the page behind it from scrolling.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className={styles.header} onMouseLeave={() => setActiveMenu(null)}>
      <div className={styles.bar} data-rule={bottomRule} data-menu-open={menuOpen}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close menu" : "Menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            setSearchOpen(false);
            setMenuOpen((o) => !o);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={menuOpen ? "/icons/menu-close.svg" : "/icons/menu.svg"} width={24} height={24} alt="" />
        </button>
        <a href={ROUTES.home} className={styles.logo} aria-label="JORG home">
          JORG
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li
                key={item.label}
                className={styles.navItem}
                onMouseEnter={() => setActiveMenu(searchOpen ? null : (item.menuKey ?? null))}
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
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setActiveMenu(null);
              setSearchOpen((o) => !o);
            }}
          >
            <SearchIcon alt="" />
          </button>
          <button
            type="button"
            className={styles.bagButton}
            aria-label={bagCount ? `Bag, ${bagCount} items` : "Bag"}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              setCartOpen(true);
            }}
          >
            <BagIcon alt="" />
            {bagCount > 0 && <span className={styles.bagCount}>{bagCount > 99 ? "99+" : bagCount}</span>}
          </button>
          <button type="button" aria-label="Account" className={styles.accountButton}>
            <UserIcon alt="" />
          </button>
        </div>
      </div>

      <MegaMenu activeKey={activeMenu} />
      <MobileMenu open={menuOpen} />
      <SearchPanel open={searchOpen} onClose={closeSearch} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
