import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SECTION_INDEX, SectionId } from './types/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { SymbioteGooBridge, SymbioteSvgFilters, useMagneticHover } from './components/effects/MotionPrimitives';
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

function getInitialIndex(): number {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace(/^#/, '');
  const found = SECTION_INDEX.findIndex((s) => s.id === hash);
  return found >= 0 ? found : 0;
}

function canInnerScroll(target: EventTarget | null, deltaY: number): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const scroller = target.closest('[data-slide-scroll="true"]') as HTMLElement | null;
  if (!scroller) return false;
  if (scroller.scrollHeight <= scroller.clientHeight + 2) return false;
  if (deltaY > 0) {
    return scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2;
  }
  if (deltaY < 0) {
    return scroller.scrollTop > 2;
  }
  return false;
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    y: dir >= 0 ? '100%' : '-100%',
    scale: 0.9,
    rotateX: dir >= 0 ? 7 : -7,
    clipPath: dir >= 0 ? 'inset(14% 0% 0% 0%)' : 'inset(0% 0% 14% 0%)',
    opacity: 0.45,
    zIndex: 2,
  }),
  center: {
    y: '0%',
    scale: 1,
    rotateX: 0,
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    zIndex: 2,
  },
  exit: (dir: number) => ({
    y: dir >= 0 ? '-34%' : '34%',
    scale: 0.85,
    rotateX: dir >= 0 ? -7 : 7,
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 0.12,
    zIndex: 1,
  }),
};

export function App() {
  const [activeIndex, setActiveIndex] = useState<number>(getInitialIndex);
  const [direction, setDirection] = useState<number>(1);
  const reducedMotion = usePrefersReducedMotion();

  const lastTransitionRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number; target: EventTarget | null } | null>(null);

  const activeSection: SectionId = SECTION_INDEX[activeIndex]?.id ?? 'awakening';
  useMagneticHover(reducedMotion, activeSection);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SECTION_INDEX.length - 1, nextIdx));
      if (clamped === activeIndex) return;
      lastTransitionRef.current = performance.now();
      setDirection(clamped > activeIndex ? 1 : -1);
      setActiveIndex(clamped);

      const nextId = SECTION_INDEX[clamped].id;
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#${nextId}`);
      }
      if (nextId === 'exit') {
        window.setTimeout(() => {
          const input = document.getElementById('void-name') as HTMLInputElement | null;
          input?.focus({ preventScroll: true });
        }, 680);
      }
    },
    [activeIndex],
  );

  const navigateToSection = useCallback(
    (id: SectionId) => {
      const idx = SECTION_INDEX.findIndex((s) => s.id === id);
      if (idx >= 0) goToIndex(idx);
    },
    [goToIndex],
  );

  const stepSlide = useCallback(
    (delta: number) => {
      const now = performance.now();
      if (now - lastTransitionRef.current < 720) return;
      goToIndex(activeIndex + delta);
    },
    [activeIndex, goToIndex],
  );

  // Wheel, Touch Swipe & Keyboard Slide Navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      if (Math.abs(e.deltaY) < 18 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (canInnerScroll(e.target, e.deltaY)) return;
      stepSlide(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToIndex(SECTION_INDEX.length - 1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      touchStartRef.current = { x: t.clientX, y: t.clientY, target: e.target };
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start) return;
      if (document.querySelector('[role="dialog"]')) return;

      const t = e.changedTouches[0];
      if (!t) return;
      const dy = start.y - t.clientY;
      const dx = start.x - t.clientX;
      if (Math.abs(dy) < 42 || Math.abs(dy) <= Math.abs(dx) * 1.1) return;
      if (canInnerScroll(start.target, dy)) return;
      stepSlide(dy > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [stepSlide, goToIndex]);

  const renderSlide = (id: SectionId) => {
    switch (id) {
      case 'awakening':
        return (
          <AwakeningHero
            onExploreWorks={() => navigateToSection('works')}
            onGoContact={() => navigateToSection('exit')}
          />
        );
      case 'identity':
        return <IdentitySection />;
      case 'works':
        return <WorksShowcase />;
      case 'laboratory':
        return <LaboratorySection />;
      case 'process':
        return <ProcessSection />;
      case 'human':
        return <HumanSection />;
      case 'exit':
        return <ContactExitSection />;
    }
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#080908] text-[#080908]">
      <CinematicCurtain />
      <CinematicHUD
        activeSection={activeSection}
        activeIndex={activeIndex}
        totalSlides={SECTION_INDEX.length}
        onSelectSection={navigateToSection}
        onPrev={() => stepSlide(-1)}
        onNext={() => stepSlide(1)}
      />
      <SymbioteSvgFilters />
      <SymbioteGooBridge activeSection={activeSection} />

      <VoidNavigation activeSection={activeSection} onNavigate={navigateToSection} />
      <CommandPalette onNavigate={navigateToSection} />

      <main className="relative w-full h-full overflow-hidden [perspective:1600px]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={activeSection}
            custom={direction}
            variants={reducedMotion ? undefined : SLIDE_VARIANTS}
            initial={reducedMotion ? { opacity: 0 } : 'enter'}
            animate={reducedMotion ? { opacity: 1 } : 'center'}
            exit={reducedMotion ? { opacity: 0 } : 'exit'}
            transition={
              reducedMotion
                ? { duration: 0.2 }
                : { duration: 0.72, ease: [0.77, 0, 0.175, 1] }
            }
            className="absolute inset-0 w-full h-[100dvh] overflow-hidden will-change-transform origin-center"
          >
            {renderSlide(activeSection)}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
