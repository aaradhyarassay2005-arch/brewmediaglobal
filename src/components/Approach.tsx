"use client";

import MaskReveal from "./MaskReveal";
import ScrollReveal from "./motion/ScrollReveal";

type Layer = {
  index: string;
  title: string;
  summary: string;
  services: string[];
};

const LAYERS: Layer[] = [
  {
    index: "01",
    title: "Design & Branding",
    summary: "How the brand looks.",
    services: [
      "Logo & brand identity",
      "Brand stationery",
      "Poster, banner & leaflet design",
      "Grid & carousel design",
      "Marketing collateral",
    ],
  },
  {
    index: "02",
    title: "Social Media",
    summary: "Keeping the feed alive.",
    services: [
      "Content calendars",
      "Community management",
      "Post & reel design",
      "Caption & hashtag strategy",
      "Profile optimization",
    ],
  },
  {
    index: "03",
    title: "Video & Content",
    summary: "Story in motion.",
    services: [
      "Video editing (1–3 min)",
      "Reel & short-form editing",
      "Premium motion graphics",
      "Content & copywriting",
      "AI content creation",
    ],
  },
  {
    index: "04",
    title: "Web & Performance",
    summary: "Build and grow.",
    services: [
      "Website design & development",
      "Meta ads management",
      "Campaign & Business Manager setup",
      "Performance marketing support",
    ],
  },
];

export default function Approach() {
  return (
    <section id="services" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mb-16 flex flex-col gap-4 md:mb-24 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-highlight">What we do</p>
          <h2 className="mt-6 font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
            <MaskReveal text="End-to-end execution," block repeat />
            <MaskReveal text="under your brand." block repeat delay={0.12} />
          </h2>
        </div>
        <p className="eyebrow max-w-xs text-muted md:text-right">
          One partner for creative and marketing production, so your agency can
          take on more without hiring.
        </p>
      </div>

      <ScrollReveal
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6"
        stagger={0.1}
      >
        {LAYERS.map((layer) => (
          <article
            key={layer.index}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-8 transition-colors duration-600 ease-brew hover:border-accent md:p-10"
          >
            <div className="flex items-start justify-between">
              <span className="eyebrow text-highlight">{layer.index} / 04</span>
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </div>

            <div className="mt-10">
              <h3 className="font-display text-fluid-xl font-black leading-none tracking-tighter text-fg">
                {layer.title}
              </h3>
              <p className="mt-3 text-fluid-base text-muted">{layer.summary}</p>

              <ul className="mt-6 space-y-2 border-t border-line pt-6">
                {layer.services.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 text-fluid-base text-fg/90"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>

              <a
                href="#connect"
                className="mt-8 inline-flex items-center gap-2 text-fluid-sm uppercase tracking-[0.12em] text-highlight transition-opacity duration-400 hover:opacity-70"
              >
                Enquire
                <span aria-hidden>→</span>
              </a>
            </div>
          </article>
        ))}
      </ScrollReveal>

      <div className="mt-12">
        <a
          href="/services"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          See full scope of services
          <span aria-hidden>↗</span>
        </a>
      </div>
    </section>
  );
}
