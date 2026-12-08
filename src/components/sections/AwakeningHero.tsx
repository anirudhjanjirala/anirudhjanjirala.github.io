import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface AwakeningHeroProps {
  onExploreWorks: () => void;
  onGoContact: () => void;
}

export const AwakeningHero: React.FC<AwakeningHeroProps> = ({
  onExploreWorks,
  onGoContact,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const firstLineY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -65]);
  const firstLineX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -24]);
  const secondLineY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 48]);
  const secondLineX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 28]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -28]);
  const stripY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -14]);

  return (
    <section
      id="awakening"
      ref={heroRef}
      data-section-index="0"
      className="relative z-10 min-h-[90vh] w-full px-5 sm:px-8 md:px-14 pt-28 pb-16 flex flex-col justify-between max-w-7xl mx-auto overflow-x-clip"
    >
      {/* Top Status Line */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4"
      >
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#57534e]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16a34a]" />
          </span>
          <span className="text-[#141413] font-semibold">{VOID_PROFILE.availability}</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#57534e]">
          {VOID_PROFILE.location}
        </span>
      </motion.div>

      {/* Main Typography Stage with Dual-Axis Scroll Parallax */}
      <div className="my-auto py-10 md:py-16 space-y-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#e13c14]/25 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#e13c14] shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Engineer · LLM Systems · Open for Freelance</span>
        </motion.div>

        <div className="overflow-hidden">
          <h1 className="font-display font-extrabold tracking-tight text-[#141413] leading-[0.92] text-[clamp(2.55rem,9vw,7.4rem)]">
            <motion.span
              style={{ y: firstLineY, x: firstLineX }}
              initial={reducedMotion ? false : { y: 46, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="block will-change-transform"
            >
              ANIRUDH
            </motion.span>
            <motion.span
              style={{ y: secondLineY, x: secondLineX }}
              initial={reducedMotion ? false : { y: 46, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block font-organic-serif font-medium text-[#e13c14] text-[clamp(2.6rem,8.4vw,6.8rem)] leading-[0.95] mt-1 will-change-transform"
            >
              Janjirala.
            </motion.span>
          </h1>
        </div>

        <motion.div
          style={{ y: copyY }}
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-end will-change-transform"
        >
          <div className="md:col-span-7 space-y-3 border-l-2 border-[#e13c14] pl-4 sm:pl-5">
            <p className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#141413] leading-snug">
              AI &amp; Full-Stack Engineer crafting LLM workflows, AutoML forecasting engines, and freelance web products.
            </p>
            <p className="text-sm sm:text-base text-[#57534e] leading-relaxed max-w-2xl">
              Available for freelance AI builds &amp; software engineering roles — from multi-asset financial tooling (Agam-Paper-Trading) to upstream Pull Requests merged across Intel OpenVINO GenAI, Keras, and Red Hat AAP.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              onClick={onExploreWorks}
              className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-xs sm:text-sm font-semibold text-[#f5f3ee] hover:bg-[#e13c14] transition-colors shadow-sm hover:shadow-md"
            >
              <span>View Projects &amp; PRs</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              onClick={onGoContact}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#141413] hover:border-[#e13c14] hover:text-[#e13c14] transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Direct Email · Hire Me</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Quick Highlights Strip */}
      <motion.div
        style={{ y: stripY }}
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-black/10 pt-6 font-mono text-xs will-change-transform"
      >
        <div className="group">
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Flagship Repo</span>
          <a
            href="https://github.com/anirudhjanjirala/Agam-Paper-Trading"
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-1 font-medium text-[#141413] group-hover:text-[#e13c14] transition-colors"
          >
            <span>Agam-Paper-Trading</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">AI &amp; ML Focus</span>
          <span className="mt-1 block font-medium text-[#141413]">LLMs · AutoML · OpenVINO · Keras</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Freelance Status</span>
          <span className="mt-1 block font-semibold text-[#e13c14]">Open for Client Builds</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Education</span>
          <span className="mt-1 block font-medium text-[#141413]">B.Tech CSE (2025)</span>
        </div>
      </motion.div>
    </section>
  );
};
