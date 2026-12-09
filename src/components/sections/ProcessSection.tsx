import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_PHASES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.52'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0, 1]);

  return (
    <section
      id="process"
      data-section-index="4"
      className="relative z-20 w-full bg-[#DFFF00] text-[#080908] pt-24 pb-24 sm:pt-28 sm:pb-28 px-5 sm:px-8 md:px-14 border-t-2 border-[#080908] symbiote-grid-acid overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#080908]/20 pb-6">
          <div className="space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#080908]/75">
              05 // PROCESS
            </div>
            <h2 className="font-display font-extrabold tracking-tight uppercase text-3xl sm:text-5xl text-[#080908]">
              From Idea to Deployed Code.
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#080908]/75 font-bold">
            7-STAGE PIPELINE
          </span>
        </div>

        {/* Interactive Sequence Tabs */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          {PROCESS_PHASES.map((phase, idx) => (
            <React.Fragment key={phase.step}>
              <button
                type="button"
                data-cursor-label={phase.step}
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full border-2 font-bold transition-colors ${
                  idx === activeIndex
                    ? 'bg-[#080908] text-[#DFFF00] border-[#080908]'
                    : 'bg-transparent border-[#080908]/25 text-[#080908] hover:border-[#080908]'
                }`}
              >
                {phase.step} · {phase.title}
              </button>
              {idx < PROCESS_PHASES.length - 1 && (
                <span className="text-[#080908]/60 font-bold hidden sm:inline">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Scroll-Driven Spine & High-Contrast Phases */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-1 rounded-full bg-[#080908]/20 overflow-hidden">
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="w-full h-full bg-[#080908] origin-top"
            />
          </div>

          <div className="divide-y-2 divide-[#080908]/15 border-t-2 border-b-2 border-[#080908]/20">
            {PROCESS_PHASES.map((phase, idx) => {
              const active = idx === activeIndex;
              return (
                <motion.div
                  key={phase.step}
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor-label={phase.title}
                  className={`relative cursor-pointer py-5 sm:py-6 px-5 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline transition-colors ${
                    active ? 'bg-[#080908] text-[#FFF8E8]' : 'hover:bg-[#080908]/5'
                  }`}
                >
                  <span
                    className={`absolute -left-[25px] sm:-left-[37px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#080908] transition-colors ${
                      active ? 'bg-[#FF5A1F]' : 'bg-[#DFFF00]'
                    }`}
                  />

                  <div className="md:col-span-3 flex items-center gap-3 font-mono text-xs">
                    <span className={active ? 'font-bold text-[#DFFF00]' : 'font-bold text-[#080908]'}>
                      {phase.step}
                    </span>
                    <span className={active ? 'text-[#FFF8E8]/60 text-[10px] tracking-widest' : 'text-[#080908]/60 text-[10px] tracking-widest font-semibold'}>
                      // {phase.verb}
                    </span>
                  </div>

                  <div className="md:col-span-3">
                    <h3 className={`font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight ${active ? 'text-[#DFFF00]' : 'text-[#080908]'}`}>
                      {phase.title}
                    </h3>
                  </div>

                  <div className="md:col-span-6">
                    <p className={`text-sm sm:text-base leading-relaxed font-medium ${active ? 'text-[#FFF8E8]/85' : 'text-[#080908]/85'}`}>
                      {phase.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
