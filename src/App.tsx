import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectWork, SECTION_INDEX, SectionId } from './types/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { SymbioteCanvas } from './components/void/SymbioteCanvas';
import { LivingCursor } from './components/void/LivingCursor';
import { EdgeTendrils } from './components/void/EdgeTendrils';
import { VoidNavigation } from './components/layout/VoidNavigation';
import { AwakeningHero } from './components/sections/AwakeningHero';
import { IdentitySection } from './components/sections/IdentitySection';
import { WorksShowcase } from './components/sections/WorksShowcase';
import { ProjectDetailModal } from './components/sections/ProjectDetailModal';
import { LaboratorySection } from './components/sections/LaboratorySection';
import { ProcessSection } from './components/sections/ProcessSection';
import { HumanSection } from './components/sections/HumanSection';
import { ContactExitSection } from './components/sections/ContactExitSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState<SectionId>('awakening');
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);

  // Synced Lenis smooth scroll + GSAP ScrollTrigger lifecycle
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      scrollProgressRef.current = e.progress || 0;
      scrollVelocityRef.current = e.velocity || 0;
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause scroll while immersive project dossier is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) lenis.stop();
    else lenis.start();
  }, [selectedProject]);

  // Browser back/forward navigation support for project dossiers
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

  // Track active section across viewport for Symbiote DNA shifts & HUD index
  useEffect(() => {
    const elements = SECTION_INDEX.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            const idx = Number((entry.target as HTMLElement).dataset.sectionIndex || 0);
            setActiveSection(id);
            setActiveSectionIndex(idx);
          }
        });
      },
      { threshold: 0.32 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#eae6df]">
      {/* Accessible Skip Link */}
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#c8ff00] focus:text-[#050507] focus:font-mono focus:text-xs"
      >
        Skip to Works
      </a>

      {/* Living Organic Interaction Engines */}
      <SymbioteCanvas
        activeSectionIndex={activeSectionIndex}
        scrollVelocityRef={scrollVelocityRef}
        scrollProgressRef={scrollProgressRef}
      />
      <EdgeTendrils />
      <LivingCursor />

      {/* Minimal Unconventional Index Navigation */}
      <VoidNavigation activeSection={activeSection} onNavigate={navigateToSection} />

      {/* 7-Section Living Story Progression */}
      <main>
        <AwakeningHero onEnterOrganism={() => navigateToSection('identity')} />
        <IdentitySection />
        <WorksShowcase onSelectProject={handleOpenProject} />
        <LaboratorySection />
        <ProcessSection />
        <HumanSection />
      </main>

      <ContactExitSection />

      {/* Liquid-Reveal Interactive Project Dossier Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />
    </div>
  );
}

export default App;
