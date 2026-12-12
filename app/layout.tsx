import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/src/context/CartContext";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CartDrawer from "@/src/components/CartDrawer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velvetbean.example.com"),
  title: {
    default: "Velvet Bean — Smooth Roasts, Crafted for Slow Mornings",
    template: "%s | Velvet Bean",
  },
  description:
    "Velvet Bean is a specialty coffee house sourcing ethically grown beans and roasting them in small batches for smooth, slow mornings.",
  keywords: [
    "specialty coffee",
    "small batch coffee",
    "ethical coffee",
    "velvet bean",
    "coffee roastery",
  ],
  openGraph: {
    title: "Velvet Bean — Smooth Roasts, Crafted for Slow Mornings",
    description:
      "Specialty coffee roasted in small batches. Explore signature blends, brewing guides, and our café.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-charcoal">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
