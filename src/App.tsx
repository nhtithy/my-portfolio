import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import {
  JourneySection,
  WorkflowSection,
} from './components/EducationWorkflowSections';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { StatsSection } from './components/StatsSection';
import type { PortfolioProject } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <JourneySection />
        <WorkflowSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
