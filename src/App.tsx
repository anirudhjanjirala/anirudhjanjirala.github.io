import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ProjectWork, SECTION_INDEX, SectionId } from './types/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useSymbioteScroll } from './hooks/useSymbioteScroll';
import { VoidNavigation } from './components/layout/VoidNavigation';
import { AwakeningHero } from './components/sections/AwakeningHero';
import { IdentitySection } from './components/sections/IdentitySection';
import { WorksShowcase } from './components/sections/WorksShowcase';
import { LaboratorySection } from './components/sections/LaboratorySection';
import { ProcessSection } from './components/sections/ProcessSection';
import { HumanSection } from './components/sections/HumanSection';
import { ContactExitSection } from './components/sections/ContactExitSection';

const SymbioteOrganismEngine = lazy(() =>
  import('./components/symbiote/SymbioteOrganismEngine').then((m) => ({
    default: m.SymbioteOrganismEngine,
  })),
);
const SymbioteCursor = lazy(() =>
  import('./components/symbiote/SymbioteCursor').then((m) => ({
    default: m.SymbioteCursor,
  })),
);
const ProjectDetailModal = lazy(() =>
  import('./components/sections/ProjectDetailModal').then((m) => ({
    default: m.ProjectDetailModal,
  })),
);

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('awakening');
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useSymbioteScroll(reducedMotion);

  const activeSectionIndex = Math.max(
    0,
    SECTION_INDEX.findIndex((s) => s.id === activeSection),
  );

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

    if (window.__symbioteLenis) {
      window.__symbioteLenis.scrollTo(target, { duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(id);

    if (id === 'exit') {
      window.setTimeout(() => {
        const input = document.getElementById('void-name') as HTMLInputElement | null;
        input?.focus({ preventScroll: true });
      }, 650);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#DFFF00] text-[#080908]">
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#080908] focus:text-[#DFFF00] focus:font-mono focus:text-xs focus:border focus:border-[#DFFF00]"
      >
        Skip to Works
      </a>

      {/* Living WebGL + Tendril Symbiote Layer */}
      <Suspense fallback={null}>
        <SymbioteOrganismEngine activeSectionIndex={activeSectionIndex} />
      </Suspense>

      {/* Custom Elastic Symbiote Cursor (Desktop Only) */}
      <Suspense fallback={null}>
        <SymbioteCursor />
      </Suspense>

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

      <Suspense fallback={null}>
        <ProjectDetailModal
          project={selectedProject}
          onClose={handleCloseProject}
          onSelectProject={handleOpenProject}
        />
      </Suspense>
    </div>
  );
}

export default App;
