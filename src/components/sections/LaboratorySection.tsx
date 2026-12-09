import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LAB_DISCIPLINES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const MARQUEE_TAGS = [
  'OpenAI / Gemini APIs',
  'LangChain & RAG',
  'OpenVINO GenAI C++',
  'Keras Tensor Ops',
  'AutoML (7 Families)',
  'Next.js 16 + React 19',
  'FastAPI + Polars',
  'Three.js + GSAP',
  'SQLite / MySQL',
];

export const LaboratorySection: React.FC = () => {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const activeItem = LAB_DISCIPLINES[focusedIndex] ?? LAB_DISCIPLINES[0];
  const isAiCore = activeItem.id === 'genai' || activeItem.id === 'ai-ml';

  return (
    <section
      id="laboratory"
      data-section-index="3"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#080908] text-[#FFF8E8] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 symbiote-grid-dark overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col justify-center"
    >
      <div className="max-w-6xl w-full mx-auto my-auto space-y-3 sm:space-y-4 py-1">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-2.5 border-b border-white/15 pb-2.5"
        >
          <div>
            <div className="inline-block bg-[#DFFF00] text-[#080908] px-2.5 py-0.5 -rotate-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
              04 // LABORATORY
            </div>
            <h2 className="font-comic-display tracking-wider uppercase text-2xl sm:text-4xl md:text-5xl text-[#FFF8E8] leading-none">
              Technical{' '}
              <span className="inline-block bg-[#DFFF00] text-[#080908] px-2 rotate-1">
                Capabilities
              </span>
            </h2>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFFF00]/80">
            VERIFIED STACK · 06 NODES ACTIVE
          </span>
        </motion.div>

        {/* Interactive Master-Detail Blueprint Console (Tablet & PC 2-column, Mobile stacked) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-5 items-stretch">
          {/* Left Column: 6-Node Selector List (2-col grid on mobile, vertical menu on tablet/PC) */}
          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-1.5 sm:gap-2">
            {LAB_DISCIPLINES.map((item, idx) => {
              const active = idx === focusedIndex;
              const nodeAi = item.id === 'genai' || item.id === 'ai-ml';

              return (
                <button
                  key={item.id}
                  type="button"
                  data-magnetic
                  onClick={() => setFocusedIndex(idx)}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  data-cursor-label={item.num}
                  className={`shrink-0 md:shrink group relative flex items-center justify-between gap-2.5 rounded-xl sm:rounded-2xl border-2 px-3 py-2 md:px-4 md:py-2.5 text-left transition-all ${
                    active
                      ? 'bg-[#DFFF00] text-[#080908] border-[#DFFF00] shadow-[3px_3px_0_#FFF8E8]'
                      : 'bg-[#111310] text-[#FFF8E8] border-white/15 hover:border-[#DFFF00]/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] font-bold ${
                        active ? 'text-[#080908]' : 'text-[#DFFF00]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-display font-extrabold text-[11px] sm:text-xs md:text-sm uppercase tracking-tight truncate">
                      {item.category}
                    </span>
                  </div>

                  {nodeAi && (
                    <span
                      className={`hidden md:inline-block shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                        active
                          ? 'bg-[#080908] text-[#DFFF00]'
                          : 'bg-[#DFFF00]/15 text-[#DFFF00] border border-[#DFFF00]/40'
                      }`}
                    >
                      AI CORE
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Blueprint Inspector Panel */}
          <div className="md:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full rounded-2xl sm:rounded-3xl border-2 border-[#DFFF00] shadow-[5px_5px_0_#DFFF00] bg-[#111310] p-4 sm:p-6 flex flex-col justify-between gap-3.5 overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-2 -top-4 font-comic-display text-[6rem] sm:text-[8.5rem] leading-none text-[#DFFF00]/[0.07]"
                >
                  {activeItem.num}
                </span>

                <div className="relative z-10 space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#DFFF00] text-[#080908] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                      NODE {activeItem.num}
                    </span>
                    {isAiCore && (
                      <span className="rounded-full border border-[#DFFF00] text-[#DFFF00] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                        AI CORE
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#DFFF00]">
                      {activeItem.category}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm md:text-base leading-relaxed text-[#FFF8E8]/85">
                      {activeItem.essence}
                    </p>
                  </div>

                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#FFF8E8]/50 mb-1.5">
                      ACTIVE MODULES &amp; TOOLING
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeItem.tokens.map((token) => (
                        <span
                          key={token}
                          className="px-2.5 py-0.5 rounded-full border border-[#DFFF00]/45 bg-[#080908] font-mono text-[10px] sm:text-[11px] font-medium text-[#DFFF00]"
                        >
                          {token}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <p className="text-[11px] sm:text-xs leading-relaxed text-[#FFF8E8]/75 max-w-lg">
                    <strong className="text-[#DFFF00] font-mono uppercase text-[10px] tracking-wider mr-1.5">
                      PROOF:
                    </strong>
                    {activeItem.proofNote}
                  </p>

                  {activeItem.proofUrl && (
                    <a
                      href={activeItem.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      data-cursor-label="VERIFY"
                      className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#DFFF00] text-[#080908] px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#FFF8E8] transition-colors"
                    >
                      <span>Verify on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Bottom Telemetry Marquee Strip */}
        <div className="w-full rounded-full border border-white/15 bg-[#111310] py-1.5 overflow-hidden select-none">
          <div className="flex w-max whitespace-nowrap animate-cinema-marquee font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFFF00]/80">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
              <span key={`${tag}-${i}`} className="px-4">
                {tag} ·
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
