export type Category = "Whole Beans" | "Ground Coffee" | "Brew Gear";
export type RoastLevel = "Light" | "Medium" | "Dark";

export interface Product {
  id: string;
  name: string;
  category: Category;
  roast: RoastLevel | null;
  price: number;
  size: string;
  notes: string[];
  description: string;
  image: string;
  badge?: string;
  featured?: boolean;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const products: Product[] = [
  {
    id: "velvet-morning-blend",
    name: "Velvet Morning Blend",
    category: "Whole Beans",
    roast: "Medium",
    price: 22,
    size: "12 oz / 340 g",
    notes: ["Milk Chocolate", "Hazelnut", "Honey"],
    description:
      "Our signature all-day blend. Round, silky, and gently sweet — the kind of cup that makes a slow morning feel intentional.",
    image: unsplash("photo-1447933601403-0c6688de566e"),
    badge: "Best Seller",
    featured: true,
  },
  {
    id: "dark-cocoa-espresso",
    name: "Dark Cocoa Espresso",
    category: "Whole Beans",
    roast: "Dark",
    price: 24,
    size: "12 oz / 340 g",
    notes: ["Dark Chocolate", "Molasses", "Smoked Cedar"],
    description:
      "Dense and syrupy with a long cocoa finish. Pulled short or enjoyed as a bold filter, it holds its structure under milk.",
    image: unsplash("photo-1510707577719-ae7c14805e3a"),
    featured: true,
  },
  {
    id: "caramel-haze-reserve",
    name: "Caramel Haze Reserve",
    category: "Whole Beans",
    roast: "Medium",
    price: 28,
    size: "10 oz / 283 g",
    notes: ["Salted Caramel", "Almond", "Vanilla"],
    description:
      "A limited micro-lot with a dessert-like body and a clean, buttery finish. Roasted a touch lighter to protect its sweetness.",
    image: unsplash("photo-1611854779393-1b2da9d400fe"),
    badge: "Reserve",
    featured: true,
  },
  {
    id: "ethiopian-mist",
    name: "Ethiopian Mist",
    category: "Whole Beans",
    roast: "Light",
    price: 26,
    size: "10 oz / 283 g",
    notes: ["Bergamot", "Jasmine", "White Peach"],
    description:
      "Washed Ethiopian highlands, roasted light and floral. Bright, tea-like, and delicate — best as a pour over.",
    image: unsplash("photo-1509042239860-f550ce710b93"),
    featured: true,
  },
  {
    id: "house-ground-comfort",
    name: "House Ground Comfort",
    category: "Ground Coffee",
    roast: "Medium",
    price: 19,
    size: "12 oz / 340 g",
    notes: ["Toasted Almond", "Brown Sugar", "Cocoa"],
    description:
      "Pre-ground for drip and French press. A forgiving, cozy cup for the mornings you need something reliable.",
    image: unsplash("photo-1504630083234-14187a9df0f5"),
  },
  {
    id: "midnight-ground",
    name: "Midnight Ground",
    category: "Ground Coffee",
    roast: "Dark",
    price: 21,
    size: "12 oz / 340 g",
    notes: ["Bittersweet Cocoa", "Clove", "Roasted Pecan"],
    description:
      "Ground fine for espresso and moka. Deep, warming, and just bitter enough to wake up the whole kitchen.",
    image: unsplash("photo-1442512595331-e89e73853f31"),
  },
  {
    id: "ceramic-pour-over-dripper",
    name: "Ceramic Pour-Over Dripper",
    category: "Brew Gear",
    roast: null,
    price: 34,
    size: "1–2 cup",
    notes: ["Hand-glazed", "Heat-retaining", "Size 02"],
    description:
      "A stoneware dripper with a slow-spiral rib pattern for even extraction. Finished in a warm matte clay glaze.",
    image: unsplash("photo-1495474472287-4d71bcdd2085"),
  },
  {
    id: "walnut-hand-grinder",
    name: "Walnut Hand Grinder",
    category: "Brew Gear",
    roast: null,
    price: 89,
    size: "Stainless burr",
    notes: ["40 clicks", "Walnut body", "Travel friendly"],
    description:
      "Conical steel burrs inside a solid walnut body. Consistent grinds from espresso to French press, wherever you brew.",
    image: unsplash("photo-1511920170033-f8396924c348"),
    badge: "New",
  },
];

export const featuredProducts = products.filter((product) => product.featured);
