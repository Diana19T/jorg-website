"use client";

import { useEffect, useState } from "react";
import styles from "./CookieBanner.module.css";

const CONSENT_KEY = "jorg-cookie-consent"; // "all" | "necessary"

/**
 * Cookie notice at the bottom of every page until the visitor makes a choice.
 * The choice itself is remembered so the notice does not come back on every visit.
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false); // drives the slide-up

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(CONSENT_KEY);
    } catch {
      /* storage unavailable: ask every time */
    }
    if (stored) return;
    setVisible(true);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  const choose = (value: "all" | "necessary") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* keep going: the notice just closes for this page */
    }
    setShown(false);
    window.setTimeout(() => setVisible(false), 400);
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} data-shown={shown} role="region" aria-label="Cookie notice">
      <div className={styles.text}>
        <p className={styles.title}>We use cookies</p>
        <p className={styles.body}>
          We use cookies and similar technologies to keep your shopping bag during your visit and to improve your
          experience on our website. Your bag is cleared when you close the browser. By clicking “Accept all”, you agree
          to the use of all cookies.
        </p>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={() => choose("necessary")}>
          Necessary only
        </button>
        <button type="button" className={styles.primary} onClick={() => choose("all")}>
          Accept all
        </button>
      </div>
    </div>
  );
}
