"use client";

import { useState } from "react";
import {
  Coffee,
  Droplets,
  Flame,
  Scale,
  Thermometer,
  Timer,
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const guides = [
  {
    id: "espresso",
    label: "Espresso",
    icon: Coffee,
    ratio: "1:2 · 18 g in / 36 g out",
    temperature: "93°C / 199°F",
    time: "25–30 seconds",
    steps: [
      "Dose 18 g of finely ground coffee, distribute, and level the basket.",
      "Tamp straight and flush the group head so your first drop is clean.",
      "Pull a 36 g shot in 25–30 seconds — sip neat or build your drink.",
    ],
  },
  {
    id: "french-press",
    label: "French Press",
    icon: Flame,
    ratio: "1:15 · 30 g coffee / 450 g water",
    temperature: "96°C / 205°F",
    time: "4 minute steep",
    steps: [
      "Add coarsely ground coffee to the carafe and pour half the water.",
      "Wait 30 seconds, give it a gentle stir, then pour the remaining water.",
      "Steep for 4 minutes, press slowly, and pour right away to stop extraction.",
    ],
  },
  {
    id: "pour-over",
    label: "Pour Over",
    icon: Droplets,
    ratio: "1:16 · 22 g coffee / 350 g water",
    temperature: "94°C / 201°F",
    time: "2:30–3:00 total",
    steps: [
      "Rinse the filter, add medium-fine grounds, and bloom with 50 g of water for 30 seconds.",
      "Pour in slow spirals up to 200 g, keeping the coffee bed level and even.",
      "Finish to 350 g and let it draw down; swirl the carafe before serving.",
    ],
  },
] as const;

const stats = [
  { key: "ratio", label: "Coffee-to-Water Ratio", icon: Scale },
  { key: "temperature", label: "Water Temperature", icon: Thermometer },
  { key: "time", label: "Brew Time", icon: Timer },
] as const;

export default function BrewGuide() {
  const [activeId, setActiveId] = useState<(typeof guides)[number]["id"]>(
    "espresso",
  );
  const active = guides.find((guide) => guide.id === activeId) ?? guides[0];

  return (
    <section
      id="brew-guide"
      className="scroll-mt-24 px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] bg-espresso p-6 text-cream sm:p-10 lg:p-14">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Interactive Brewing Guide
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
              Dial in your perfect cup
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:text-base">
              Pick a method and we&rsquo;ll give you the ratios, temperature,
              timing, and a simple three-step routine.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Brew methods"
            className="mt-8 flex flex-wrap gap-2 rounded-full border border-cream/10 bg-cream/5 p-1.5 sm:inline-flex"
          >
            {guides.map((guide) => {
              const Icon = guide.icon;
              const selected = guide.id === activeId;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  id={`brew-tab-${guide.id}`}
                  aria-selected={selected}
                  aria-controls="brew-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(guide.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft")
                      return;
                    event.preventDefault();
                    const index = guides.findIndex((g) => g.id === activeId);
                    const next =
                      event.key === "ArrowRight"
                        ? (index + 1) % guides.length
                        : (index - 1 + guides.length) % guides.length;
                    setActiveId(guides[next].id);
                    document
                      .getElementById(`brew-tab-${guides[next].id}`)
                      ?.focus();
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
                    selected
                      ? "bg-gold text-espresso shadow"
                      : "text-cream/70 hover:bg-cream/10 hover:text-cream",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {guide.label}
                </button>
              );
            })}
          </div>

          <div
            id="brew-panel"
            role="tabpanel"
            aria-labelledby={`brew-tab-${active.id}`}
            className="mt-8"
          >
            <div key={active.id} className="animate-fade-in">
              <dl className="grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.key}
                      className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-5"
                    >
                      <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                        <Icon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        {stat.label}
                      </dt>
                      <dd className="mt-2 font-serif text-lg font-semibold text-cream">
                        {active[stat.key]}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <ol className="mt-6 space-y-3">
                {active.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-2xl bg-cream p-4 text-charcoal sm:p-5"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold font-serif text-sm font-bold text-espresso">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-espresso/80">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
