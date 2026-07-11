"use client";

const WORDS = [
  "Social Media",
  "Graphic Design",
  "Video Editing",
  "Content Writing",
  "Branding",
  "Web Design",
  "Performance Marketing",
  "Creative Assets",
];

/**
 * Scrolling service band — large tight type on the dark canvas, yellow
 * asterisk separators, hairline borders top and bottom.
 */
export default function Marquee() {
  return (
    <section
      aria-label="What we do"
      className="overflow-hidden border-y border-line py-5 md:py-7"
    >
      <div className="marquee-track animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="marquee-track">
            {WORDS.map((w) => (
              <span
                key={`${dup}-${w}`}
                className="mx-6 flex items-center gap-6 font-display text-fluid-xl font-black uppercase tracking-tighter text-fg"
              >
                {w}
                <span className="text-accent">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
