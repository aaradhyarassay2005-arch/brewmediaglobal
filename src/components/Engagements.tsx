"use client";

import MaskReveal from "./MaskReveal";
import ScrollReveal from "./motion/ScrollReveal";

type Tier = {
  name: string;
  blurb: string;
  deliverables: string[];
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Basic",
    blurb: "A steady monthly cadence.",
    deliverables: ["12 posts / reels", "Captions", "Scheduling"],
  },
  {
    name: "Standard",
    blurb: "More volume, more story.",
    deliverables: ["15 posts / reels", "Stories", "Content"],
    featured: true,
  },
  {
    name: "Premium",
    blurb: "Full-service execution.",
    deliverables: ["21 posts / reels", "Strategy", "Stories & content"],
  },
];

const SERVICES = [
  {
    title: "Managing & scheduling",
    body: "A full month of planned, scheduled posts, reels, and stories.",
  },
  {
    title: "Community engagement",
    body: "Active replies, comments, and DMs to grow reach and visibility.",
  },
  {
    title: "Performance marketing",
    body: "Data-led campaigns tuned to your goals and your audience.",
  },
  {
    title: "Ad support",
    body: "Optional paid ad setup and monitoring, with ad budget funded by you.",
  },
];

export default function Engagements() {
  return (
    <section className="px-6 py-24 md:px-10 md:py-32">
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-highlight">Monthly engagements</p>
          <h2 className="mt-6 font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
            <MaskReveal text="Flexible tiers" block repeat />
            <MaskReveal text="that scale." block repeat delay={0.12} />
          </h2>
        </div>
        <p className="eyebrow max-w-xs text-muted md:text-right">
          Ongoing retainers or a dedicated extended team, pricing shaped to your
          volume on a discovery call.
        </p>
      </div>

      <ScrollReveal
        className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6"
        stagger={0.1}
      >
        {TIERS.map((tier) => (
          <article
            key={tier.name}
            className={`flex flex-col rounded-2xl border bg-surface p-8 transition-colors duration-600 ease-brew md:p-10 ${
              tier.featured
                ? "border-accent"
                : "border-line hover:border-accent"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-fluid-xl font-black uppercase leading-none tracking-tighter text-fg">
                {tier.name}
              </h3>
              {tier.featured && (
                <span className="rounded-full bg-accent px-3 py-1 text-fluid-sm uppercase tracking-[0.12em] text-on-accent">
                  Popular
                </span>
              )}
            </div>

            <p className="mt-3 text-fluid-base text-muted">{tier.blurb}</p>

            <ul className="mt-6 space-y-2 border-t border-line pt-6">
              {tier.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-3 text-fluid-base text-fg/90"
                >
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {d}
                </li>
              ))}
            </ul>

            <a
              href="#connect"
              className="mt-8 inline-flex items-center gap-2 text-fluid-sm uppercase tracking-[0.12em] text-highlight transition-opacity duration-400 hover:opacity-70"
            >
              Get a quote
              <span aria-hidden>→</span>
            </a>
          </article>
        ))}
      </ScrollReveal>

      {/* Services included in every engagement */}
      <div className="mt-16 md:mt-24">
        <p className="eyebrow text-muted">Every engagement includes</p>
        <ScrollReveal
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          stagger={0.08}
        >
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-400 ease-brew hover:border-accent md:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                <h3 className="font-display text-fluid-lg font-black uppercase leading-tight tracking-tight text-fg">
                  {s.title}
                </h3>
              </div>
              <p className="mt-4 text-fluid-base text-muted">{s.body}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
