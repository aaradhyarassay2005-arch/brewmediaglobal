"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

/**
 * SmoothScroll — Lenis inertia scrolling for the whole app, wired to GSAP.
 *
 * Wrap your app in layout.tsx:  <SmoothScroll>{children}</SmoothScroll>
 *
 * The important detail is the GSAP integration: instead of Lenis running its
 * own requestAnimationFrame loop and ScrollTrigger running another, we drive
 * Lenis from GSAP's single ticker and push every Lenis scroll event into
 * ScrollTrigger.update(). That keeps pinned sections and scrubbed timelines
 * perfectly in sync with the smoothed scroll position.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Respect reduced-motion users — fall back to native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
    });

    // 1) Keep ScrollTrigger in sync with Lenis' virtual scroll position.
    lenis.on("scroll", ScrollTrigger.update);

    // 2) Drive Lenis from GSAP's ticker (one rAF loop for the whole page).
    //    GSAP ticker time is in seconds; Lenis expects milliseconds.
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Cleanup — critical in Next.js so we don't stack loops on route changes
    // or React strict-mode double-mounts.
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
