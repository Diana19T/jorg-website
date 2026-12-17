import { ROUTES } from "@/components/routes";
import styles from "./productInfo.module.css";

// Texts shown when "Product details", "Shipping & Returns" and "Payment" are opened.

export const productDetails = (
  <>
    <p>
      Discover the “Jardin de los Placeres” Maxi Ring, expertly crafted from 18kt white gold (750 assay). Part of the
      ORIGEN collection, this elegant ring features dazzling diamonds, vibrant tanzanites, stunning amethysts, and
      radiant rubellites. With an average weight of 19.38g, this sophisticated accessory is perfect for adding a touch of
      luxury to any special occasion.
    </p>
    <ul>
      <li>
        Material: <a href={ROUTES.category}>18KT white gold</a>
      </li>
      <li>
        Inserts:
        <ul className={styles.inserts}>
          <li>
            54 x <a href={ROUTES.category}>Diamonds</a> (0.92 ct)
          </li>
          <li>
            2 x <a href={ROUTES.category}>Tanzanites</a> (0.17 ct)
          </li>
          <li>
            4 x <a href={ROUTES.category}>Amethysts</a> (0.33 ct)
          </li>
          <li>
            4 x <a href={ROUTES.category}>Rubellites</a>
          </li>
        </ul>
      </li>
    </ul>
  </>
);

function MoreLink({ children }: { children: string }) {
  return (
    <a href="#" className={styles.more}>
      {children}
    </a>
  );
}

export const shippingAndReturns = (
  <>
    <h4>Delivery</h4>
    <ul>
      <li>We make free home delivery for all our domestic and international orders.</li>
      <li>All in-stock orders ship in 2-4 business days (depends on the country of delivery and customs clearance).</li>
      <li>If your order is not in stock, we will contact you with a delivery window.</li>
      <li>
        Please note that personalisation services (engraving, embossing, or size adjustments) will require an additional
        lead time of 1-2 days.
      </li>
      <li>
        All custom orders are final sale and will not be refunded. Custom orders are limited to exchange for size only
        within 14 days of receipt. Sale JORG fine jewelry pieces are final sale and not eligible for return or exchange.
      </li>
    </ul>
    <MoreLink>More shipping info</MoreLink>

    <h4>Exchange &amp; return</h4>
    <ul>
      <li>
        Only pieces purchased through the website jorg.com may be returned or exchanged, and only through the jorg.com
        website.
      </li>
      <li>All jewelry pieces that have been engraved, embossed or modified can&apos;t be returned or exchanged.</li>
      <li>Unworn JORG fine jewelry pieces are eligible for exchange or return up to 14 days from the delivery date.</li>
      <li>
        If you wish to return or exchange your jewelry piece, you will need to contact us by email{" "}
        <a href="mailto:sales@jorg.com">sales@jorg.com</a> within 14 days.
      </li>
      <li>
        You have 14 days to exchange your jewelry piece and return it in a new and unused state, in perfect condition,
        with all protective materials in place and tags attached to them.
      </li>
      <li>
        Once received, your piece will enter our quality control inspection process. If the piece is determined to be
        acceptable for return, it may take 5-6 business days for your refund or exchange to be fully processed (the
        final refund will take additional time depending on your bank policy).
      </li>
      <li>Refunds will be issued to the original payment method used to place the order.</li>
      <li>
        Refunds will only be issued after the order has been received back to the office and determined as being in new
        condition.
      </li>
      <li>
        Delivery address for return and exchange is San Rafael street 1, 2 floor, 3D, 28108, Alcobendas, Madrid, Spain.
      </li>
      <li>We can only accept returns/exchange from the country to which an order was originally shipped.</li>
    </ul>
    <MoreLink>More shipping info</MoreLink>
  </>
);

export const payment = (
  <>
    <p>JORG accepts the following payment options on the website:</p>
    <ul>
      <li>
        American Express, Mastercard, Visa and other bank credit/debit cards. Please note that the person who sends the
        order must be the owner of the card whose name is on the credit card.
      </li>
      <li>Apple Pay, Google Pay, PayPal, bank transfers.</li>
    </ul>
    <p>
      Payment methods may depend on the purchase price, please don&apos;t hesitate to contact us by email{" "}
      <a href="mailto:sales@jorg.com">sales@jorg.com</a>, if there is a form of payment you would like to use, but
      can&apos;t find it in the list available on the website.
    </p>
    <MoreLink>More about payment</MoreLink>
  </>
);
