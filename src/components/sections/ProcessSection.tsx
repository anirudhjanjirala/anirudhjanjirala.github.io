import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROCESS_PHASES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reducedMotion = usePrefersReducedMotion();

  const phase = PROCESS_PHASES[activeIndex] ?? PROCESS_PHASES[0];
  const pct = ((activeIndex + 1) / PROCESS_PHASES.length) * 100;

  const selectPhase = (idx: number) => {
    const wrapped = (idx + PROCESS_PHASES.length) % PROCESS_PHASES.length;
    setDir(wrapped >= activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  return (
    <section
      id="process"
      data-section-index="4"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#DFFF00] text-[#080908] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 symbiote-grid-acid overflow-y-auto overflow-x-hidden no-scrollbar flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto space-y-3.5 sm:space-y-5 my-auto py-1">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-2.5 border-b-2 border-[#080908]/20 pb-2.5"
        >
          <div>
            <div className="inline-block bg-[#080908] text-[#DFFF00] px-2.5 py-0.5 -rotate-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
              05 // PROCESS
            </div>
            <h2 className="font-comic-display tracking-wider uppercase text-2xl sm:text-4xl md:text-5xl text-[#080908] drop-shadow-[3px_3px_0_#FFF8E8] leading-none">
              From Idea to{' '}
              <span className="inline-block bg-[#080908] text-[#DFFF00] px-2 rotate-1">
                Deployed
              </span>{' '}
              Code.
            </h2>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#080908]/80 font-bold">
            STAGE {phase.step} / 07 · PIPELINE
          </span>
        </motion.div>

        {/* Connected Horizontal 7-Stage Pipeline Beam */}
        <div className="relative pt-1">
          <div className="hidden md:block absolute top-1/2 -translate-y-1/2 inset-x-4 h-1 bg-[#080908]/20 rounded-full overflow-hidden pointer-events-none">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-[#080908] transition-all duration-300"
            />
          </div>

          <div className="relative z-10 flex flex-wrap items-center md:justify-between gap-1.5 sm:gap-2">
            {PROCESS_PHASES.map((item, idx) => {
              const active = idx === activeIndex;
              const passed = idx <= activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  data-magnetic
                  data-cursor-label={item.step}
                  onClick={() => selectPhase(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-[#080908] text-[#DFFF00] border-[#080908] shadow-[3px_3px_0_#FFF8E8] scale-[1.03]'
                      : passed
                        ? 'bg-[#FFF8E8] text-[#080908] border-[#080908]'
                        : 'bg-[#DFFF00] text-[#080908]/75 border-[#080908]/35 hover:border-[#080908] hover:text-[#080908]'
                  }`}
                >
                  <span>{item.step}</span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centerpiece Interactive Stage Card */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-[3px] border-[#080908] shadow-[5px_5px_0_#FFF8E8] sm:shadow-[6px_6px_0_#FFF8E8] bg-[#080908] text-[#FFF8E8]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={phase.step}
              custom={dir}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: dir > 0 ? 40 : -40, scale: 0.98 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: dir > 0 ? -40 : 40, scale: 0.98 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-4 sm:p-6 md:p-8 min-h-[220px] sm:min-h-[260px] flex flex-col justify-between gap-4 sm:gap-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-4 bottom-2 font-comic-display text-[6.5rem] sm:text-[10rem] leading-none text-[#DFFF00]/[0.07]"
              >
                {phase.step}
              </span>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DFFF00] font-bold">
                  <span className="rounded-full bg-[#DFFF00] text-[#080908] px-2.5 py-0.5">
                    STEP {phase.step}
                  </span>
                  <span>// {phase.verb}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-magnetic
                    aria-label="Previous stage"
                    onClick={() => selectPhase(activeIndex - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFFF00]/45 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#DFFF00] hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    data-magnetic
                    aria-label="Next stage"
                    onClick={() => selectPhase(activeIndex + 1)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#DFFF00] text-[#080908] px-2.5 py-1 font-mono text-[10px] font-bold uppercase hover:bg-[#FFF8E8] transition-colors"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-end">
                <div className="md:col-span-5">
                  <h3 className="font-comic-display uppercase tracking-wider text-4xl sm:text-6xl md:text-7xl text-[#DFFF00] leading-none">
                    {phase.title}
                  </h3>
                </div>

                <div className="md:col-span-7">
                  <p className="text-xs sm:text-base md:text-lg leading-relaxed font-medium text-[#FFF8E8]/90">
                    {phase.description}
                  </p>
                </div>
              </div>

              {/* 7-Segment Clickable Progress Footer */}
              <div className="relative z-10 grid grid-cols-7 gap-1 sm:gap-1.5 pt-2.5 border-t border-white/15">
                {PROCESS_PHASES.map((seg, idx) => (
                  <button
                    key={seg.step}
                    type="button"
                    aria-label={`Jump to ${seg.title}`}
                    onClick={() => selectPhase(idx)}
                    className="group space-y-1 text-left focus:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-colors ${
                        idx <= activeIndex
                          ? 'bg-[#DFFF00]'
                          : 'bg-white/15 group-hover:bg-[#DFFF00]/50'
                      }`}
                    />
                    <span
                      className={`hidden md:block font-mono text-[9px] uppercase tracking-wider truncate ${
                        idx === activeIndex ? 'text-[#DFFF00] font-bold' : 'text-[#FFF8E8]/45'
                      }`}
                    >
                      {seg.step} · {seg.title}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
