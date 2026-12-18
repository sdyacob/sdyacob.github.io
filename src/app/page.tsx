import { BootSequence } from "@/components/ui/BootSequence";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/ui/Footer";
import { UniverseNav } from "@/components/ui/UniverseNav";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EntrepreneurshipSection } from "@/components/sections/EntrepreneurshipSection";
import { ExperimentsSection } from "@/components/sections/ExperimentsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PresenceSection } from "@/components/sections/PresenceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { TechLabSection } from "@/components/sections/TechLabSection";

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <BootSequence />
      <CommandPalette />
      <UniverseNav />

      <main id="main-content" className="relative flex-1">
        <HeroSection />
        <AboutSection />
        <TechLabSection />
        <ProjectsSection />
        <ResearchSection />
        <EntrepreneurshipSection />
        <ExperimentsSection />
        <PresenceSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
