import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const IdentitySection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 170, damping: 20 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], reducedMotion ? [0, 0] : [-8, 8]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], reducedMotion ? [0, 0] : [8, -8]), spring);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="identity"
      data-section-index="1"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#080908] text-[#FFF8E8] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 symbiote-grid-dark overflow-y-auto overflow-x-hidden no-scrollbar flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 md:gap-8 items-center py-1">
        {/* Left Editorial Identity */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 space-y-3 sm:space-y-4"
        >
          <div className="inline-block bg-[#DFFF00] text-[#080908] px-3 py-0.5 -rotate-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
            02 // IDENTITY
          </div>

          <h2 data-magnetic className="font-comic-display tracking-wider text-[#FFF8E8] leading-[0.94] text-[clamp(1.85rem,4.6vw,4.2rem)] cursor-default">
            CURIOUS ABOUT HOW{' '}
            <span className="inline-block bg-[#DFFF00] text-[#080908] px-2 -rotate-1">
              INTELLIGENCE
            </span>{' '}
            SURVIVES PRODUCTION.
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#FFF8E8]/80 leading-relaxed max-w-2xl">
            I engineer systems where real data integrity, ML reproducibility, and tactile interfaces fuse together — backed directly by open-source code you can verify commit by commit.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-0.5">
            <div className="rounded-xl sm:rounded-2xl bg-[#111310] border-2 border-white/15 p-3 sm:p-4 space-y-1 hover:border-[#DFFF00] transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFFF00]">
                01 // FOUNDATION
              </p>
              <p className="text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#FFF8E8]/80">
                {VOID_PROFILE.education}. Built around leak-free chronological holdouts, AutoML benchmarking, and deterministic validation.
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl bg-[#111310] border-2 border-white/15 p-3 sm:p-4 space-y-1 hover:border-[#DFFF00] transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFFF00]">
                02 // EXECUTION
              </p>
              <p className="text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#FFF8E8]/80">
                Upstream PR fixes merged across Intel OpenVINO GenAI (#5081), Keras ops.rearrange (#24409), and Red Hat AAP (#390–#392), plus freelance builds.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Portrait with Clean Acid Yellow Frame */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.22 }}
          className="md:col-span-5 flex justify-center md:justify-start [perspective:1100px]"
        >
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY }}
            className="group relative w-full max-w-[145px] sm:max-w-[210px] md:max-w-[290px] lg:max-w-[350px] will-change-transform"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="pointer-events-none hidden md:block absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] animate-[spin_28s_linear_infinite]"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="#DFFF00"
                strokeWidth="1"
                strokeDasharray="10 10"
                strokeOpacity="0.35"
              />
            </svg>

            <div className="relative rounded-[1.5rem] sm:rounded-[1.75rem] bg-[#DFFF00] border-2 border-[#DFFF00] shadow-[5px_5px_0_#FFF8E8] pt-3 px-2.5 overflow-hidden">
              <img
                src="./anirudh-avatar.png"
                alt="Anirudh Janjirala stylized character portrait"
                className="w-full h-auto max-h-[135px] sm:max-h-[200px] md:max-h-[300px] lg:max-h-[380px] object-contain mx-auto block select-none group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
