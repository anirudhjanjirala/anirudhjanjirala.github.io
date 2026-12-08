import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const IdentitySection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const avatarY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [48, -48]);
  const copyY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-22, 22]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-25, 35]);
  const badgeY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [26, -34]);

  // Interactive 3D tilt on avatar container
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 20, mass: 0.5 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], reducedMotion ? [0, 0] : [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], reducedMotion ? [0, 0] : [8, -8]), springConfig);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="identity"
      ref={secRef}
      data-section-index="1"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy with Soft Depth Motion */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7 space-y-7 will-change-transform">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>02</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>THE IDENTITY · AI &amp; FULL-STACK</span>
          </div>

          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.06]"
          >
            Engineering real{' '}
            <span className="font-organic-serif font-medium text-[#e13c14] text-[1.12em]">
              intelligence
            </span>{' '}
            across LLMs, ML pipelines &amp; freelance web systems.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-black/10">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="rounded-2xl p-4 -m-2 bg-white/40 hover:bg-white border border-transparent hover:border-black/10 transition-all space-y-2 shadow-xs"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e13c14] font-semibold">
                01 // AI &amp; ML DEPTH
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                Deep practical work across OpenAI/Gemini APIs, LangChain agent loops, OpenVINO GenAI C++/Python inference, Keras tensor ops, and leak-free 7-family AutoML benchmarks.
              </p>
            </motion.div>

            <motion.div
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="rounded-2xl p-4 -m-2 bg-white/40 hover:bg-white border border-transparent hover:border-black/10 transition-all space-y-2 shadow-xs"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e13c14] font-semibold">
                02 // FREELANCE &amp; OPEN SOURCE
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                {VOID_PROFILE.education}. Available for freelance AI tools &amp; full-stack builds, backed by upstream Pull Requests across Red Hat AAP, OpenVINO, and Keras.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Stylized Portrait with Interactive 3D Pointer Tilt + Scroll Orbital Frame */}
        <div className="lg:col-span-5 flex justify-center [perspective:1100px]">
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY }}
            className="group relative w-full max-w-[400px] will-change-transform"
          >
            {/* Scroll-Rotating Architectural Dashed Orbit Ring */}
            <motion.div
              aria-hidden="true"
              style={{ rotate: orbitRotate }}
              className="pointer-events-none absolute -inset-3 rounded-[2.4rem] border border-dashed border-[#e13c14]/25"
            />

            <div className="relative rounded-[2rem] border border-black/10 bg-gradient-to-b from-[#eae6dc] to-[#dfdad0] pt-6 px-4 overflow-hidden shadow-[0_20px_50px_rgba(20,20,19,0.06)] group-hover:border-[#e13c14]/40 group-hover:shadow-[0_28px_64px_rgba(225,60,20,0.1)] transition-all duration-500">
              <motion.div style={{ y: avatarY }} className="will-change-transform">
                <img
                  src="./anirudh-avatar.png"
                  alt="Anirudh Janjirala stylized character portrait"
                  className="w-full h-auto max-h-[460px] object-contain mx-auto block select-none group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />
              </motion.div>
            </div>

            {/* Floating Parallax Status Pill */}
            <motion.div
              style={{ y: badgeY }}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/95 backdrop-blur-sm px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#141413] shadow-lg absolute -bottom-3 right-4 z-20 will-change-transform"
            >
              <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
              <span>Open for Freelance · AI &amp; Web</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export {};
