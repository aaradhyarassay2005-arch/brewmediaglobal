import Navbar from "@/components/Navbar";
import MaskedVideoHero from "@/components/motion/MaskedVideoHero";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Partnership from "@/components/Partnership";
import Approach from "@/components/Approach";
import Engagements from "@/components/Engagements";
import Authority from "@/components/Authority";
import RetainerBand from "@/components/RetainerBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <MaskedVideoHero word="BREW" />
      <Hero />
      <Marquee />
      <Partnership />
      <Approach />
      <Engagements />
      <Authority />
      <RetainerBand />
      <Footer />
    </main>
  );
}
