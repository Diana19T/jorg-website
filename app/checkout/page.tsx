import type { Metadata } from "next";
import { Header } from "@/components/Header/Header";
import { CheckoutForm } from "./CheckoutForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Checkout — JORG",
};

export default function CheckoutPage() {
  return (
    <main className={styles.page}>
      <Header bottomRule />
      <div className={styles.headerSpacer} aria-hidden="true" />
      <CheckoutForm />
    </main>
  );
}
