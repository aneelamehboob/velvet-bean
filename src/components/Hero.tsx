import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Star } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80";
const detailImage =
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 12%, rgba(200,138,85,0.18), transparent 42%), radial-gradient(circle at 8% 88%, rgba(35,23,18,0.06), transparent 40%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso/60">
            <Leaf className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Small-batch · Ethically sourced
          </span>

          <h1 className="mt-6 font-serif text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-charcoal sm:text-6xl lg:text-[4.2rem]">
            Smooth Roasts,
            <br />
            Crafted for{" "}
            <span className="relative inline-block text-gold-dark">
              Slow
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-gold/50"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C48 3 120 2 198 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Mornings.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-espresso/70 sm:text-lg">
            Specialty coffee roasted in tiny batches, dialed for balance, and
            shipped within days of the roast. Warm, velvety, and made to be
            savored — never rushed.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream"
            >
              Shop Roasts
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href="#brew-guide"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 px-7 py-4 text-sm font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              Explore Brew Guide
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-sand pt-7">
            {[
              { value: "12 yr", label: "Roasting craft" },
              { value: "100%", label: "Traceable beans" },
              { value: "4.9", label: "Average rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[11px] font-medium uppercase tracking-wide text-espresso/50">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 hidden h-40 w-40 rounded-full border border-gold/30 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-8 hidden h-28 w-28 rounded-full bg-gold/15 blur-2xl sm:block"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/50 shadow-[0_40px_80px_-40px_rgba(35,23,18,0.6)]">
            <Image
              src={heroImage}
              alt="Pour-over coffee being brewed in a warm, softly lit café"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl border border-sand bg-cream/95 p-3 pr-4 shadow-xl backdrop-blur sm:-left-6">
            <div className="relative h-14 w-14 overflow-hidden rounded-xl">
              <Image
                src={detailImage}
                alt="Freshly roasted coffee beans"
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                This week&rsquo;s roast
              </p>
              <p className="font-serif text-sm font-semibold text-charcoal">
                Caramel Haze Reserve
              </p>
              <div className="mt-0.5 flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-3 w-3 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -right-2 top-6 rounded-2xl bg-espresso px-4 py-3 text-cream shadow-xl sm:-right-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream/50">
              Batch
            </p>
            <p className="font-mono text-lg font-semibold text-gold">No. 042</p>
          </div>
        </div>
      </div>
    </section>
  );
}
