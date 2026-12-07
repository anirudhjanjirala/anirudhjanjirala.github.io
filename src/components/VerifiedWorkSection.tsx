import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { VERIFIED_WORKS } from '../data/portfolioData';

export function VerifiedWorkSection() {
  const [openId, setOpenId] = useState<string>(VERIFIED_WORKS[0].id);

  return (
    <section id="work" className="py-20 sm:py-28 px-4 sm:px-8 border-t border-white/10">
      <div className="max-w-[1220px] mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#14B8A6]">
              02 // VERIFIED GITHUB WORK
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
              Real code shipped in{' '}
              <span className="font-serif-editorial italic font-normal text-[#FF5C1B]">public.</span>
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#9AA0B4]">TAP ANY PROJECT TO EXPAND</span>
        </motion.div>

        <div className="space-y-4">
          {VERIFIED_WORKS.map((work, idx) => {
            const isOpen = openId === work.id;
            return (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className="surface-card rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : work.id)}
                  className="w-full p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-start sm:items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#FF5C1B] font-bold">{work.num}</span>
                    <div>
                      <div className="text-lg sm:text-2xl font-bold">{work.title}</div>
                      <div className="text-xs sm:text-sm text-[#9AA0B4] mt-0.5">{work.subtitle}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#14B8A6]">
                      {work.metric}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9AA0B4] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.25 }}
                    className="px-5 sm:px-7 pb-6 pt-1 border-t border-white/10 space-y-4"
                  >
                    <p className="text-sm text-[#9AA0B4] leading-relaxed pt-3">{work.summary}</p>

                    <ul className="space-y-2">
                      {work.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {work.stack.map((t) => (
                          <span
                            key={t}
                            className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#0A0B10] border border-white/10 text-[#9AA0B4]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={work.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-full bg-white text-[#0A0B10] font-mono-tech text-xs font-semibold inline-flex items-center gap-1.5"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {work.liveUrl && (
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-full bg-[#FF5C1B] text-white font-mono-tech text-xs font-semibold inline-flex items-center gap-1.5"
                          >
                            <span>Live App</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
