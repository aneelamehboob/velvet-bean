"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Coffee, Mail } from "lucide-react";

const quickLinks = [
  { href: "/shop", label: "Shop Roasts" },
  { href: "/#brew-guide", label: "Brew Guide" },
  { href: "/about", label: "Our Story" },
  { href: "/about#reserve", label: "Reserve a Table" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="mt-24 bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-espresso">
              <Coffee className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-2xl font-semibold">
              Velvet Bean
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
            Ethically sourced, small-batch coffee for people who believe a good
            morning should never be rushed. Roasted slowly, shipped fresh, and
            made to be savored.
          </p>
          <p className="mt-6 font-serif text-lg italic text-gold">
            &ldquo;Smooth roasts, crafted for slow mornings.&rdquo;
          </p>
        </div>

        <nav aria-label="Footer" className="text-sm">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/45">
            Explore
          </h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-cream/75 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/45">
            The Slow Letter
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-cream/65">
            One thoughtful email a month: new roasts, brewing notes, and café
            happenings.
          </p>
          <form onSubmit={subscribe} className="mt-5" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 p-1.5 transition-colors focus-within:border-gold">
              <Mail
                className="ml-3 h-4 w-4 shrink-0 text-cream/40"
                aria-hidden="true"
              />
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@slowmorning.com"
                autoComplete="email"
                aria-invalid={status === "error"}
                aria-describedby="newsletter-status"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-cream placeholder:text-cream/35 focus:outline-none"
              />
              <button
                type="submit"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-espresso transition-colors hover:bg-cream"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p
              id="newsletter-status"
              aria-live="polite"
              className="mt-2 min-h-5 text-xs"
            >
              {status === "success" && (
                <span className="text-gold">
                  You&rsquo;re on the list. Brew something lovely.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-300">
                  Please enter a valid email address.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream/45 sm:flex-row sm:px-8">
          <p>© 2026 Velvet Bean. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="transition-colors hover:text-gold">
              Café &amp; Contact
            </Link>
            <span aria-hidden="true">·</span>
            <p>Roasted in small batches, always.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
