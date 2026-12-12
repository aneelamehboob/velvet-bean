import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Sprout, Waves } from "lucide-react";

const storyImage =
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1100&q=80";

const pillars = [
  {
    icon: Sprout,
    title: "Ethical sourcing",
    copy: "Direct, long-term relationships with growers. We pay above fair-trade rates and publish every origin we roast.",
  },
  {
    icon: Flame,
    title: "Small-batch roasting",
    copy: "Roasted in 12 kg batches, cupped daily, and rested to its sweet spot before it ever reaches your door.",
  },
  {
    icon: Waves,
    title: "Smooth by design",
    copy: "We roast for balance first — low bitterness, rounded acidity, and a finish that lingers without shouting.",
  },
];

export default function BrandStory() {
  return (
    <section className="border-y border-sand bg-cream-deep">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] border border-white/50 shadow-[0_36px_70px_-40px_rgba(35,23,18,0.55)]">
            <Image
              src={storyImage}
              alt="Roasted coffee beans resting after a small-batch roast"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[13rem] rounded-2xl bg-espresso p-5 text-cream shadow-xl sm:right-8">
            <p className="font-serif text-3xl font-semibold text-gold">100%</p>
            <p className="mt-1 text-xs leading-relaxed text-cream/70">
              Traceable, single-origin and blended beans with published
              farm-gate pricing.
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Our Story
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Coffee with nothing to hide
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-espresso/70">
            Velvet Bean began with a simple frustration: too much coffee was
            either sharp and rushed or flat and forgettable. So we built a
            roastery around a slower idea — source honestly, roast gently, and
            let the cup speak for itself.
          </p>

          <ul className="mt-8 space-y-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-espresso text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso/65">
                      {pillar.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-espresso underline decoration-gold/60 decoration-2 underline-offset-4 transition-colors hover:text-gold-dark"
          >
            Read our full story
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
