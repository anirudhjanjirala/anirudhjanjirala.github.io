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

  const photoY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [45, -45]);
  const cardY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-20, 20]);

  return (
    <section
      id="human"
      ref={secRef}
      data-section-index="5"
      className="relative z-20 w-full bg-[#080908] text-[#FFF8E8] py-24 sm:py-32 px-5 sm:px-8 md:px-14 border-t-2 border-[#080908] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
        {/* Back Editorial Portrait Plane */}
        <div className="lg:col-start-1 lg:col-span-6 lg:row-start-1 relative">
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : {
                    borderRadius: [
                      '2.25rem 3.5rem 2.25rem 3.2rem',
                      '3.5rem 2.25rem 3.2rem 2.25rem',
                      '2.25rem 3.5rem 2.25rem 3.2rem',
                    ],
                  }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="animate-float-slow relative w-full max-w-[460px] mx-auto lg:mx-0 aspect-[4/5] overflow-hidden border-2 border-[#DFFF00] bg-[#DFFF00] group"
          >
            <motion.div style={{ y: photoY }} className="w-full h-full pt-4 px-2 will-change-transform">
              <img
                src="./anirudh-human.webp"
                alt="Anirudh Janjirala portrait"
                loading="lazy"
                className="liquid-hover w-full h-full object-contain object-bottom group-hover:scale-105"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Overlapping Contrast Card */}
        <motion.div
          style={{ y: cardY }}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:-ml-4 relative z-10 rounded-[2rem] border-2 border-[#DFFF00] bg-[#080908] text-[#FFF8E8] p-6 sm:p-10 space-y-6 will-change-transform"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#DFFF00]">
            06 // HUMAN SIDE
          </div>

          <h2 className="font-display font-extrabold tracking-tight uppercase text-3xl sm:text-4xl lg:text-5xl text-[#FFF8E8] leading-[1.02]">
            A builder wired for{' '}
            <span className="text-[#DFFF00]">applied AI</span> &amp; relentless verification.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm leading-relaxed text-[#FFF8E8]/80">
            <p>
              Computer Science &amp; Engineering graduate (2025) designing AI agents, LLM verification workflows, and reproducible 7-family AutoML pipelines where data integrity comes first.
            </p>
            <p>
              Contributing upstream PRs across Red Hat AAP, Intel OpenVINO GenAI, and Keras shaped how I audit complex systems — now shipping custom AI and full-stack software for freelance clients and teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 font-mono text-xs">
            <div className="rounded-xl border border-white/15 bg-[#111310] p-3.5">
              <span className="block text-[10px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Base
              </span>
              <span className="text-[#FFF8E8] font-bold mt-1 block">{VOID_PROFILE.location}</span>
            </div>

            <div className="rounded-xl border border-white/15 bg-[#111310] p-3.5">
              <span className="block text-[10px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Specialty
              </span>
              <span className="text-[#DFFF00] font-bold mt-1 block">AI · ML · Full-Stack</span>
            </div>

            <div className="rounded-xl border border-[#DFFF00]/40 bg-[#111310] p-3.5">
              <span className="block text-[10px] text-[#FFF8E8]/55 uppercase tracking-wider">
                Availability
              </span>
              <span className="text-[#DFFF00] font-bold mt-1 block">Open for Freelance</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
