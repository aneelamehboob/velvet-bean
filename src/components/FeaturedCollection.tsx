import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProducts } from "@/src/data/products";
import ProductCard from "@/src/components/ProductCard";

export default function FeaturedCollection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Featured Collection
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">
            The signature roasts
          </h2>
          <p className="mt-3 text-base leading-relaxed text-espresso/65">
            Four blends we keep coming back to — balanced, expressive, and
            roasted to flatter every brew method.
          </p>
        </div>
        <Link
          href="/shop"
          className="group inline-flex w-fit items-center gap-2 rounded-full border border-espresso/20 px-5 py-3 text-sm font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
        >
          Shop all coffee
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
