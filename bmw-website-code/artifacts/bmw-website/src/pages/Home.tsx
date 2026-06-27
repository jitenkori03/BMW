import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Models } from "@/components/Models";
import { PerformanceStats } from "@/components/PerformanceStats";
import { MPerformance } from "@/components/MPerformance";
import { Technology } from "@/components/Technology";
import { ConfiguratorCTA } from "@/components/ConfiguratorCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Models />
      <PerformanceStats />
      <MPerformance />
      <Technology />
      <ConfiguratorCTA />
      <Footer />
    </main>
  );
}
