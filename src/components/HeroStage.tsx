import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { KineticSculpture } from './KineticSculpture';

export function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative architect-grid border-b border-black/10 pt-10 pb-20 sm:pt-16 sm:pb-28 px-4 sm:px-8"
    >
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Swiss Typography */}
        <motion.div style={{ y: leftY }} className="lg:col-span-7 space-y-7">
          <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs text-[#57534E]">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#111111]">
              <span className="w-2 h-2 rounded-full bg-[#FF3B00]" />
              <span>AVAILABLE FOR FREELANCE</span>
            </span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[4.8rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-[#111111]">
            Engineering web{' '}
            <span className="font-serif-display italic font-normal text-[#FF3B00] text-[1.12em]">experiences</span>{' '}
            &amp; <span className="font-serif-display italic font-normal text-[#111111] underline decoration-[#FF3B00] decoration-2 underline-offset-8">autonomous</span>{' '}
            AI systems.
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed">
            I&apos;m <strong className="text-[#111111] font-bold">{PROFILE.name}</strong> — a full-stack &amp; AI
            engineer partnering with founders to ship responsive websites, intelligent Gemini/RAG workflows, and custom
            production apps.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-full bg-[#111111] text-[#F4F2ED] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#FF3B00] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Send Direct Email</span>
            </a>

            <a
              href="#capabilities"
              className="px-6 py-3.5 rounded-full border border-black/20 bg-white/70 text-[#111111] text-sm font-semibold inline-flex items-center gap-2 hover:border-black transition-colors"
            >
              <span>Interactive Capabilities</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>

          {/* Crisp Editorial Metric Strip */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/10 max-w-lg">
            <div>
              <div className="font-mono-label text-[10px] uppercase text-[#57534E]">TURNAROUND</div>
              <div className="text-lg sm:text-xl font-bold mt-0.5">5–7 Days</div>
            </div>
            <div>
              <div className="font-mono-label text-[10px] uppercase text-[#57534E]">UPSTREAM PRs</div>
              <div className="text-lg sm:text-xl font-bold mt-0.5">Red Hat · Keras</div>
            </div>
            <div>
              <div className="font-mono-label text-[10px] uppercase text-[#57534E]">PLATFORMS</div>
              <div className="text-lg sm:text-xl font-bold mt-0.5">Mobile + PC</div>
            </div>
          </div>
        </motion.div>

        {/* Right: Draggable 3D Three.js Kinetic Sculpture */}
        <motion.div style={{ y: rightY }} className="lg:col-span-5">
          <KineticSculpture />
        </motion.div>
      </div>
    </section>
  );
}
