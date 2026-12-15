import { Hero } from "@/components/hero/Hero";
import { AboutMeSection } from "@/components/sections/AboutMeSection";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HobbiesSection } from "@/components/sections/HobbiesSection";
import { PhotoGallery } from "@/components/sections/PhotoGallery";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function HomePage() {
  return (
    <main id="main-content" className="relative bg-background">
      <Hero />
      <AboutMeSection />
      <WorkShowcase />
      <ExperienceSection />
      <HobbiesSection />
      <PhotoGallery />
      <ContactFooter />
    </main>
  );
}
