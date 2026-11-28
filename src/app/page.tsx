import { ContactSection } from "@/components/ContactSection";
import { CreativeWorksSection } from "@/components/CreativeWorksSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <SkillsSection />
        <PortfolioSection />
        <CreativeWorksSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
