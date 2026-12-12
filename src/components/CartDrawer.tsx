"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import { formatPrice } from "@/src/lib/utils";

interface Confirmation {
  id: string;
  total: number;
  count: number;
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    totalItems,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!confirmation) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConfirmation(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [confirmation]);

  const handleCheckout = () => {
    if (items.length === 0) return;
    setConfirmation({
      id: `VB-${Date.now().toString().slice(-6)}`,
      total: subtotal,
      count: totalItems,
    });
    clearCart();
  };

  const finishOrder = () => {
    setConfirmation(null);
    closeCart();
  };

  return (
    <>
      <div
        className={
          isOpen
            ? "pointer-events-auto fixed inset-0 z-50"
            : "pointer-events-none fixed inset-0 z-50"
        }
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          tabIndex={isOpen ? 0 : -1}
          onClick={closeCart}
          aria-label="Close cart"
          className={`absolute inset-0 bg-espresso/45 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          aria-hidden={!isOpen}
          inert={!isOpen}
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-sand px-6 py-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                Your Basket
              </p>
              <h2 className="mt-1 font-serif text-2xl text-charcoal">
                Slow morning goods
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeCart}
              className="grid h-10 w-10 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-espresso/5 text-espresso/60">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-xl text-charcoal">
                  Your basket is empty
                </p>
                <p className="mt-1 text-sm text-espresso/60">
                  Fill it with something smooth, slow, and freshly roasted.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
              >
                Shop roasts
              </Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex gap-4 rounded-2xl border border-sand/80 bg-white/60 p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-charcoal">
                            {product.name}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-espresso/55">
                            {product.roast
                              ? `${product.roast} roast · ${product.size}`
                              : product.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-espresso/50 transition-colors hover:bg-espresso/5 hover:text-red-700"
                          aria-label={`Remove ${product.name} from cart`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        <div className="flex items-center rounded-full border border-sand bg-cream">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            className="grid h-8 w-8 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span
                            className="min-w-6 text-center text-sm font-semibold"
                            aria-live="polite"
                          >
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            className="grid h-8 w-8 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-semibold text-charcoal">
                          {formatPrice(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-sand bg-cream-deep/60 px-6 py-5">
                <div className="flex items-center justify-between text-sm text-espresso/70">
                  <span>Subtotal</span>
                  <span className="font-serif text-2xl font-semibold text-charcoal">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-espresso/50">
                  Taxes and shipping calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream"
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      {confirmation && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-5">
          <div
            className="absolute inset-0 bg-espresso/60 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-confirmation-title"
            className="animate-scale-in relative w-full max-w-md rounded-3xl border border-sand bg-cream p-8 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={finishOrder}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-espresso/60 transition-colors hover:bg-espresso/5 hover:text-espresso"
              aria-label="Close order confirmation"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold-dark">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2
              id="order-confirmation-title"
              className="mt-5 font-serif text-3xl text-charcoal"
            >
              Order confirmed
            </h2>
            <p className="mt-2 text-sm text-espresso/65">
              Thank you for brewing slow with us. A confirmation is on its way
              to your inbox.
            </p>
            <dl className="mt-6 space-y-2 rounded-2xl bg-espresso px-5 py-4 text-left text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-cream/60">Order number</dt>
                <dd className="font-mono font-semibold text-cream">
                  {confirmation.id}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-cream/60">Items</dt>
                <dd className="font-semibold text-cream">
                  {confirmation.count}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-cream/10 pt-2">
                <dt className="text-cream/60">Total</dt>
                <dd className="font-serif text-lg font-semibold text-gold">
                  {formatPrice(confirmation.total)}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={finishOrder}
              className="mt-6 w-full rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
            >
              Continue browsing
            </button>
          </div>
        </div>
      )}
    </>
  );
}
