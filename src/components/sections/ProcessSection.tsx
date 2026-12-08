import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_PHASES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const secRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.58'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0, 1]);

  return (
    <section
      id="process"
      ref={secRef}
      data-section-index="4"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
              <span>05</span>
              <span className="h-px w-8 bg-[#e13c14]/50" />
              <span>THE PROCESS · WORKFLOW</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413]">
              From{' '}
              <span className="font-organic-serif font-medium text-[#e13c14]">Idea</span> to{' '}
              Freelance Delivery.
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716c]">
            VERIFIED AI &amp; WEB LIFECYCLE
          </span>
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

        {/* Scroll-Driven Timeline Spine + Animated Phase List */}
        <div ref={timelineRef} className="relative pl-5 sm:pl-8">
          {/* Vertical Spine Track */}
          <div className="absolute left-1.5 sm:left-2.5 top-2 bottom-2 w-[2px] rounded-full bg-black/8 overflow-hidden">
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="w-full h-full bg-[#e13c14] origin-top"
            />
          </div>

          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {PROCESS_PHASES.map((phase, idx) => {
              const active = idx === activeIndex;
              return (
                <motion.div
                  key={phase.step}
                  initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.42, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative cursor-pointer py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline transition-colors duration-300 px-4 rounded-xl ${
                    active ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="processActiveCard"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-white border border-black/8 shadow-[0_10px_28px_rgba(20,20,19,0.05)]"
                    />
                  )}

                  {/* Spine Node Indicator */}
                  <span
                    className={`absolute -left-[22px] sm:-left-[29px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 ${
                      active
                        ? 'bg-[#e13c14] border-[#f5f3ee] scale-125'
                        : 'bg-[#f5f3ee] border-black/25'
                    }`}
                  />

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
      </div>
    </section>
  );
};
