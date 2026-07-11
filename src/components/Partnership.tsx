"use client";

import MaskReveal from "./MaskReveal";
import ScrollReveal from "./motion/ScrollReveal";

const PRINCIPLES = [
  {
    k: "01",
    title: "Quality",
    body: "Every deliverable is carefully reviewed to meet professional standards and align with your brand.",
  },
  {
    k: "02",
    title: "Reliability",
    body: "We meet deadlines consistently and keep projects moving — without unnecessary delays.",
  },
  {
    k: "03",
    title: "Transparency",
    body: "Clear communication and structured workflows make delivery predictable and easy to plan around.",
  },
  {
    k: "04",
    title: "Confidentiality",
    body: "We work entirely behind the scenes. Your clients stay yours — handled with full discretion. NDA available.",
  },
];

export default function Partnership() {
  return (
    <section id="about" className="px-6 py-24 md:px-10 md:py-36">
      <p className="eyebrow text-highlight">Who we are</p>

      <h2 className="mt-8 font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
        <MaskReveal text="An extension" block repeat />
        <span className="text-muted">
          <MaskReveal text="of your team." block repeat delay={0.12} />
        </span>
      </h2>

      <p className="mt-8 max-w-editorial text-fluid-base text-muted">
        Brew Media is a white-label marketing outsourcing agency. We work quietly
        in the background — helping agencies increase capacity, maintain quality,
        and scale without the challenges of hiring and managing a larger in-house
        team. You remain the face of your clients; we handle the execution.
      </p>

      <ScrollReveal
        className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 border-t border-line pt-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4"
        stagger={0.12}
      >
        {PRINCIPLES.map((p) => (
          <div key={p.k}>
            <span className="font-display text-fluid-lg font-black text-highlight">
              {p.k}
            </span>
            <h3 className="mt-4 font-display text-fluid-lg font-black uppercase tracking-tight text-fg">
              {p.title}
            </h3>
            <p className="mt-4 text-fluid-base text-muted">{p.body}</p>
          </div>
        ))}
      </ScrollReveal>
    </section>
  );
}
