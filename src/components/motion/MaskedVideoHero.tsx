"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MaskedVideoHeroProps = {
  /** the word the brew shows through */
  word?: string;
};

// Steam wisps — position/size/timing vary so they feel organic.
const STEAM = [
  { left: "40%", h: "34vh", delay: "0s", dur: "7s" },
  { left: "46%", h: "28vh", delay: "1.4s", dur: "8.5s" },
  { left: "52%", h: "38vh", delay: "0.7s", dur: "6.5s" },
  { left: "58%", h: "26vh", delay: "2.1s", dur: "9s" },
  { left: "63%", h: "32vh", delay: "1s", dur: "7.8s" },
];

// Seamless wave path (tiles at 1440 of a 2880-wide viewBox, so translateX -50% loops).
const wavePath = (baseline: number) =>
  `M0,${baseline} Q180,${baseline - 35} 360,${baseline} T720,${baseline} T1080,${baseline} T1440,${baseline} T1800,${baseline} T2160,${baseline} T2520,${baseline} T2880,${baseline} L2880,600 L0,600 Z`;

/**
 * MaskedVideoHero — the word BREW as a window onto a living "brew":
 * theme-colored liquid with a rippling surface fills the letters, steam rises
 * off it, and a warm glow sits behind. All colors come from the theme's CSS
 * variables, so it re-skins with the Mocha/Midnight toggle — and re-fills as a
 * flourish whenever the theme changes.
 *
 * GSAP pins the section and scales the letters up on scroll, then fades the
 * cover to reveal the full brew.
 */
export default function MaskedVideoHero({ word = "BREW" }: MaskedVideoHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const liquidRef = useRef<HTMLDivElement>(null);

  // Pinned zoom-through-text
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Don't re-trigger the pin when the mobile address bar shows/hides.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=160%",
          scrub: 0.5,
          pin: true,
        },
      });

      tl.to(textRef.current, {
        scale: 9,
        transformOrigin: "50% 50%",
        ease: "power2.in",
      }).to(".mask-cover", { autoAlpha: 0, ease: "none" }, ">-0.25");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Liquid fills on load, and re-fills whenever the theme changes.
  useEffect(() => {
    const liquid = liquidRef.current;
    if (!liquid) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from(liquid, { yPercent: 75, duration: 1.8, ease: "power3.out" });
      }
    });

    const observer = new MutationObserver(() => {
      if (reduce) return;
      gsap.fromTo(
        liquid,
        { yPercent: 22 },
        { yPercent: 0, duration: 1.1, ease: "power3.out", overwrite: true }
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-svh w-full overflow-hidden bg-bg"
    >
      {/* Backdrop — only ever seen through the letters (and after the cover fades) */}
      <div className="absolute inset-0">
        {/* Warm glow */}
        <div
          className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          style={{ background: "rgb(var(--accent) / 0.18)" }}
        />

        {/* Steam */}
        <div className="absolute inset-0" aria-hidden>
          {STEAM.map((s, i) => (
            <span
              key={i}
              className="absolute bottom-[46%] w-[7px] rounded-full blur-md animate-steam motion-reduce:hidden"
              style={{
                left: s.left,
                height: s.h,
                background:
                  "linear-gradient(to top, rgb(var(--fg) / 0.28), transparent)",
                animationDelay: s.delay,
                animationDuration: s.dur,
              }}
            />
          ))}
        </div>

        {/* Liquid brew — tall enough to submerge the whole word so every
            letter (incl. the outer B and W) reads clearly */}
        <div
          ref={liquidRef}
          className="absolute inset-x-0 bottom-0 h-[92%] will-change-transform"
        >
          {/* Back layer (deeper tone, slower) */}
          <svg
            className="absolute left-0 top-0 h-full w-[200%] animate-wave-slow motion-reduce:animate-none"
            viewBox="0 0 2880 600"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={wavePath(72)} style={{ fill: "rgb(var(--highlight) / 0.5)" }} />
          </svg>

          {/* Front layer (accent tone, faster) */}
          <svg
            className="absolute left-0 top-0 h-full w-[200%] animate-wave motion-reduce:animate-none"
            viewBox="0 0 2880 600"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={wavePath(104)} style={{ fill: "rgb(var(--accent) / 0.8)" }} />
          </svg>
        </div>
      </div>

      {/* SVG cover: theme background everywhere EXCEPT the cut-out letters */}
      <svg
        className="mask-cover absolute inset-0 h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={word}
      >
        <defs>
          <mask id="masked-brew-text">
            <rect width="1000" height="600" fill="white" />
            <text
              ref={textRef}
              x="500"
              y="300"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="240"
              fontWeight="900"
              fontFamily="var(--font-display), Archivo, sans-serif"
              letterSpacing="-10"
              fill="black"
              className="text-[92px] sm:text-[150px] md:text-[240px]"
            >
              {word}
            </text>
          </mask>
        </defs>
        <rect
          className="fill-bg"
          width="1000"
          height="600"
          mask="url(#masked-brew-text)"
        />
      </svg>

      {/* Scroll hint */}
      <span className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-fluid-sm uppercase tracking-[0.22em] text-fg/60">
        Scroll to brew
      </span>
    </section>
  );
}
