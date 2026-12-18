"use client";

import { useRef, useState, type FormEvent, type InputHTMLAttributes, type RefObject } from "react";
import { cart, useCart } from "@/components/cart/cartStore";
import { ROUTES } from "@/components/routes";
import { ApplePayLogo, CertificateIcon, MastercardLogo, PayPalLogo, VisaLogo } from "./icons";
import styles from "./page.module.css";

const GIFT_PRICE = 15;
const DELIVERY = {
  standard: { label: "Standard Delivery", note: "Delivery within 5–7 days", price: 0 },
  express: { label: "Express Shipping", note: "Delivery within 1–3 days", price: 50 },
} as const;
type Delivery = keyof typeof DELIVERY;
type Payment = "card" | "paypal" | "applepay";

/** "$1,200.00" (symbol right before the number, as in the checkout design) */
const money = (amount: number, currency: string) =>
  `${currency}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Underlined text field; the placeholder is the label. */
function Field({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <input className={styles.input} placeholder={label} aria-label={label} {...props} />;
}

/** Square checkbox with a tick. */
function Check({ label, className, ...props }: { label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`${styles.check} ${className ?? ""}`}>
      <input type="checkbox" className={styles.checkBox} {...props} />
      <span>{label}</span>
    </label>
  );
}

const CONSENT_HINT = "Please tick this box to complete your purchase.";

/** "I agree to data processing" box; `hint` shows the reminder under it when the pay button was pressed without it. */
function Consent({
  name,
  className,
  checked,
  onChange,
  hint,
  boxRef,
}: {
  name: string;
  className: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint: boolean;
  boxRef: RefObject<HTMLDivElement>;
}) {
  return (
    <div ref={boxRef} className={`${styles.consentBlock} ${className}`} data-missing={hint}>
      <Check
        label="I agree to data processing"
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={hint ? `${name}-hint` : undefined}
        aria-invalid={hint || undefined}
      />
      {hint && (
        <p id={`${name}-hint`} className={styles.consentHint} role="alert">
          {CONSENT_HINT}
        </p>
      )}
    </div>
  );
}

// card number "1234 5678 9012 3456", expiry "MM/YY"
const formatCard = (v: string) =>
  v
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export function CheckoutForm() {
  const items = useCart();
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [payment, setPayment] = useState<Payment>("card");
  const [gift, setGift] = useState(false);
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [placed, setPlaced] = useState(false);
  // "I agree to data processing" under shipping and under payment: both unlock the pay button
  const [agreeShipping, setAgreeShipping] = useState(false);
  const [agreePayment, setAgreePayment] = useState(false);
  const canPay = items.length > 0 && agreeShipping && agreePayment;
  // set when the pay button is pressed before both boxes are ticked: shows the hint under the missing ones
  const [showHints, setShowHints] = useState(false);
  const [validated, setValidated] = useState(false);
  const shippingConsentRef = useRef<HTMLDivElement>(null);
  const paymentConsentRef = useRef<HTMLDivElement>(null);

  const currency = items[0]?.currency ?? "$";
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = DELIVERY[delivery].price;
  const total = subtotal + shipping + (gift ? GIFT_PRICE : 0);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!agreeShipping || !agreePayment) {
      // scroll to the first box still to tick, with the hint under it
      setShowHints(true);
      const target = (!agreeShipping ? shippingConsentRef : paymentConsentRef).current;
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      target?.querySelector("input")?.focus({ preventScroll: true });
      return;
    }
    setValidated(true);
    if (!form.reportValidity()) return;
    setPlaced(true);
    cart.clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className={styles.done}>
        <h1 className={styles.h1}>Thank you for your order</h1>
        <p className={styles.doneText}>
          Your order has been placed. A confirmation with the details will be sent to your email.
        </p>
        <a href={ROUTES.home} className={styles.payButton}>
          Continue shopping
        </a>
      </div>
    );
  }

  return (
    <form className={styles.main} onSubmit={submit} noValidate data-validated={validated}>
      <div className={styles.form}>
        <div className={styles.titleRow}>
          <h1 className={styles.h1}>Information</h1>
          <p className={styles.login}>
            Already have an account? <a href="#">Log in</a>
          </p>
        </div>

        <h2 className={styles.h2}>Personal Information</h2>
        <div className={styles.fields}>
          <Field label="First name" name="firstName" autoComplete="given-name" required />
          <Field label="Last name" name="lastName" autoComplete="family-name" required />
          <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required />
          <Field label="Email" name="email" type="email" autoComplete="email" required />
        </div>

        <h2 className={`${styles.h2} ${styles.h2Shipping}`}>Shipping Information</h2>
        <div className={styles.fields}>
          <Field label="Country / Region" name="country" autoComplete="country-name" required />
          <Field label="City" name="city" autoComplete="address-level2" required />
          <Field label="Address" name="address" autoComplete="street-address" required />
          <Field label="Zip / Postal code" name="zip" autoComplete="postal-code" required />
        </div>
        <Consent
          name="consentShipping"
          className={styles.consent}
          checked={agreeShipping}
          onChange={setAgreeShipping}
          hint={showHints && !agreeShipping}
          boxRef={shippingConsentRef}
        />

        <h2 className={styles.h1Section}>Delivery</h2>
        <div className={styles.options} role="radiogroup" aria-label="Delivery">
          {(Object.keys(DELIVERY) as Delivery[]).map((key) => (
            <label key={key} className={styles.delivery}>
              <input
                type="radio"
                name="delivery"
                className={styles.radio}
                checked={delivery === key}
                onChange={() => setDelivery(key)}
              />
              <span className={styles.deliveryText}>
                <span className={styles.optionTitle}>{DELIVERY[key].label}</span>
                <span className={styles.optionNote}>{DELIVERY[key].note}</span>
              </span>
              <span className={styles.optionPrice}>
                {DELIVERY[key].price ? money(DELIVERY[key].price, currency) : "Free"}
              </span>
            </label>
          ))}
        </div>

        <h2 className={`${styles.h1Section} ${styles.paymentTitle}`}>Payment</h2>
        <div role="radiogroup" aria-label="Payment method">
          <label className={styles.payCard}>
            <input
              type="radio"
              name="payment"
              className={styles.radio}
              checked={payment === "card"}
              onChange={() => setPayment("card")}
            />
            <span className={styles.optionTitle}>Credit card</span>
            <span className={styles.logos}>
              <VisaLogo />
              <MastercardLogo />
            </span>
          </label>

          {/* card fields fold away when another method is chosen */}
          <div className={styles.cardFields} data-open={payment === "card"}>
            <div className={styles.cardFieldsInner}>
              <div className={styles.fields}>
                <Field
                  label="Card number"
                  name="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  value={card}
                  onChange={(e) => setCard(formatCard(e.target.value))}
                  pattern="[0-9 ]{12,23}"
                  required={payment === "card"}
                  disabled={payment !== "card"}
                />
                <Field
                  label="Cardholder name"
                  name="cardName"
                  autoComplete="cc-name"
                  required={payment === "card"}
                  disabled={payment !== "card"}
                />
                <Field
                  label="Expiration date (MM/YY)"
                  name="cardExpiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                  required={payment === "card"}
                  disabled={payment !== "card"}
                />
                <Field
                  label="CVV"
                  name="cardCvv"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  pattern="[0-9]{3,4}"
                  required={payment === "card"}
                  disabled={payment !== "card"}
                />
              </div>
            </div>
          </div>

          <label className={styles.payOption}>
            <input
              type="radio"
              name="payment"
              className={styles.radio}
              checked={payment === "paypal"}
              onChange={() => setPayment("paypal")}
            />
            <span className={styles.optionTitle}>PayPal</span>
            <span className={styles.logos}>
              <PayPalLogo />
            </span>
          </label>
          <label className={styles.payOption}>
            <input
              type="radio"
              name="payment"
              className={styles.radio}
              checked={payment === "applepay"}
              onChange={() => setPayment("applepay")}
            />
            <span className={styles.optionTitle}>Apple Pay</span>
            <span className={styles.logos}>
              <ApplePayLogo />
            </span>
          </label>
        </div>

        <Consent
          name="consentPayment"
          className={styles.consentPay}
          checked={agreePayment}
          onChange={setAgreePayment}
          hint={showHints && !agreePayment}
          boxRef={paymentConsentRef}
        />

        {/* looks inactive until both boxes are ticked, but a press still explains what is missing */}
        <button
          type="submit"
          className={styles.payButton}
          data-locked={!canPay}
          aria-disabled={!canPay}
          disabled={items.length === 0}
        >
          Pay and place order
        </button>
      </div>

      <aside className={styles.summary} aria-label="Order summary">
        <h2 className={styles.h1}>Order Summary</h2>

        {items.length === 0 ? (
          <p className={styles.empty}>
            Your bag is empty. <a href={ROUTES.category}>Continue shopping</a>
          </p>
        ) : (
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <a href={item.href} className={styles.itemImage}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.imageSrc} alt={item.name} width={152} height={153} />
                </a>
                <div className={styles.itemInfo}>
                  <p className={styles.itemName}>{item.name}</p>
                  {item.size && <p className={styles.itemMeta}>Size: {item.size}</p>}
                  {item.quantity > 1 && <p className={styles.itemMeta}>Quantity: {item.quantity}</p>}
                </div>
                <p className={styles.itemPrice}>{money(item.price * item.quantity, item.currency)}</p>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.gift}>
          <label className={styles.giftLabel}>
            <input
              type="checkbox"
              className={`${styles.checkBox} ${styles.giftBox}`}
              checked={gift}
              onChange={(e) => setGift(e.target.checked)}
            />
            <span className={styles.giftTitle}>Luxury Gift Packaging</span>
            <span className={styles.giftPrice}>+{money(GIFT_PRICE, currency)}</span>
          </label>
          <p className={styles.giftNote}>Presented in our signature jewelry box.</p>
        </div>

        <div className={styles.totals}>
          <p className={styles.row}>
            <span>Subtotal</span>
            <span>{money(subtotal, currency)}</span>
          </p>
          {gift && (
            <p className={styles.row}>
              <span>Gift packaging</span>
              <span>{money(GIFT_PRICE, currency)}</span>
            </p>
          )}
          <p className={`${styles.row} ${styles.rowLast}`}>
            <span>Shipping</span>
            <span>{shipping ? money(shipping, currency) : "Free"}</span>
          </p>
          <p className={styles.total}>
            <span>Total</span>
            <span className={styles.totalValue}>{money(total, currency)}</span>
          </p>
        </div>

        <div className={styles.certificate}>
          <CertificateIcon />
          <div>
            <p className={styles.certTitle}>Certificate of Authenticity</p>
            <p className={styles.certText}>
              Every JORG piece comes with a certificate of authenticity, confirming the details and materials of your
              jewelry.
            </p>
            <p className={styles.certNote}>Included with every order</p>
          </div>
        </div>
      </aside>
    </form>
  );
}
