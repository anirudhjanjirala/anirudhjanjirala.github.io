import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface AwakeningHeroProps {
  onEnterOrganism: () => void;
}

export const AwakeningHero: React.FC<AwakeningHeroProps> = ({ onEnterOrganism }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<'seed' | 'awake'>(reducedMotion ? 'awake' : 'seed');

  useEffect(() => {
    if (reducedMotion) {
      setStage('awake');
      return;
    }
    const t = window.setTimeout(() => setStage('awake'), 420);
    return () => window.clearTimeout(t);
  }, [reducedMotion]);

  return (
    <section
      id="awakening"
      data-section-index="0"
      className="relative z-10 min-h-screen w-full flex flex-col justify-between px-6 md:px-14 pt-24 pb-10 overflow-hidden"
    >
      {/* Top Specimen Coordinates (asymmetrical, avoids centered Framer look) */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: stage === 'awake' ? 1 : 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eae6df]/10 pb-5"
      >
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9a92]">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#c8ff00] animate-pulse" />
          <span className="text-[#eae6df]">{VOID_PROFILE.availability}</span>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9a92]">
          ORGANISM 01 · HYDERABAD, IN
        </div>
      </motion.div>

      {/* Center Experimental Typography Awakening */}
      <div className="my-auto py-12 md:py-16">
        {/* Expanding Organic Seed Line before mask reveals */}
        <motion.div
          initial={reducedMotion ? false : { scaleX: 0.02, opacity: 0.9 }}
          animate={{ scaleX: 1, opacity: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-full origin-left bg-gradient-to-r from-[#8b5cf6] via-[#eae6df]/40 to-transparent mb-8"
        />

        <div className="overflow-hidden">
          <motion.h1
            initial={reducedMotion ? false : { clipPath: 'inset(100% 0% 0% 0%)', y: 40 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display-stretch text-[14vw] sm:text-[12vw] lg:text-[9.8vw] font-extrabold uppercase text-[#eae6df] select-none"
          >
            ANIRUDH
          </motion.h1>
        </div>

        <div className="overflow-hidden -mt-2 md:-mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={reducedMotion ? false : { clipPath: 'inset(100% 0% 0% 0%)', y: 40 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
            transition={{ duration: 1.0, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="font-organic-serif text-[13vw] sm:text-[10vw] lg:text-[7.4vw] font-medium text-[#8b5cf6] leading-[0.88] pr-4"
          >
            Janjirala.
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
            className="max-w-md space-y-3 border-l border-[#eae6df]/20 pl-5"
          >
            <p className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-[#eae6df] leading-snug">
              I DON&apos;T JUST WRITE SOFTWARE.
              <br />
              <span className="text-[#9e9a92]">I ENGINEER SYSTEMS THAT COME ALIVE.</span>
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#9e9a92] leading-relaxed">
              AI &amp; Full-Stack Engineer building machine learning pipelines, autonomous software experiments, and fluid WebGL experiences.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Scroll Invitation */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="flex flex-wrap items-end justify-between gap-6 pt-6"
      >
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9a92] max-w-xs">
          MOVE CURSOR OR SCROLL TO STIR THE VOID FIELD
        </div>

        <button
          type="button"
          data-cursor="magnetic"
          onClick={onEnterOrganism}
          className="group inline-flex items-center gap-3 rounded-full border border-[#eae6df]/25 bg-[#0b0c10]/80 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6df] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
        >
          <span>ENTER THE ORGANISM</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};
