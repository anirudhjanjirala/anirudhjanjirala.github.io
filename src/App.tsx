import { useCallback, useEffect, useState } from 'react';
import { SECTION_INDEX, SectionId } from './types/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useSymbioteScroll } from './hooks/useSymbioteScroll';
import {
  InteractiveParticleField,
  SymbioteSvgFilters,
  useMagneticHover,
} from './components/effects/MotionPrimitives';
import { CinematicCurtain, CinematicHUD } from './components/effects/CinematicStage';
import { VoidNavigation } from './components/layout/VoidNavigation';
import { CommandPalette } from './components/layout/CommandPalette';
import { AwakeningHero } from './components/sections/AwakeningHero';
import { IdentitySection } from './components/sections/IdentitySection';
import { WorksShowcase } from './components/sections/WorksShowcase';
import { LaboratorySection } from './components/sections/LaboratorySection';
import { ProcessSection } from './components/sections/ProcessSection';
import { HumanSection } from './components/sections/HumanSection';
import { ContactExitSection } from './components/sections/ContactExitSection';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('awakening');
  const reducedMotion = usePrefersReducedMotion();

  useSymbioteScroll(reducedMotion);
  useMagneticHover(reducedMotion);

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
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 },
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

      <CinematicCurtain />
      <CinematicHUD activeSection={activeSection} />
      <SymbioteSvgFilters />
      <InteractiveParticleField activeSection={activeSection} />

      <VoidNavigation activeSection={activeSection} onNavigate={navigateToSection} />
      <CommandPalette onNavigate={navigateToSection} />

      <main>
        <AwakeningHero
          onExploreWorks={() => navigateToSection('works')}
          onGoContact={() => navigateToSection('exit')}
        />
        <IdentitySection />
        <WorksShowcase />
        <LaboratorySection />
        <ProcessSection />
        <HumanSection />
      </main>

      <ContactExitSection />
    </div>
  );
}

export default App;
