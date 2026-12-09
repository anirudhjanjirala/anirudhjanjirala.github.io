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
      className="relative w-full h-full bg-[#080908] text-[#FFF8E8] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-16 lg:pr-20 symbiote-grid-dark overflow-y-auto overflow-x-hidden no-scrollbar flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-stretch py-1">
        {/* Left Editorial Portrait Plane — Matches Right Card Height */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex justify-center md:justify-stretch"
        >
          <div className="relative w-full max-w-[230px] sm:max-w-[270px] md:max-w-none md:h-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border-2 border-[#DFFF00] bg-[#DFFF00] flex items-end justify-center pt-4 px-3 group">
            <img
              src="./anirudh-human.webp"
              alt="Anirudh Janjirala portrait"
              className="w-full h-full max-h-[250px] sm:max-h-[300px] md:max-h-[390px] object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>

        {/* Right Contrast Card — Clean Uniform Border & Equal Height */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 relative z-10 rounded-[1.5rem] sm:rounded-[2rem] border-2 border-[#DFFF00] bg-[#080908] text-[#FFF8E8] p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-4"
        >
          <div className="inline-block bg-[#DFFF00] text-[#080908] px-3 py-0.5 -rotate-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
            06 // HUMAN SIDE
          </div>

          <h2 className="font-comic-display tracking-wider uppercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#FFF8E8] leading-[0.98]">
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
