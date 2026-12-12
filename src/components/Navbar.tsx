"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Coffee, Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import { cn } from "@/src/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/#brew-guide", label: "Brew Guide" },
  { href: "/about", label: "Our Story" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/#brew-guide") return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-cream/80 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full"
          aria-label="Velvet Bean home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso text-gold transition-transform duration-300 group-hover:-rotate-6">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight text-charcoal">
              Velvet Bean
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] text-espresso/45">
              Slow Roasted
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all hover:text-gold-dark hover:after:w-full",
                  isActive(link.href)
                    ? "text-charcoal after:w-full"
                    : "text-espresso/70",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/login"
            className={cn(
              "hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors md:inline-flex",
              isActive("/login")
                ? "bg-espresso text-cream"
                : "text-espresso/70 hover:bg-espresso hover:text-cream",
            )}
            aria-label="Sign in to your account"
          >
            <User className="h-4 w-4" aria-hidden="true" />
            <span>Sign In</span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative grid h-11 w-11 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream"
            aria-label={
              totalItems > 0
                ? `Open cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`
                : "Open cart"
            }
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-espresso">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream md:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className={cn(
            "absolute inset-0 bg-espresso/40 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          id="mobile-menu"
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          className={cn(
            "absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-cream shadow-2xl transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-20 items-center justify-between border-b border-sand px-6">
            <span className="font-serif text-xl font-semibold">Velvet Bean</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso hover:text-cream"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col gap-1 px-4 py-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3.5 font-serif text-2xl transition-colors",
                  isActive(link.href)
                    ? "bg-espresso text-cream"
                    : "text-espresso/80 hover:bg-espresso/5",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "mt-2 inline-flex items-center gap-3 rounded-2xl px-4 py-3.5 font-serif text-2xl transition-colors",
                isActive("/login")
                  ? "bg-espresso text-cream"
                  : "text-espresso/80 hover:bg-espresso/5",
              )}
            >
              <User className="h-5 w-5" aria-hidden="true" />
              Sign In
            </Link>
          </nav>

          <div className="border-t border-sand px-6 py-6">
            <p className="font-serif text-lg text-espresso">
              Smooth roasts, slow mornings.
            </p>
            <p className="mt-1 text-sm text-espresso/55">
              Small-batch beans roasted every Tuesday.
            </p>
          </div>
        </aside>
      </div>
    </header>
  );
}

