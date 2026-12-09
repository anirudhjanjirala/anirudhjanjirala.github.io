import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [istTime, setIstTime] = useState(getHyderabadTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getHyderabadTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const firstLineX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -65]);
  const secondLineX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 75]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -45]);
  const gifY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 65]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -240]);

  return (
    <section
      id="awakening"
      ref={heroRef}
      data-section-index="0"
      className="relative min-h-[100svh] w-full bg-[#DFFF00] text-[#080908] symbiote-grid-acid pt-16 sm:pt-24 pb-6 sm:pb-10 px-4 sm:px-8 md:px-14 flex flex-col justify-between overflow-x-clip [perspective:1200px]"
    >
      {/* Giant Scroll-Reactive Cinema Watermark */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display font-extrabold uppercase text-[clamp(6rem,18vw,17rem)] leading-none text-[#080908]/[0.055] z-10 will-change-transform"
      >
        AI ENGINEER · FULL-STACK ARCHITECT · OPEN FOR FREELANCE ·
      </motion.div>
      {/* Two-Column Hero: Left Typography + Right Visual */}
      <div className="relative z-20 max-w-7xl w-full mx-auto my-auto pt-4 sm:pt-8 pb-4 sm:pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#080908]/85 leading-relaxed">
            AI &amp; FULL-STACK ENGINEER · OPEN FOR FREELANCE
          </div>

          <div className="overflow-hidden">
            <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-[#080908] text-[clamp(2.85rem,8vw,7.4rem)]">
              <motion.span
                style={{ x: firstLineX }}
                initial={reducedMotion ? false : { y: 55, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="block will-change-transform"
              >
                ANIRUDH
              </motion.span>
              <motion.span
                style={{ x: secondLineX }}
                initial={reducedMotion ? false : { y: 65, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block mt-1 will-change-transform"
              >
                JANJIRALA.
              </motion.span>
            </h1>
          </div>

          <motion.div
            style={{ y: copyY }}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="space-y-4 pt-1 will-change-transform"
          >
            <p className="font-display text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-[#080908] leading-[1.08]">
              I build intelligent things that come alive.
            </p>

            <p className="text-sm sm:text-base text-[#080908]/85 font-medium leading-relaxed max-w-lg">
              Production AI systems, 7-family AutoML pipelines, multi-asset Next.js + FastAPI architectures, and upstream PRs across Intel OpenVINO GenAI, Keras, and Red Hat AAP.
            </p>

            <div className="pt-1">
              <button
                type="button"
                data-magnetic
                data-cursor-label="WORKS"
                onClick={onExploreWorks}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#080908] text-[#DFFF00] border-2 border-[#080908] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-transparent hover:text-[#080908] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: gifY }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
        >
          <div className="group w-full max-w-[210px] sm:max-w-[380px] rounded-[1.75rem] sm:rounded-[2rem] border-2 border-[#080908] bg-[#DFFF00] overflow-hidden shadow-[5px_5px_0_#080908] sm:shadow-[8px_8px_0_#080908]">
            <img
              src="./hero-visual.gif"
              alt="Anirudh Janjirala"
              className="w-full h-auto max-h-[480px] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Kept Strictly Inside Left High-Contrast Safe Zone */}
      <div className="relative z-20 max-w-7xl w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#080908]/25 pt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#080908]">
          <span>
            {VOID_PROFILE.location}
            {istTime ? ` · ${istTime} IST` : ''} · B.Tech CSE (2025)
          </span>
          <span className="inline-flex items-center rounded-full bg-[#080908] text-[#DFFF00] px-3 py-1 text-[10px]">
            Open for Freelance
          </span>
        </div>
      </div>
    </section>
  );
};
