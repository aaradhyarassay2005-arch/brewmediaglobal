"use client";

import MaskReveal from "./MaskReveal";
import ScrollReveal from "./motion/ScrollReveal";

const REASONS = [
  {
    title: "100% White-label",
    body: "Everything ships under your brand. Your clients stay your clients.",
  },
  {
    title: "Dedicated teams",
    body: "Designers, editors, writers, and marketers who learn your standards.",
  },
  {
    title: "Fast turnaround",
    body: "We keep projects moving and hit deadlines without the chase.",
  },
  {
    title: "Flexible engagements",
    body: "Ongoing monthly support or an extended team — scale up or down freely.",
  },
  {
    title: "NDA & confidentiality",
    body: "We stay entirely behind the scenes, with discretion on every engagement.",
  },
  {
    title: "Built to scale",
    body: "Add capacity without recruitment, onboarding, or long-term commitments.",
  },
];

export default function Authority() {
  return (
    <section id="why" className="px-6 py-24 md:px-10 md:py-36">
      <p className="eyebrow text-highlight">Why agencies choose us</p>

      <h2 className="mt-8 font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
        <MaskReveal text="Scale without" block repeat />
        <span className="text-muted">
          <MaskReveal text="the overhead." block repeat delay={0.12} />
        </span>
      </h2>

      <p className="mt-8 max-w-editorial text-fluid-base text-muted">
        Growing an agency means balancing rising workloads with limited
        resources. Partnering with Brew Media gives you a multidisciplinary team
        on demand — so you can expand capacity, improve turnaround, and focus on
        strategic growth.
      </p>

      {/* Reasons grid */}
      <ScrollReveal
        className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 border-t border-line pt-12 md:mt-20 md:grid-cols-2 lg:grid-cols-3"
        stagger={0.08}
      >
        {REASONS.map((r) => (
          <div key={r.title}>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <h3 className="font-display text-fluid-lg font-black uppercase tracking-tight text-fg">
                {r.title}
              </h3>
            </div>
            <p className="mt-3 text-fluid-base text-muted">{r.body}</p>
          </div>
        ))}
      </ScrollReveal>

      {/* Mission & Vision */}
      <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-12 border-t border-line pt-12 md:grid-cols-2">
        <div>
          <p className="eyebrow text-highlight">Our mission</p>
          <p className="mt-5 max-w-md text-fluid-lg text-fg">
            To empower agencies worldwide with dependable, high-quality
            white-label execution that helps them scale efficiently while
            delivering exceptional value to their clients.
          </p>
        </div>
        <div>
          <p className="eyebrow text-highlight">Our vision</p>
          <p className="mt-5 max-w-md text-fluid-lg text-fg">
            To become the world&apos;s most trusted white-label marketing
            outsourcing partner — enabling agencies of every size to grow without
            limits.
          </p>
        </div>
      </div>
    </section>
  );
}
