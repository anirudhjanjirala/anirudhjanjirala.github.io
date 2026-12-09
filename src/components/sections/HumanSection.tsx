import React from 'react';
import { motion } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const HumanSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="human"
      data-section-index="5"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#080908] text-[#FFF8E8] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 symbiote-grid-dark overflow-y-auto overflow-x-hidden no-scrollbar flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 items-center py-1">
        {/* Back Editorial Portrait Plane */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-start-1 md:col-span-6 md:row-start-1 relative"
        >
          <div className="relative w-full max-w-[170px] sm:max-w-[220px] md:max-w-[320px] lg:max-w-[400px] mx-auto md:mx-0 aspect-[4/5] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden comic-panel-dark bg-[#DFFF00] group">
            <img
              src="./anirudh-human.webp"
              alt="Anirudh Janjirala portrait"
              className="w-full h-full pt-3 px-2 object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Overlapping Contrast Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-start-6 md:col-span-7 md:row-start-1 md:-ml-4 relative z-10 rounded-[1.5rem] sm:rounded-[2rem] border-2 border-[#DFFF00] shadow-[5px_5px_0_#DFFF00] bg-[#080908] text-[#FFF8E8] p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4"
        >
          <div className="inline-block bg-[#DFFF00] text-[#080908] px-3 py-0.5 -rotate-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
            06 // HUMAN SIDE
          </div>

          <h2 data-magnetic className="font-comic-display tracking-wider uppercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#FFF8E8] leading-[0.98] cursor-default">
            A builder wired for{' '}
            <span className="inline-block bg-[#DFFF00] text-[#080908] px-2 -rotate-1">
              applied AI
            </span>{' '}
            &amp; relentless verification.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#FFF8E8]/80">
            <p>
              Computer Science &amp; Engineering graduate (2025) designing AI agents, LLM verification workflows, and reproducible 7-family AutoML pipelines where data integrity comes first.
            </p>
            <p>
              Contributing upstream PRs across Red Hat AAP, Intel OpenVINO GenAI, and Keras shaped how I audit complex systems — now shipping custom AI and full-stack software for freelance clients and teams.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-2.5 border-t border-white/15 font-mono text-[10px] sm:text-xs">
            <div className="rounded-xl border border-white/15 bg-[#111310] p-2 sm:p-3">
              <span className="block text-[8px] sm:text-[9px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Base
              </span>
              <span className="text-[#FFF8E8] font-bold mt-0.5 block leading-tight">{VOID_PROFILE.location}</span>
            </div>

            <div className="rounded-xl border border-white/15 bg-[#111310] p-2 sm:p-3">
              <span className="block text-[8px] sm:text-[9px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Specialty
              </span>
              <span className="text-[#DFFF00] font-bold mt-0.5 block leading-tight">AI · ML · Web</span>
            </div>

            <div className="rounded-xl border border-[#DFFF00]/45 bg-[#111310] p-2 sm:p-3">
              <span className="block text-[8px] sm:text-[9px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Status
              </span>
              <span className="text-[#DFFF00] font-bold mt-0.5 block leading-tight">Freelance Open</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
