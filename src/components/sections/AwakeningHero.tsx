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
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  );

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getHyderabadTime()), 30000);
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const noParallax = reducedMotion || isMobile;
  const firstLineX = useTransform(scrollYProgress, [0, 1], [0, noParallax ? 0 : -65]);
  const secondLineX = useTransform(scrollYProgress, [0, 1], [0, noParallax ? 0 : 75]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, noParallax ? 0 : -45]);
  const gifY = useTransform(scrollYProgress, [0, 1], [0, noParallax ? 0 : 55]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -240]);

  return (
    <section
      id="awakening"
      ref={heroRef}
      data-section-index="0"
      className="relative lg:min-h-[100svh] w-full bg-[#DFFF00] text-[#080908] symbiote-grid-acid pt-20 sm:pt-24 pb-8 sm:pb-10 px-4 sm:px-8 md:px-14 flex flex-col justify-between gap-8 overflow-x-clip [perspective:1200px]"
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
          <motion.div
            initial={reducedMotion ? false : { scale: 0.8, rotate: -3, opacity: 0 }}
            animate={{ scale: 1, rotate: -1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="inline-block bg-[#080908] text-[#DFFF00] border-2 border-[#080908] px-3.5 py-1 shadow-[4px_4px_0_#FFF8E8] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] leading-relaxed"
          >
            AI &amp; FULL-STACK ENGINEER · OPEN FOR FREELANCE
          </motion.div>

          <div className="overflow-visible">
            <h1 className="font-comic-display uppercase tracking-wider leading-[0.88] text-[#080908] text-[clamp(3.3rem,10vw,8.6rem)]">
              <motion.span
                style={{ x: firstLineX }}
                initial={reducedMotion ? false : { scale: 0.72, rotate: -3, y: 35, opacity: 0 }}
                animate={{ scale: 1, rotate: -1, y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 17 }}
                className="block will-change-transform drop-shadow-[4px_4px_0_#FFF8E8]"
              >
                ANIRUDH
              </motion.span>
              <motion.span
                style={{ x: secondLineX }}
                initial={reducedMotion ? false : { scale: 0.72, rotate: 2, y: 40, opacity: 0 }}
                animate={{ scale: 1, rotate: 0.5, y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 230, damping: 18, delay: 0.08 }}
                className="block mt-1 will-change-transform drop-shadow-[4px_4px_0_#FFF8E8]"
              >
                JANJIRALA.
              </motion.span>
            </h1>
          </div>

          <motion.div
            style={{ y: copyY }}
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.14 }}
            className="space-y-4 pt-1 will-change-transform"
          >
            <div className="relative inline-block comic-panel bg-[#FFF8E8] text-[#080908] rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 -rotate-[0.5deg] max-w-full sm:max-w-xl">
              <p className="font-display text-base sm:text-2xl font-extrabold uppercase tracking-tight leading-[1.18]">
                &ldquo;I build intelligent things that{' '}
                <span className="inline-block bg-[#080908] text-[#DFFF00] px-2 py-0.5 rotate-1 whitespace-nowrap">
                  come alive.
                </span>
                &rdquo;
              </p>
              {/* Comic speech tail notch */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-2.5 left-8 w-4 h-4 bg-[#FFF8E8] border-r-[3px] border-b-[3px] border-[#080908] rotate-45"
              />
            </div>

            <p className="text-sm sm:text-base text-[#080908]/90 font-semibold leading-relaxed max-w-lg">
              Production AI systems, 7-family AutoML pipelines, multi-asset Next.js + FastAPI architectures, and upstream PRs across Intel OpenVINO GenAI, Keras, and Red Hat AAP.
            </p>

            <div className="pt-1">
              <button
                type="button"
                data-magnetic
                data-cursor-label="WORKS"
                onClick={onExploreWorks}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#080908] text-[#DFFF00] comic-panel px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#FFF8E8] hover:text-[#080908] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: gifY }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 0.12 }}
          className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
        >
          <div className="group w-full max-w-[350px] sm:max-w-[390px] rounded-[2rem] comic-panel bg-[#DFFF00] overflow-hidden">
            <img
              src="./hero-visual.gif"
              alt="Anirudh Janjirala"
              className="w-full h-auto max-h-[420px] sm:max-h-[480px] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
