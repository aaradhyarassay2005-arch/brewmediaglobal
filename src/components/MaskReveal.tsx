"use client";

import { motion, type Variants } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE },
  },
};

type MaskRevealProps = {
  text: string;
  className?: string;
  /** wrap each word onto its own line (for big stacked lockups) */
  block?: boolean;
  /** replay every time it scrolls into view instead of once */
  repeat?: boolean;
  delay?: number;
};

export default function MaskReveal({
  text,
  className,
  block,
  repeat,
  delay = 0,
}: MaskRevealProps) {
  const words = text.split(" ");

  return (
    <motion.span
      variants={container}
      initial="hidden"
      {...(repeat
        ? { whileInView: "show", viewport: { once: false, margin: "-10% 0px" } }
        : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } })}
      transition={{ delayChildren: delay }}
      className={className}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden
          className={`${block ? "block" : "inline-block"} overflow-hidden ${
            block ? "" : "mr-[0.22em]"
          } align-bottom`}
        >
          <motion.span
            variants={word}
            className="inline-block will-change-transform"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
