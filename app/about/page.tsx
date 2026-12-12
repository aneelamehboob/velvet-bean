import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Handshake,
  MapPin,
  Package,
  Phone,
  Recycle,
  Sprout,
} from "lucide-react";
import ReservationForm from "@/src/components/ReservationForm";

export const metadata: Metadata = {
  title: "Our Story & Café",
  description:
    "Meet Velvet Bean — a specialty coffee roastery built on ethical sourcing, small-batch roasting, and a warm café in the heart of the city.",
};

const cafeImage =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80";

const sustainability = [
  {
    icon: Handshake,
    title: "Direct relationships",
    copy: "We buy directly from producers and co-ops, paying above fair-trade rates and committing to multi-year contracts.",
  },
  {
    icon: Sprout,
    title: "Regenerative farming",
    copy: "Shade-grown lots, cover crops, and water-conscious processing — better soil makes better coffee.",
  },
  {
    icon: Package,
    title: "Low-impact packaging",
    copy: "Home-compostable bags, paper tape, and recyclable shipping boxes. No plastic filler, ever.",
  },
  {
    icon: Recycle,
    title: "Zero-waste café",
    copy: "Spent grounds go to local gardens, surplus pastries are donated, and reusable cups earn a discount.",
  },
];

const cafeDetails = [
  {
    icon: MapPin,
    label: "Find us",
    value: "48 Willow Lane, Old Town",
    sub: "Tucked behind the flower market",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Tue–Sun · 7am – 4pm",
    sub: "Closed Mondays for roasting",
  },
  {
    icon: Phone,
    label: "Call ahead",
    value: "+1 (555) 074-2242",
    sub: "Groups of 6+ recommended",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Our Story &amp; Café
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.6rem]">
            Slow coffee, honestly made
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso/70 sm:text-lg">
            Velvet Bean is a small roastery and café built around a slower way
            of doing things. We source transparently, roast gently, and serve
            coffee that feels like a deep breath — warm, rounded, and unhurried.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-espresso/65">
            What began as a two-bag sample roaster in a garage is now a
            neighbourhood gathering place. The mission hasn&rsquo;t changed:
            make coffee we&rsquo;re proud to put our name on, and treat the
            people who grow it with respect.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-espresso"
            >
              Shop the roasts
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href="#reserve"
              className="inline-flex items-center justify-center rounded-full border border-espresso/20 px-6 py-3.5 text-sm font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              Reserve a table
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-gold/30"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] border border-white/50 shadow-[0_36px_70px_-40px_rgba(35,23,18,0.55)]">
            <Image
              src={cafeImage}
              alt="The warm, plant-filled interior of the Velvet Bean café"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-cream/95 p-4 backdrop-blur">
              <p className="font-serif text-lg font-semibold text-charcoal">
                The Velvet Bean Café
              </p>
              <p className="mt-0.5 text-xs text-espresso/60">
                Pour-overs, pastries, and a corner seat with your name on it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-sand bg-cream-deep">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              Sustainability
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Good coffee should leave things better
            </h2>
            <p className="mt-3 text-base leading-relaxed text-espresso/65">
              Four commitments shape every decision we make, from the farm gate
              to the cup you carry out the door.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sustainability.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="group rounded-3xl border border-sand bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sand-dark hover:shadow-[0_24px_50px_-34px_rgba(35,23,18,0.5)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-espresso text-gold transition-colors group-hover:bg-gold group-hover:text-espresso">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/65">
                    {pillar.copy}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="reserve"
        className="scroll-mt-24 bg-espresso"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-24">
          <div className="text-cream">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Visit the Café
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Save a seat for a slow morning
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65 sm:text-base">
              Book a table for coffee, pastries, and unhurried conversation.
              Tell us when you&rsquo;re coming and we&rsquo;ll have the kettle
              on.
            </p>

            <ul className="mt-8 space-y-5">
              {cafeDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <li key={detail.label} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/15 bg-cream/5 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/40">
                        {detail.label}
                      </p>
                      <p className="mt-0.5 font-serif text-lg font-semibold text-cream">
                        {detail.value}
                      </p>
                      <p className="text-xs text-cream/50">{detail.sub}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 rounded-2xl border border-cream/10 bg-cream/5 p-4 text-xs leading-relaxed text-cream/55">
              We hold a few tables for walk-ins every day. If you&rsquo;re
              running late, give us a ring and we&rsquo;ll keep the coffee warm.
            </p>
          </div>

          <div>
            <ReservationForm />
          </div>
        </div>
      </section>
    </>
  );
}
