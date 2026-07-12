"use client";

import MaskReveal from "./MaskReveal";
import ScrollReveal from "./motion/ScrollReveal";

const GROUPS = [
  {
    title: "Managing & Scheduling",
    items: [
      "15 scheduled posts (including 7 reels and 8 posts)",
      "DM management",
      "1 month page management",
      "Festive occasion-related stories",
    ],
  },
  {
    title: "Community Engagement",
    items: [
      "Active engagement with followers through likes, comments, replies, and mentions to enhance reach and visibility",
    ],
  },
  {
    title: "Performance Marketing",
    items: [
      "Ad support (optional): paid ad setup and monitoring by Brew Media",
      "Note: all advertising budget to be directly funded by the client",
    ],
  },
];

export default function ServicesDetail() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <p className="eyebrow text-highlight">Scope of services</p>
      <h2 className="mt-6 font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
        <MaskReveal text="Meta channels." block repeat />
      </h2>
      <p className="mt-6 max-w-editorial text-fluid-base text-muted">
        Instagram and Facebook, managed end to end.
      </p>

      <ScrollReveal
        className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6"
        stagger={0.1}
      >
        {GROUPS.map((g) => (
          <article
            key={g.title}
            className="rounded-2xl border border-line bg-surface p-8 md:p-10"
          >
            <h3 className="font-display text-fluid-lg font-black uppercase leading-tight tracking-tight text-fg">
              {g.title}
            </h3>
            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {g.items.map((it) => (
                <li key={it} className="flex gap-3 text-fluid-base text-fg/90">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}
