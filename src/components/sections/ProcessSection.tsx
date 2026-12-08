import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_PHASES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top center',
      end: 'bottom center',
      onUpdate: (self) => {
        const nextIdx = Math.min(
          PROCESS_PHASES.length - 1,
          Math.floor(self.progress * PROCESS_PHASES.length),
        );
        setActiveIndex(nextIdx);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={containerRef}
      data-section-index="4"
      className="relative z-10 w-full px-6 md:px-14 py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-3 border-b border-[#eae6df]/12 pb-6">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6]">
            <span>05</span>
            <span className="h-px w-10 bg-[#8b5cf6]/50" />
            <span>THE PROCESS · METAMORPHOSIS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#eae6df]">
            FROM{' '}
            <span className="font-organic-serif font-medium text-[#8b5cf6]">Signal</span> TO{' '}
            WORKING CODE.
          </h2>
        </div>

        {/* Continuous Horizontal Sequence Strip Indicator */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
          {PROCESS_PHASES.map((phase, idx) => (
            <React.Fragment key={phase.step}>
              <button
                type="button"
                data-cursor="magnetic"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1 rounded-full border transition-colors ${
                  idx === activeIndex
                    ? 'bg-[#eae6df] text-[#050507] border-[#eae6df] font-medium'
                    : idx < activeIndex
                    ? 'border-[#8b5cf6]/50 text-[#eae6df]'
                    : 'border-[#eae6df]/15 text-[#9e9a92] hover:text-[#eae6df]'
                }`}
              >
                {phase.title}
              </button>
              {idx < PROCESS_PHASES.length - 1 && (
                <span className="text-[#9e9a92]/50 hidden sm:inline">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Seven Evolutionary Phases */}
        <div className="divide-y divide-[#eae6df]/10 border-t border-b border-[#eae6df]/10">
          {PROCESS_PHASES.map((phase, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={phase.step}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-opacity duration-300 ${
                  active ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                }`}
              >
                <div className="md:col-span-2 flex items-center gap-3 font-mono text-xs">
                  <span className={active ? 'text-[#c8ff00]' : 'text-[#9e9a92]'}>
                    {phase.step}
                  </span>
                  <span className="text-[#9e9a92] text-[10px] tracking-widest">
                    // {phase.verb}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#eae6df]">
                    {phase.title}
                  </h3>
                </div>

                <div className="md:col-span-6">
                  <p className="text-sm sm:text-base leading-relaxed text-[#eae6df]/85">
                    {phase.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
