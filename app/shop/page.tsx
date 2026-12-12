import type { Metadata } from "next";
import ShopCatalog from "@/src/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop Coffee & Brew Gear",
  description:
    "Browse Velvet Bean whole beans, ground coffee, and brewing gear. Filter by category, roast level, and price.",
};

export default function ShopPage() {
  return <ShopCatalog />;
}
