import { Hero } from "@/components/hero/Hero";
import { AboutStats } from "@/components/sections/AboutStats";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { DisciplinesSection } from "@/components/sections/DisciplinesSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function HomePage() {
  return (
    <main className="relative bg-background">
      <Hero />
      <AboutStats />
      <WorkShowcase />
      <DisciplinesSection />
      <ContactFooter />
    </main>
  );
}
