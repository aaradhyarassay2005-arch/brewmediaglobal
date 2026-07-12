"use client";

import CountUp from "./motion/CountUp";

const NUM =
  "font-display text-[clamp(3.5rem,11vw,8rem)] font-black leading-none tracking-tightest text-fg";

export default function ResultStats() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <p className="eyebrow text-highlight">Results</p>

      <div className="mt-12 grid grid-cols-1 gap-y-14 border-t border-line pt-12 md:grid-cols-2 md:gap-x-10">
        <div className="md:pr-10">
          <div className={NUM}>
            <CountUp to={4.2} format={(v) => `${v.toFixed(1)}x`} />
          </div>
          <p className="mt-5 eyebrow">Average ROAS</p>
        </div>

        <div className="md:border-l md:border-line md:pl-10">
          <div className={NUM}>
            <CountUp
              to={1}
              format={(v) => `$${v.toFixed(1).replace(/\.0$/, "")}M+`}
            />
          </div>
          <p className="mt-5 eyebrow">Client revenue generated</p>
        </div>
      </div>
    </section>
  );
}
