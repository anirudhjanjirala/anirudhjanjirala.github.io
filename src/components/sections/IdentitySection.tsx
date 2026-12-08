import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const IdentitySection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const avatarY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [28, -28]);
  const copyY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-14, 14]);

  return (
    <section
      id="identity"
      ref={secRef}
      data-section-index="1"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy with Soft Depth Motion */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7 space-y-7 will-change-transform">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>02</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>THE IDENTITY</span>
          </div>

          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.06]"
          >
            Curious about how{' '}
            <span className="font-organic-serif font-medium text-[#e13c14] text-[1.12em]">
              intelligence
            </span>{' '}
            behaves across full-stack code &amp; data.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-black/10">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="rounded-2xl p-4 -m-2 hover:bg-white/75 transition-colors space-y-2"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78716c]">
                01 // FOUNDATION
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                {VOID_PROFILE.education}. Built solid grounding across Python, SQL, statistical validation, data cleaning, and Scikit-learn ML workflows.
              </p>
            </motion.div>

            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className="rounded-2xl p-4 -m-2 hover:bg-white/75 transition-colors space-y-2"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78716c]">
                02 // EXECUTION
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                From designing FastAPI + Next.js architectures down to resolving subtle edge bugs in Red Hat Ansible tooling, OpenVINO GenAI, and Keras.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Stylized Portrait with Parallax Drift + Hover Scale */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="group relative w-full max-w-[400px] rounded-[2rem] border border-black/10 bg-gradient-to-b from-[#eae6dc] to-[#dfdad0] pt-6 px-4 overflow-hidden shadow-[0_20px_50px_rgba(20,20,19,0.06)] hover:border-[#e13c14]/35 hover:shadow-[0_24px_60px_rgba(225,60,20,0.09)] transition-all duration-500">
            <motion.div style={{ y: avatarY }} className="will-change-transform">
              <img
                src="./anirudh-avatar.png"
                alt="Anirudh Janjirala stylized character portrait"
                className="w-full h-auto max-h-[460px] object-contain mx-auto block select-none group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
