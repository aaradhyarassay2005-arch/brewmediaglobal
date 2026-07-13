"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const EASE = [0.16, 1, 0.3, 1] as const;

const LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "/services", external: true },
  { label: "Portfolio", href: "/portfolio", external: true },
  { label: "Why Us", href: "#why" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-400 ease-brew ${
          scrolled || open
            ? "border-b border-line bg-bg/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="flex items-center justify-between px-6 py-5 md:px-10">
          {/* Logo */}
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 font-display text-fluid-lg font-black leading-none tracking-tighter text-fg"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            Brew&nbsp;Media
          </a>

          {/* Center links (desktop) */}
          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                className="eyebrow text-fg/70 transition-colors duration-400 ease-brew hover:text-highlight"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Connect (desktop) */}
            <a
              href="#connect"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full border border-accent/50 px-5 py-2.5 text-fluid-sm uppercase tracking-[0.15em] text-highlight md:inline-flex"
            >
              <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-accent transition-transform duration-600 ease-brew group-hover:scale-x-100" />
              <span className="transition-colors duration-400 ease-brew group-hover:text-on-accent">
                Connect
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-colors duration-400 ease-brew group-hover:bg-on-accent" />
            </a>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-fg md:hidden"
            >
              <span className="relative flex h-4 w-5 flex-col justify-center gap-[5px]">
                <span
                  className={`h-[2px] w-full bg-fg transition-transform duration-300 ease-brew ${
                    open ? "translate-y-[3.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-full bg-fg transition-transform duration-300 ease-brew ${
                    open ? "-translate-y-[3.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-bg px-6 pb-10 pt-24 md:hidden"
          >
            <nav className="flex flex-col gap-1 border-t border-line pt-8">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.06 }}
                  className="flex items-baseline gap-3 py-2 font-display text-fluid-xl font-black uppercase leading-none tracking-tighter text-fg"
                >
                  <span className="eyebrow text-highlight">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-5">
              <a
                href="#connect"
                onClick={() => setOpen(false)}
                className="btn-gold w-full justify-center"
              >
                Book a discovery call
                <span className="h-1.5 w-1.5 rounded-full bg-on-accent" />
              </a>
              <a
                href="mailto:info@brewmediaglobal.com"
                className="eyebrow text-muted"
              >
                info@brewmediaglobal.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
