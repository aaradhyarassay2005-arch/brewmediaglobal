import type { Metadata } from "next";
import MaskReveal from "@/components/MaskReveal";
import ThemeToggle from "@/components/ThemeToggle";
import PortfolioGallery from "@/components/PortfolioGallery";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Brew Media Portfolio",
  description:
    "Selected white-label work by Brew Media — branding, menu design, social media campaigns, and event creative across hospitality, fashion, education, and nightlife.",
};

export default function PortfolioPage() {
  return (
    <main className="relative">
      {/* Header */}
      <header className="fixed top-0 left-0 z-50 w-full border-b border-line bg-bg/80 backdrop-blur-md">
        <nav className="flex items-center justify-between px-6 py-5 md:px-10">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-fluid-lg font-black leading-none tracking-tighter text-fg"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            Brew&nbsp;Media
          </a>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-5 py-2.5 text-fluid-sm uppercase tracking-[0.15em] text-highlight transition-colors duration-400 hover:text-fg"
            >
              Home
            </a>
          </div>
        </nav>
      </header>

      {/* Intro */}
      <section className="px-6 pt-40 pb-10 md:px-10 md:pt-48 md:pb-16">
        <p className="eyebrow text-highlight">Selected work</p>
        <h1 className="mt-6 font-display text-fluid-2xl font-black uppercase leading-[0.9] tracking-tightest text-fg">
          <MaskReveal text="Portfolio." block />
        </h1>
        <p className="mt-6 max-w-editorial text-fluid-lg text-muted">
          A snapshot of work we&apos;ve executed under our partners&apos; brands,
          across hospitality, fashion, education, and nightlife.
        </p>
      </section>

      <PortfolioGallery />

      <Footer />
    </main>
  );
}
