"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  products,
  type Category,
  type RoastLevel,
} from "@/src/data/products";
import ProductCard from "@/src/components/ProductCard";
import { cn } from "@/src/lib/utils";

type CategoryFilter = "All" | Category;
type RoastFilter = "All" | RoastLevel;
type SortOption = "featured" | "price-asc" | "price-desc";

const categoryOptions: CategoryFilter[] = [
  "All",
  "Whole Beans",
  "Ground Coffee",
  "Brew Gear",
];
const roastOptions: RoastFilter[] = ["All", "Light", "Medium", "Dark"];

export default function ShopCatalog() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [roast, setRoast] = useState<RoastFilter>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const result = products.filter((product) => {
      if (category !== "All" && product.category !== category) return false;
      if (roast !== "All" && product.roast !== roast) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        product.name,
        product.category,
        product.description,
        ...product.notes,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    if (sort === "price-asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [category, roast, query, sort]);

  const hasFilters =
    category !== "All" || roast !== "All" || query.trim() !== "";

  const reset = () => {
    setCategory("All");
    setRoast("All");
    setQuery("");
    setSort("featured");
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
          The Shop
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
          Find your slow morning
        </h1>
        <p className="mt-3 text-base leading-relaxed text-espresso/65">
          Freshly roasted beans and considered brewing gear. Filter by what you
          love, or search for a tasting note.
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-sand bg-white/60 p-5 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/40"
              aria-hidden="true"
            />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search roasts, notes, gear…"
              className="w-full rounded-full border border-sand bg-cream py-3 pl-11 pr-4 text-sm text-charcoal placeholder:text-espresso/40 transition-colors focus:border-gold focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="shop-sort"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-espresso/50"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Sort
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="rounded-full border border-sand bg-cream px-4 py-2.5 text-sm font-medium text-charcoal transition-colors focus:border-gold focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-5 grid gap-4 border-t border-sand pt-5 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso/45">
              Category
            </legend>
            <div className="flex flex-wrap gap-2">
              {categoryOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={category === option}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                    category === option
                      ? "border-espresso bg-espresso text-cream"
                      : "border-sand bg-cream text-espresso/70 hover:border-espresso/40 hover:text-espresso",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso/45">
              Roast Level
            </legend>
            <div className="flex flex-wrap gap-2">
              {roastOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRoast(option)}
                  aria-pressed={roast === option}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                    roast === option
                      ? "border-gold bg-gold text-espresso"
                      : "border-sand bg-cream text-espresso/70 hover:border-gold/60 hover:text-espresso",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-espresso/55">
          Showing{" "}
          <span className="font-semibold text-charcoal">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "product" : "products"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-espresso/60 transition-colors hover:text-gold-dark"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-sand-dark bg-white/40 px-6 py-20 text-center">
          <p className="font-serif text-2xl text-charcoal">
            No beans match that search
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-espresso/60">
            Try a different tasting note or loosen the filters — something
            smooth is waiting.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
