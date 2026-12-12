"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import type { Product, RoastLevel } from "@/src/data/products";
import { cn, formatPrice } from "@/src/lib/utils";

const roastStyles: Record<RoastLevel, string> = {
  Light: "bg-[#EFE3CE] text-[#7A5B33]",
  Medium: "bg-gold text-espresso",
  Dark: "bg-espresso text-cream",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white/70 transition-all duration-300 hover:-translate-y-1.5 hover:border-sand-dark hover:shadow-[0_28px_60px_-32px_rgba(35,23,18,0.55)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product.badge && (
            <span className="rounded-full bg-cream/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-espresso shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {product.roast && (
          <span
            className={cn(
              "absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] shadow-sm",
              roastStyles[product.roast],
            )}
          >
            {product.roast}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-espresso/45">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-charcoal">
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-espresso/60">
          {product.notes.join(" · ")}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="leading-tight">
            <p className="font-serif text-xl font-semibold text-charcoal">
              {formatPrice(product.price)}
            </p>
            <p className="text-[11px] text-espresso/45">{product.size}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
