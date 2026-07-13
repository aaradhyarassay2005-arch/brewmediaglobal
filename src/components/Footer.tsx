"use client";

import { motion } from "framer-motion";
import MaskReveal from "./MaskReveal";

const INSTAGRAM =
  "https://www.instagram.com/brew.media.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D";

const SOCIALS = [
  { label: "Instagram", href: INSTAGRAM },
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "Behance", href: "#" },
];

const NAV: { label: string; href: string; external?: boolean }[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "/services", external: true },
  { label: "Portfolio", href: "/portfolio", external: true },
  { label: "Why Us", href: "#why" },
];

export default function Footer() {
  return (
    <footer
      id="connect"
      className="relative flex min-h-svh flex-col justify-between px-6 pt-24 pb-8 md:px-10"
    >
      <div className="flex flex-1 flex-col justify-center">
        <p className="eyebrow mb-8 text-highlight">Let&apos;s grow together →</p>

        <a href="mailto:info@brewmediaglobal.com" className="block">
          <h2 className="font-display text-fluid-2xl font-black uppercase leading-[0.9] tracking-tightest text-fg transition-colors duration-400 hover:text-highlight">
            <MaskReveal text="Let's build something great." block repeat />
          </h2>
        </a>

        <p className="mt-8 max-w-editorial text-fluid-base text-muted">
          Looking for a reliable white-label partner? Tell us about your agency
          and what you&apos;d like to outsource, we&apos;ll get back to you
          within one business day.
        </p>

        <motion.a
          href="mailto:info@brewmediaglobal.com"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="btn-gold mt-8 w-fit"
        >
          info@brewmediaglobal.com
          <span className="h-1.5 w-1.5 rounded-full bg-on-accent" />
        </motion.a>

        {/* Direct contact */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-muted">Phone / WhatsApp</p>
            <a
              href="tel:+918319669718"
              className="mt-2 block text-fluid-base text-fg transition-colors duration-400 hover:text-highlight"
            >
              +91 8319669718
            </a>
          </div>
          <div>
            <p className="eyebrow text-muted">Business hours</p>
            <p className="mt-2 text-fluid-base text-fg">
              Mon – Sat · 10:00 – 19:00 IST
            </p>
          </div>
          <div>
            <p className="eyebrow text-muted">Instagram</p>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-fluid-base text-fg/80 transition-colors duration-400 hover:text-highlight"
            >
              @brew.media.in
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-20 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="eyebrow text-fg/80 transition-colors duration-400 hover:text-highlight"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="eyebrow text-fg/80 transition-colors duration-400 hover:text-highlight"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="eyebrow text-muted">© 2026 Brew Media</p>
      </div>
    </footer>
  );
}
