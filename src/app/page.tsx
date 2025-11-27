import { Hero } from "@/components/sections/Hero";
import { TokenStrip } from "@/components/sections/TokenStrip";
import { ChartSection } from "@/components/sections/ChartSection";
import { HowToBuy } from "@/components/sections/HowToBuy";
import { Tokenomics } from "@/components/sections/Tokenomics";
import { Roadmap } from "@/components/sections/Roadmap";
import { Community } from "@/components/sections/Community";
import { FloatingElmoParticles } from "@/components/ui/FloatingElmoParticles";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden relative">
      <FloatingElmoParticles />
      <TokenStrip />
      <Hero />
      <Tokenomics />
      <HowToBuy />
      <ChartSection />
      <Roadmap />
      <Community />
    </main>
  );
}
