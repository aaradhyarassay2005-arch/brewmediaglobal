import type { Metadata } from "next";
import MaskReveal from "@/components/MaskReveal";
import ThemeToggle from "@/components/ThemeToggle";
import Approach from "@/components/Approach";
import ResultStats from "@/components/ResultStats";
import ServicesDetail from "@/components/ServicesDetail";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Brew Media Services",
  description:
    "The full scope of Brew Media's white-label marketing execution, from creative production to social media management and performance marketing.",
};

export default function ServicesPage() {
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
      <section className="px-6 pt-40 pb-4 md:px-10 md:pt-48">
        <p className="eyebrow text-highlight">What we offer</p>
        <h1 className="mt-6 font-display text-fluid-2xl font-black uppercase leading-[0.9] tracking-tightest text-fg">
          <MaskReveal text="Our services." block />
        </h1>
        <p className="mt-6 max-w-editorial text-fluid-lg text-muted">
          Everything we execute under your brand, from day-to-day creative to
          full campaign support.
        </p>
      </section>

      {/* Existing services overview + results + new detailed scope */}
      <Approach />
      <ResultStats />
      <ServicesDetail />

      <Footer />
    </main>
  );
}
