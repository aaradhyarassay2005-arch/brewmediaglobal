"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  /** target value to count up to */
  to: number;
  /** turns the current value into the displayed string */
  format: (v: number) => string;
  duration?: number;
};

/**
 * Counts a number from 0 up to `to` the first time it scrolls into view.
 * Writes directly to the DOM node on each frame (no re-render per tick).
 */
export default function CountUp({ to, format, duration = 1.8 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduce) {
      el.textContent = format(to);
      return;
    }
    if (!inView) return;

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // format/duration intentionally excluded so the count runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return <span ref={ref}>{format(0)}</span>;
}
