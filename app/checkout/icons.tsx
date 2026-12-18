/* Small inline marks used on the checkout page. */

export function VisaLogo() {
  return (
    <svg width="48" height="16" viewBox="0 0 48 16" aria-label="Visa" role="img">
      <text
        x="0"
        y="14.5"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="19"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="-0.5"
        fill="#1a1f71"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo() {
  return (
    <svg width="32" height="20" viewBox="0 0 32 20" aria-label="Mastercard" role="img">
      <circle cx="10" cy="10" r="9.5" fill="#eb001b" />
      <circle cx="22" cy="10" r="9.5" fill="#f79e1b" />
      <path d="M16 2.6a9.5 9.5 0 0 1 0 14.8 9.5 9.5 0 0 1 0-14.8Z" fill="#ff5f00" />
    </svg>
  );
}

export function PayPalLogo() {
  return (
    <svg width="86" height="22" viewBox="0 0 86 22" aria-label="PayPal" role="img">
      <path d="M5.2 1h7.1c3.6 0 5.3 1.9 4.7 5-.7 3.6-3.1 5.3-6.6 5.3H8.6L7.4 18H2.5L5.2 1Z" fill="#003087" />
      <path d="M8.2 4.4h6.4c3.3 0 4.8 1.7 4.2 4.6-.6 3.3-2.9 4.9-6.1 4.9h-1.6l-1.2 7H5.3l2.9-16.5Z" fill="#009cde" opacity="0.9" />
      <text x="24" y="17" fontFamily="Arial, Helvetica, sans-serif" fontSize="18" fontWeight="700" fontStyle="italic">
        <tspan fill="#003087">Pay</tspan>
        <tspan fill="#009cde">Pal</tspan>
      </text>
    </svg>
  );
}

export function ApplePayLogo() {
  return (
    <svg width="54" height="22" viewBox="0 0 54 22" aria-label="Apple Pay" role="img">
      <path
        d="M12.4 11.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.2-.8-2.2-3.3ZM10.4 5.4c.6-.7.9-1.6.8-2.6-.8 0-1.8.6-2.4 1.3-.5.6-1 1.6-.8 2.5.9.1 1.8-.5 2.4-1.2Z"
        fill="#000"
      />
      <text x="17" y="17.5" fontFamily="Arial, Helvetica, sans-serif" fontSize="19" fontWeight="500" fill="#000">
        Pay
      </text>
    </svg>
  );
}

/** Certificate with a rosette, for the "Certificate of Authenticity" box. */
export function CertificateIcon() {
  return (
    <svg width="82" height="90" viewBox="0 0 82 90" fill="none" stroke="#1d1d1d" strokeWidth="1.6" aria-hidden="true">
      <path d="M48 62H1V1h80v54" />
      <path d="M14 15h54M14 25h54M14 35h28M14 44h20" strokeWidth="1.3" />
      <path d="M14 15h54M14 25h54" stroke="#9a9a9a" strokeWidth="1.3" />
      <circle cx="63" cy="59" r="12" fill="#ebeaea" />
      <circle cx="63" cy="59" r="7" />
      <path d="m55 69-6 18 7-4 4 7 3-10M71 69l6 18-7-4-4 7-3-10" fill="#ebeaea" strokeLinejoin="round" />
    </svg>
  );
}
