import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { PokeHeroSection } from "@/components/sections/PokeHeroSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PokeHeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <LeadershipSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
