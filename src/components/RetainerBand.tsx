"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * White-label engagement CTA — a full accent band for a strong, high-contrast
 * moment in either theme.
 */
export default function RetainerBand() {
  return (
    <section className="bg-accent px-6 py-20 text-on-accent md:px-10 md:py-28">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-fluid-sm uppercase tracking-[0.22em] text-on-accent/70">
            Flexible monthly engagements
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-6 max-w-3xl font-display text-fluid-xl font-black uppercase leading-none tracking-tightest text-on-accent"
          >
            Ongoing support, or a dedicated extended team.
          </motion.h2>
          <p className="mt-6 max-w-editorial text-fluid-base text-on-accent/80">
            Scale execution capacity up or down with your client load — no
            recruitment, onboarding, or long-term commitments. Predictable
            delivery, entirely under your brand.
          </p>
        </div>

        <a
          href="#connect"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-bg px-7 py-4 text-fluid-sm uppercase tracking-[0.12em] text-fg transition-transform duration-400 ease-brew hover:-translate-y-0.5"
        >
          Book a discovery call
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </a>
      </div>
    </section>
  );
}
