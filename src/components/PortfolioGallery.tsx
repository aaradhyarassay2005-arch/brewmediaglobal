"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type Project = {
  img: string;
  client: string;
  title: string;
  tags: string[];
};

const PROJECTS: Project[] = [
  {
    img: "/portfolio/spruzzo-logo.jpg",
    client: "Spruzzo",
    title: "The Cocktail Garden — brand identity",
    tags: ["Branding", "Logo"],
  },
  {
    img: "/portfolio/spruzzo-menu.jpg",
    client: "Spruzzo",
    title: "Cocktail menu design",
    tags: ["Print", "Menu"],
  },
  {
    img: "/portfolio/spruzzo-social.jpg",
    client: "Spruzzo",
    title: "Social media content",
    tags: ["Social", "F&B"],
  },
  {
    img: "/portfolio/notch-poster.jpg",
    client: "NOTCH",
    title: "Boho Escape — event creative",
    tags: ["Event", "Poster"],
  },
  {
    img: "/portfolio/edutech-social.jpg",
    client: "ISM Edutech",
    title: "Study-abroad social campaign",
    tags: ["Social", "Education"],
  },
  {
    img: "/portfolio/ethnicwear-social.jpg",
    client: "Ethnic Wear",
    title: "Festive social campaign",
    tags: ["Social", "Fashion"],
  },
  {
    img: "/portfolio/bakery-social.jpg",
    client: "Artisan Bakery",
    title: "Food & dessert social feed",
    tags: ["Social", "Bakery"],
  },
];

export default function PortfolioGallery() {
  return (
    <section className="px-6 pb-24 md:px-10 md:pb-32">
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
        {PROJECTS.map((p) => (
          <motion.figure
            key={p.img}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-400 ease-brew hover:border-accent lg:mb-6"
          >
            <img
              src={p.img}
              alt={`${p.client} — ${p.title}`}
              loading="lazy"
              className="w-full align-top"
            />
            <figcaption className="flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-fluid-lg font-black uppercase tracking-tight text-fg">
                  {p.client}
                </span>
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              </div>
              <span className="text-fluid-base text-muted">{p.title}</span>
              <ul className="mt-1 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-fluid-sm uppercase tracking-[0.12em] text-fg/70"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
