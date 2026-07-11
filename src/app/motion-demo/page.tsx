import MaskedVideoHero from "@/components/motion/MaskedVideoHero";
import ScrollReveal from "@/components/motion/ScrollReveal";

/**
 * Live demo of the motion primitives — visit /motion-demo.
 * Your real homepage (app/page.tsx) is untouched.
 */
export default function MotionDemo() {
  return (
    <main>
      {/* 1) Animated masked hero with GSAP scroll-zoom */}
      <MaskedVideoHero word="BREW" />

      {/* 2) Staggered ScrollTrigger reveals */}
      <section className="mx-auto max-w-5xl px-6 py-32 md:py-40">
        <ScrollReveal className="space-y-6">
          <p className="eyebrow text-highlight">GSAP ScrollTrigger</p>
          <h2 className="font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
            Staggered reveal
          </h2>
          <p className="max-w-editorial text-fluid-lg text-muted">
            Each direct child of a <code>ScrollReveal</code> fades and slides up
            in sequence as it scrolls into view — driven by GSAP ScrollTrigger,
            synced to the Lenis smooth scroll.
          </p>
        </ScrollReveal>

        <ScrollReveal
          className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3"
          stagger={0.15}
        >
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-line bg-surface p-8"
            >
              <div className="font-display text-fluid-xl font-black leading-none tracking-tighter text-fg">
                0{n}
              </div>
              <p className="mt-4 text-muted">
                Card {n} rises with a stagger from its neighbours.
              </p>
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-32 space-y-6">
          <h2 className="font-display text-fluid-2xl font-black uppercase leading-none tracking-tightest text-fg">
            Keep scrolling
          </h2>
          <p className="max-w-editorial text-fluid-lg text-muted">
            Notice the weighted, inertia-based scroll — that&apos;s Lenis,
            driving GSAP&apos;s ticker so every pinned and scrubbed animation
            stays perfectly in sync.
          </p>
        </ScrollReveal>

        <div className="h-[40vh]" />
      </section>
    </main>
  );
}
