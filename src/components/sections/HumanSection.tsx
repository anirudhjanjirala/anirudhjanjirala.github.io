import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const HumanSection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [56, -56]);
  const photoScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1.07, 1.0]);
  const badgeY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [84, -84]);
  const cardY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-26, 26]);

  return (
    <section
      id="human"
      ref={secRef}
      data-section-index="5"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-32 border-t border-black/8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
        {/* Back Architectural Portrait Plane with Deep Multi-Speed Scroll Parallax */}
        <div className="lg:col-start-1 lg:col-span-6 lg:row-start-1 relative">
          <div className="relative w-full max-w-[480px] mx-auto lg:mx-0 aspect-[4/5] rounded-[2.25rem] overflow-hidden border border-black/10 bg-[#eae6dc] shadow-[0_24px_60px_rgba(20,20,19,0.08)] group">
            <motion.div style={{ y: photoY, scale: photoScale }} className="w-full h-[118%] -mt-[9%] will-change-transform">
              <img
                src="./anirudh-portrait.jpg"
                alt="Anirudh Janjirala portrait"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Floating Specimen Badge on Separate Parallax Depth Speed */}
          <motion.div
            style={{ y: badgeY }}
            className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#e13c14] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white shadow-lg absolute -bottom-3 left-6 lg:left-8 z-20 will-change-transform"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>{VOID_PROFILE.location} · CSE &apos;25 · FREELANCE</span>
          </motion.div>
        </div>

        {/* Overlapping Foreground Atelier Editorial Card */}
        <motion.div
          style={{ y: cardY }}
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:-ml-4 relative z-10 rounded-[2rem] border border-black/10 bg-white/95 backdrop-blur-md p-6 sm:p-10 shadow-[0_24px_64px_rgba(20,20,19,0.08)] space-y-6 will-change-transform"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>06</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>ABOUT ME · AI &amp; FREELANCE MINDSET</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.06]">
            A builder wired for{' '}
            <span className="font-organic-serif font-medium text-[#e13c14] text-[1.12em]">
              applied AI
            </span>{' '}
            &amp; relentless verification.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm leading-relaxed text-[#44403c]">
            <p>
              Computer Science graduate (2025) building practical AI agents, RAG verification pipelines, 7-family AutoML benchmarks, and full-stack software where correctness matters from schema to UI.
            </p>
            <p>
              Contributing upstream PRs across Red Hat AAP, Intel OpenVINO GenAI, and Keras sharpened how I dissect real codebases — now partnering directly with freelance clients and teams on custom AI and web builds.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/10 font-mono text-xs">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-black/8 bg-[#f5f3ee] p-3.5 transition-colors hover:border-[#e13c14]/35"
            >
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                Location
              </span>
              <span className="text-[#141413] font-semibold mt-1 block">Hyderabad, India</span>
            </motion.div>

            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-black/8 bg-[#f5f3ee] p-3.5 transition-colors hover:border-[#e13c14]/35"
            >
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                AI Specialty
              </span>
              <span className="text-[#141413] font-semibold mt-1 block">LLMs · AutoML · Inference</span>
            </motion.div>

            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-black/8 bg-[#f5f3ee] p-3.5 transition-colors hover:border-[#e13c14]/35"
            >
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                Status
              </span>
              <span className="text-[#e13c14] font-semibold mt-1 block">Open for Freelance</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
