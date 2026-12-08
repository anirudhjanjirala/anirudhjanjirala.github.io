import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LAB_DISCIPLINES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const MARQUEE_TAGS = [
  'OpenAI / Gemini APIs',
  'LangChain & RAG',
  'OpenVINO GenAI',
  'Keras Tensor Ops',
  'AutoML (7 Families)',
  'Python',
  'TypeScript',
  'Next.js 16',
  'React 19',
  'FastAPI',
  'Polars',
  'SQLite / MySQL',
];

export const LaboratorySection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const ribbonX1 = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [95, -95]);
  const ribbonX2 = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-95, 95]);
  const centerColY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [22, -22]);
  const outerColY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-10, 10]);

  return (
    <section
      id="laboratory"
      ref={secRef}
      data-section-index="3"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14] mb-3">
              <span>04</span>
              <span className="h-px w-8 bg-[#e13c14]/50" />
              <span>AI DEPTH &amp; ENGINEERING STACK</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413]">
              Disciplines in{' '}
              <span className="font-organic-serif font-medium text-[#57534e]">Practice</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716c]">
            AI SYSTEMS · FULL-STACK · FREELANCE
          </span>
        </div>

        {/* Dual Opposite-Direction Scroll-Driven Parallax Ribbon */}
        <div className="space-y-2.5 overflow-hidden py-2 select-none">
          <motion.div
            style={{ x: ribbonX1 }}
            className="flex items-center gap-3 whitespace-nowrap will-change-transform"
          >
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
              <span
                key={`r1-${tag}-${i}`}
                className="px-4 py-1.5 rounded-full border border-black/10 bg-white font-mono text-xs text-[#44403c] shadow-xs hover:border-[#e13c14] hover:text-[#e13c14] transition-colors"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div
            style={{ x: ribbonX2 }}
            className="flex items-center gap-3 whitespace-nowrap will-change-transform"
          >
            {[...MARQUEE_TAGS.slice().reverse(), ...MARQUEE_TAGS.slice().reverse()].map((tag, i) => (
              <span
                key={`r2-${tag}-${i}`}
                className="px-4 py-1.5 rounded-full border border-black/8 bg-[#ece9e0] font-mono text-xs text-[#57534e]"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* 3-Column Parallax Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LAB_DISCIPLINES.map((item, idx) => {
            const isAiCore = item.id === 'genai' || item.id === 'ai-ml';
            const colY = idx % 3 === 1 ? centerColY : outerColY;

            return (
              <motion.div
                key={item.id}
                style={{ y: colY }}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="will-change-transform"
              >
                <div className="group relative h-full rounded-3xl border border-black/10 bg-white p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_6px_26px_rgba(20,20,19,0.03)] hover:-translate-y-1.5 hover:border-[#e13c14]/50 hover:shadow-[0_22px_50px_rgba(20,20,19,0.09)] transition-all duration-300">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#e13c14]">
                        {item.num}
                      </span>
                      {isAiCore ? (
                        <span className="rounded-full bg-[#e13c14]/10 border border-[#e13c14]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#e13c14]">
                          AI Core
                        </span>
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-black/10 group-hover:bg-[#e13c14] transition-colors" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141413] group-hover:text-[#e13c14] transition-colors">
                        {item.category}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
                        {item.essence}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tokens.map((token) => (
                        <span
                          key={token}
                          className="px-2.5 py-1 rounded-full bg-[#f5f3ee] border border-black/8 font-mono text-[11px] text-[#292524] group-hover:border-[#e13c14]/30 group-hover:bg-white transition-colors"
                        >
                          {token}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/8 space-y-2">
                    <p className="text-xs leading-relaxed text-[#57534e]">{item.proofNote}</p>
                    {item.proofUrl && (
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#e13c14] hover:underline font-semibold"
                      >
                        <span>Verify on GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
