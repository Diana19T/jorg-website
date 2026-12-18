import type { Metadata } from "next";
import { Palanquin_Dark, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/CookieBanner/CookieBanner";

// Figma logo layer (25:1533) uses font family "Palanquin Dark", style Regular, 24px, tracking 2.16px.
const palanquinDark = Palanquin_Dark({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-palanquin-dark",
  display: "swap",
});

// Figma footer headings (54:2687, 54:2906, 60:3256 etc.) use "Inter" at Regular/SemiBold/Bold weights.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// PDP "Find your size / Size guide" line (Product_Detail_Page design) is set in Poppins Regular.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"], // 300 / 500: filter panel and sort menu
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JORG",
  description: "JORG — handmade luxury jewelry.",
};

const DESIGN_WIDTH = 1710;

// Runs before the page paints: scales the desktop design to the window width (see globals.css).
const zoomScript = `(function(){var d=document.documentElement;function f(){var w=d.clientWidth||window.innerWidth;d.style.setProperty("--site-zoom",String(w>=1024?w/${DESIGN_WIDTH}:1))}f();window.addEventListener("resize",f);if(window.ResizeObserver)new ResizeObserver(f).observe(d)})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: zoomScript }} />
      </head>
      <body className={`${palanquinDark.variable} ${inter.variable} ${poppins.variable}`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
