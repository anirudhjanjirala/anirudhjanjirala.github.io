import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const IdentitySection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const noParallax = reducedMotion || isMobile;
  const avatarY = useTransform(scrollYProgress, [0, 1], noParallax ? [0, 0] : [44, -44]);
  const copyY = useTransform(scrollYProgress, [0, 1], noParallax ? [0, 0] : [-20, 20]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], noParallax ? [0, 0] : [-25, 35]);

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
      ref={secRef}
      data-section-index="1"
      className="relative z-20 w-full bg-[#080908] text-[#FFF8E8] pt-24 pb-24 px-5 sm:px-8 md:px-14 symbiote-grid-dark overflow-x-clip"
    >
      {/* Liquid Transition Crest from Acid Yellow into Void Black */}
      <div className="pointer-events-none absolute -top-px inset-x-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14 fill-[#DFFF00]">
          <path d="M0,0 L1440,0 L1440,20 C1240,60 1020,8 820,38 C600,66 400,10 180,44 C90,56 30,28 0,14 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
        {/* Left Editorial Identity */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7 space-y-7 will-change-transform">
          <div className="inline-block bg-[#DFFF00] text-[#080908] px-3 py-1 -rotate-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
            02 // IDENTITY
          </div>

          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 230, damping: 18 }}
            className="font-comic-display tracking-wider text-[#FFF8E8] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.8rem)]"
          >
            CURIOUS ABOUT HOW{' '}
            <span className="inline-block bg-[#DFFF00] text-[#080908] px-2 -rotate-1">
              INTELLIGENCE
            </span>{' '}
            SURVIVES PRODUCTION.
          </motion.h2>

          <p className="text-base sm:text-lg text-[#FFF8E8]/80 leading-relaxed max-w-2xl">
            I engineer systems where real data integrity, ML reproducibility, and tactile interfaces fuse together — backed directly by open-source code you can verify commit by commit.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl bg-[#111310] border border-white/15 p-5 space-y-2 hover:border-[#DFFF00] transition-colors">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFFF00]">
                01 // FOUNDATION
              </p>
              <p className="text-sm leading-relaxed text-[#FFF8E8]/80">
                {VOID_PROFILE.education}. Built around leak-free chronological holdouts, AutoML benchmarking, and deterministic validation.
              </p>
            </div>

            <div className="rounded-2xl bg-[#111310] border border-white/15 p-5 space-y-2 hover:border-[#DFFF00] transition-colors">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFFF00]">
                02 // EXECUTION
              </p>
              <p className="text-sm leading-relaxed text-[#FFF8E8]/80">
                Upstream PR fixes merged across Intel OpenVINO GenAI (#5081), Keras ops.rearrange (#24409), and Red Hat AAP (#390–#392), plus freelance builds.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Portrait with Clean Acid Yellow Frame */}
        <div className="lg:col-span-5 flex justify-center [perspective:1100px]">
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY }}
            className="group relative w-full max-w-[390px] will-change-transform"
          >
            <motion.svg
              aria-hidden="true"
              style={{ rotate: ringRotate }}
              viewBox="0 0 200 200"
              className="pointer-events-none hidden sm:block absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)]"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="#DFFF00"
                strokeWidth="1"
                strokeDasharray="10 10"
                strokeOpacity="0.4"
              />
            </motion.svg>

            <div className="relative rounded-[2rem] bg-[#DFFF00] border-2 border-[#DFFF00] pt-6 px-4 overflow-hidden">
              <motion.div style={{ y: avatarY }} className="will-change-transform">
                <img
                  src="./anirudh-avatar.png"
                  alt="Anirudh Janjirala stylized character portrait"
                  className="w-full h-auto max-h-[440px] object-contain mx-auto block select-none group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
