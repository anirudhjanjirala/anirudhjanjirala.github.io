import { useCallback, useEffect, useState } from 'react';
import { ProjectWork, SECTION_INDEX, SectionId } from './types/portfolio';
import { LightMotionCanvas } from './components/void/LightMotionCanvas';
import { VoidNavigation } from './components/layout/VoidNavigation';
import { AwakeningHero } from './components/sections/AwakeningHero';
import { IdentitySection } from './components/sections/IdentitySection';
import { WorksShowcase } from './components/sections/WorksShowcase';
import { ProjectDetailModal } from './components/sections/ProjectDetailModal';
import { LaboratorySection } from './components/sections/LaboratorySection';
import { ProcessSection } from './components/sections/ProcessSection';
import { HumanSection } from './components/sections/HumanSection';
import { ContactExitSection } from './components/sections/ContactExitSection';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('awakening');
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenProject = useCallback((project: ProjectWork) => {
    setSelectedProject(project);
    window.history.pushState({ projectId: project.id }, '', `#work-${project.id}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#work-')) {
      window.history.back();
    }
  }, []);

  useEffect(() => {
    const elements = SECTION_INDEX.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        });
      },
      { threshold: 0.25 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
    if (id === 'exit') {
      window.setTimeout(() => {
        const input = document.getElementById('void-name') as HTMLInputElement | null;
        input?.focus({ preventScroll: true });
      }, 550);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f5f3ee] text-[#141413]">
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#141413] focus:text-white focus:font-mono focus:text-xs"
      >
        Skip to Works
      </a>

      <LightMotionCanvas />

      <VoidNavigation activeSection={activeSection} onNavigate={navigateToSection} />

      <main>
        <AwakeningHero
          onExploreWorks={() => navigateToSection('works')}
          onGoContact={() => navigateToSection('exit')}
        />
        <IdentitySection />
        <WorksShowcase onSelectProject={handleOpenProject} />
        <LaboratorySection />
        <ProcessSection />
        <HumanSection />
      </main>

      <ContactExitSection />

      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />
    </div>
  );
}

export default App;
