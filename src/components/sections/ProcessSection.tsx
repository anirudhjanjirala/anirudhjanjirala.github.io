import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_PHASES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="process"
      data-section-index="4"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="space-y-3 border-b border-black/10 pb-6">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>05</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>THE PROCESS · WORKFLOW</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413]">
            From{' '}
            <span className="font-organic-serif font-medium text-[#e13c14]">Idea</span> to{' '}
            Verified Code.
          </h2>
        </div>

        {/* Interactive Sequence Tabs */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          {PROCESS_PHASES.map((phase, idx) => (
            <React.Fragment key={phase.step}>
              <motion.button
                type="button"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                  idx === activeIndex
                    ? 'bg-[#141413] text-[#f5f3ee] border-[#141413] font-medium'
                    : 'bg-white border-black/12 text-[#57534e] hover:text-[#141413] hover:border-black/30'
                }`}
              >
                {phase.step} · {phase.title}
              </motion.button>
              {idx < PROCESS_PHASES.length - 1 && (
                <span className="text-[#a8a29e] hidden sm:inline">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {PROCESS_PHASES.map((phase, idx) => {
            const active = idx === activeIndex;
            return (
              <motion.div
                key={phase.step}
                initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline transition-all duration-300 px-3 rounded-xl ${
                  active ? 'bg-white shadow-sm translate-x-1' : 'opacity-70 hover:opacity-100 hover:translate-x-1'
                }`}
              >
                <div className="md:col-span-3 flex items-center gap-3 font-mono text-xs">
                  <span className={active ? 'text-[#e13c14] font-semibold' : 'text-[#78716c]'}>
                    {phase.step}
                  </span>
                  <span className="text-[#78716c] text-[10px] tracking-widest">
                    // {phase.verb}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141413]">
                    {phase.title}
                  </h3>
                </div>

                <div className="md:col-span-6">
                  <p className="text-sm sm:text-base leading-relaxed text-[#44403c]">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
