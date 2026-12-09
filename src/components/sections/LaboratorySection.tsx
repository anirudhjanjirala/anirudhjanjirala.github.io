import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LAB_DISCIPLINES } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const MARQUEE_TAGS = [
  'OpenAI / Gemini APIs',
  'LangChain & RAG',
  'OpenVINO GenAI C++',
  'Keras Tensor Ops',
  'AutoML (7 Families)',
  'Next.js 16 + React 19',
  'FastAPI + Polars',
  'Three.js + GLSL Shaders',
  'GSAP ScrollTrigger',
  'SQLite / MySQL',
];

export const LaboratorySection: React.FC = () => {
  const secRef = useRef<HTMLElement>(null);
  const [focusedId, setFocusedId] = useState<string>(LAB_DISCIPLINES[0].id);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  });

  const ribbonX1 = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [160, -160]);
  const ribbonX2 = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-160, 160]);

  return (
    <section
      id="laboratory"
      ref={secRef}
      data-section-index="3"
      className="relative z-20 w-full bg-[#080908] text-[#FFF8E8] py-14 sm:py-28 px-4 sm:px-8 md:px-14 border-t-2 border-[#DFFF00] symbiote-grid-dark overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <div className="inline-block bg-[#DFFF00] text-[#080908] px-3 py-1 -rotate-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              04 // LABORATORY
            </div>
            <h2 className="font-comic-display tracking-wider uppercase text-4xl sm:text-6xl text-[#FFF8E8]">
              Technical <span className="inline-block bg-[#DFFF00] text-[#080908] px-2 rotate-1">Capabilities</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFF8E8]/60">
            VERIFIED STACK · ALL NODES ACTIVE
          </span>
        </div>

        {/* High-Contrast Acid Yellow & Void Black Scroll Ribbons */}
        <div className="space-y-2.5 overflow-hidden py-1 select-none">
          <motion.div
            style={{ x: ribbonX1 }}
            className="flex items-center gap-3 whitespace-nowrap will-change-transform"
          >
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
              <span
                key={`r1-${tag}-${i}`}
                className="px-4 py-1.5 rounded-full bg-[#DFFF00] text-[#080908] font-mono text-xs font-bold uppercase tracking-wider"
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
                className="px-4 py-1.5 rounded-full border border-white/20 bg-[#111310] text-[#FFF8E8] font-mono text-xs uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Clean Interactive Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LAB_DISCIPLINES.map((item, idx) => {
            const active = focusedId === item.id;
            const isAiCore = item.id === 'genai' || item.id === 'ai-ml';

            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 34, scale: 0.94, rotateX: 14 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setFocusedId(item.id)}
                onClick={() => setFocusedId(item.id)}
                data-cursor-label="NODE"
                className={`group cursor-pointer relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border-2 transition-all duration-300 ${
                  active
                    ? 'bg-[#141612] border-[#DFFF00] -translate-y-1'
                    : 'bg-[#0c0d0c] border-white/15 hover:border-[#DFFF00]/60'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#DFFF00]">
                      {item.num}
                    </span>
                    {isAiCore ? (
                      <span className="rounded-full bg-[#DFFF00] text-[#080908] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                        AI CORE
                      </span>
                    ) : (
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          active ? 'bg-[#DFFF00]' : 'bg-white/20 group-hover:bg-[#DFFF00]'
                        }`}
                      />
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#FFF8E8] group-hover:text-[#DFFF00] transition-colors">
                      {item.category}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FFF8E8]/75">
                      {item.essence}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tokens.map((token) => (
                      <span
                        key={token}
                        className={`px-2.5 py-1 rounded-full border font-mono text-[11px] transition-colors ${
                          active
                            ? 'bg-[#080908] border-[#DFFF00]/45 text-[#DFFF00]'
                            : 'bg-[#080908]/80 border-white/10 text-[#FFF8E8]/80'
                        }`}
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="text-xs leading-relaxed text-[#FFF8E8]/70">{item.proofNote}</p>
                  {item.proofUrl && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor-label="VERIFY"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#DFFF00] hover:underline font-bold"
                    >
                      <span>Verify on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
