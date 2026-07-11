"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** distance (px) each item travels up */
  y?: number;
  duration?: number;
  /** delay between each direct child */
  stagger?: number;
  /** ScrollTrigger start position, e.g. "top 85%" */
  start?: string;
  /** animate once, or every time it re-enters */
  once?: boolean;
};

/**
 * ScrollReveal — fades + slides its direct children up as they enter view,
 * staggered, using GSAP ScrollTrigger.
 *
 *   <ScrollReveal><h2>…</h2><p>…</p></ScrollReveal>   // stagger the two
 *   <ScrollReveal className="grid ...">{cards}</ScrollReveal>
 *
 * Each *direct child* is animated independently. If there's only one child
 * (or none), the wrapper itself animates.
 */
export default function ScrollReveal({
  children,
  className,
  y = 40,
  duration = 0.9,
  stagger = 0.12,
  start = "top 85%",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const targets = el.children.length ? Array.from(el.children) : [el];

    // gsap.context scopes every tween/trigger created inside it to this
    // component, so a single ctx.revert() tears them all down cleanly.
    const ctx = gsap.context(() => {
      // autoAlpha = opacity + visibility, so items are truly hidden (no FOUC)
      // until the tween runs.
      gsap.set(targets, { y, autoAlpha: 0 });

      gsap.to(targets, {
        y: 0,
        autoAlpha: 1,
        duration,
        stagger,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once },
      });
    }, ref);

    // Cleanup: kills tweens + ScrollTriggers and restores original styles.
    // Handles unmount AND React strict-mode's double effect in dev.
    return () => ctx.revert();
  }, [y, duration, stagger, start, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
