"use client";

import { motion } from "framer-motion";
import MaskReveal from "./MaskReveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const CHIPS = ["100% White-label", "Fast turnaround", "NDA available"];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center px-6 pt-28 pb-16 md:px-10"
    >
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
        className="mb-8 flex items-center gap-3"
      >
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="eyebrow text-highlight">
          White-label marketing outsourcing
        </span>
      </motion.div>

      {/* Positioning lockup */}
      <h1 className="font-display text-fluid-2xl font-black uppercase leading-[0.9] tracking-tightest text-fg">
        <MaskReveal text="The team behind" block delay={0.3} />
        <span className="text-highlight">
          <MaskReveal text="your agency." block delay={0.42} />
        </span>
      </h1>

      {/* Supporting line */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1 }}
        className="mt-8 max-w-editorial text-fluid-lg text-muted"
      >
        Brew Media delivers high-quality creative and marketing execution under
        your brand — while you stay the face of your clients. Scale your agency
        without the overhead of hiring and managing an in-house team.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
        className="mt-10 flex flex-wrap items-center gap-4"
      >
        <a href="#connect" className="btn-gold">
          Book a discovery call
          <span className="h-1.5 w-1.5 rounded-full bg-on-accent" />
        </a>
        <a href="#services" className="btn-ghost">
          See what we do
        </a>
      </motion.div>

      {/* Value chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.4 }}
        className="mt-16 flex flex-wrap gap-3 border-t border-line pt-8"
      >
        {CHIPS.map((c) => (
          <span
            key={c}
            className="rounded-full border border-line px-4 py-2 text-fluid-sm text-fg/90"
          >
            {c}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
