import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectSection } from "../components/ProjectSection";
import { AwardsSection } from "../components/AwardsSection";
import { SkillsSection } from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { Chatbot } from "../components/Chatbot";

export const Home = () => {
  return (
    <>
      <Navbar />
      <main id="home" className="page-shell">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectSection />
        <AwardsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
};
