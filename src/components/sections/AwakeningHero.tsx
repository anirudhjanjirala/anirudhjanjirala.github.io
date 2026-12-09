import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function getHyderabadTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

interface AwakeningHeroProps {
  onExploreWorks: () => void;
  onGoContact?: () => void;
}

export const AwakeningHero: React.FC<AwakeningHeroProps> = ({ onExploreWorks }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [istTime, setIstTime] = useState(getHyderabadTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getHyderabadTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="awakening"
      data-section-index="0"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#DFFF00] text-[#080908] symbiote-grid-acid pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 flex flex-col justify-center overflow-y-auto overflow-x-hidden no-scrollbar [perspective:1200px]"
    >
      {/* Giant Background Watermark */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display font-extrabold uppercase text-[clamp(4.5rem,15vw,13rem)] leading-none text-[#080908]/[0.05] z-10"
      >
        AI ENGINEER · FULL-STACK ARCHITECT · OPEN FOR FREELANCE ·
      </motion.div>

      {/* Tight Balanced Stage: Left Typography + Right GIF */}
      <div className="relative z-20 max-w-6xl w-full mx-auto my-auto grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-6 items-center py-1">
        <div className="md:col-span-7 space-y-2.5 sm:space-y-3.5 text-center md:text-left">
          <motion.div
            initial={reducedMotion ? false : { scale: 0.85, rotate: -2, opacity: 0 }}
            animate={{ scale: 1, rotate: -1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.12 }}
            className="inline-block bg-[#080908] text-[#DFFF00] border-2 border-[#080908] px-3 py-1 shadow-[4px_4px_0_#FFF8E8] font-mono text-[9px] sm:text-[10px] md:text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            AI &amp; FULL-STACK ENGINEER · OPEN FOR FREELANCE
          </motion.div>

          <h1 className="font-comic-display uppercase tracking-wider leading-[0.86] text-[#080908] text-[clamp(2.35rem,7vw,6.8rem)]">
            <motion.span
              initial={reducedMotion ? false : { scale: 0.82, rotate: -3, y: 24, opacity: 0 }}
              animate={{ scale: 1, rotate: -1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.18 }}
              className="block drop-shadow-[4px_4px_0_#FFF8E8]"
            >
              ANIRUDH
            </motion.span>
            <motion.span
              initial={reducedMotion ? false : { scale: 0.82, rotate: 2, y: 28, opacity: 0 }}
              animate={{ scale: 1, rotate: 0.5, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 230, damping: 18, delay: 0.24 }}
              className="block mt-1 drop-shadow-[4px_4px_0_#FFF8E8]"
            >
              JANJIRALA.
            </motion.span>
          </h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.28 }}
            className="space-y-2.5 sm:space-y-3"
          >
            <div className="relative inline-block comic-panel bg-[#FFF8E8] text-[#080908] rounded-xl sm:rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 -rotate-[0.5deg] max-w-full sm:max-w-lg">
              <p className="font-display text-xs sm:text-base md:text-lg lg:text-xl font-extrabold uppercase tracking-tight leading-[1.3]">
                &ldquo;I build intelligent things that{' '}
                <span className="inline-block bg-[#080908] text-[#DFFF00] px-1.5 py-0.5 rotate-1 whitespace-nowrap">
                  come alive.
                </span>
                &rdquo;
              </p>
              <span
                aria-hidden="true"
                className="hidden md:block absolute -bottom-2 left-8 w-3.5 h-3.5 bg-[#FFF8E8] border-r-[3px] border-b-[3px] border-[#080908] rotate-45"
              />
            </div>

            <p className="text-[11px] sm:text-xs md:text-sm lg:text-base text-[#080908]/90 font-semibold leading-relaxed max-w-lg mx-auto md:mx-0">
              Production AI systems, 7-family AutoML pipelines, multi-asset Next.js + FastAPI architectures, and upstream PRs across Intel OpenVINO GenAI, Keras, and Red Hat AAP.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-1">
              <button
                type="button"
                data-magnetic
                data-cursor-label="WORKS"
                onClick={onExploreWorks}
                className="group inline-flex items-center gap-2 rounded-full bg-[#080908] text-[#DFFF00] border-2 border-[#080908] shadow-[4px_4px_0_#FFF8E8] px-5 py-2.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#FFF8E8] hover:text-[#080908] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <span className="hidden md:inline-block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#080908]/80">
                {VOID_PROFILE.location}
                {istTime ? ` · ${istTime} IST` : ''} · B.Tech CSE (2025)
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 24, rotate: 2 }}
          animate={
            reducedMotion
              ? { opacity: 1, scale: 1, y: 0, rotate: 0 }
              : {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: [0, -7, 0],
                }
          }
          transition={
            reducedMotion
              ? { duration: 0.25 }
              : {
                  opacity: { duration: 0.45, delay: 0.2 },
                  scale: { type: 'spring', stiffness: 210, damping: 18, delay: 0.2 },
                  rotate: { type: 'spring', stiffness: 210, damping: 18, delay: 0.2 },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                }
          }
          className="md:col-span-5 flex justify-center md:justify-start"
        >
          <div className="group w-full max-w-[225px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[360px] rounded-[1.5rem] sm:rounded-[1.75rem] comic-panel bg-[#DFFF00] overflow-hidden">
            <img
              src="./hero-visual.gif"
              alt="Anirudh Janjirala"
              className="w-full h-auto max-h-[225px] sm:max-h-[250px] md:max-h-[340px] lg:max-h-[420px] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
