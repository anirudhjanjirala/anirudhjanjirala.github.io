import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { VERIFIED_WORKS } from '../data/portfolioData';

type FilterKind = 'All' | 'Full-Stack' | 'AI / ML' | 'Open Source';

const FILTERS: FilterKind[] = ['All', 'Full-Stack', 'AI / ML', 'Open Source'];

export function SelectedProof() {
  const [filter, setFilter] = useState<FilterKind>('All');
  const [featured, ...rest] = VERIFIED_WORKS;

  const filteredRest = rest.filter((w) => {
    if (filter === 'All') return true;
    if (filter === 'Open Source') return w.tag === 'Open Source' || w.tag === 'AI & Tensor Ops';
    if (filter === 'AI / ML') return w.tag === 'ML & Forecasting' || w.tag === 'AI & Tensor Ops' || w.tag === 'Data & SQL';
    if (filter === 'Full-Stack') return w.tag === 'Full-Stack Web App' || w.tag === 'Data & SQL';
    return true;
  });

  const showFeatured = filter === 'All' || filter === 'Full-Stack';

  return (
    <section id="work" className="py-20 sm:py-28 px-4 sm:px-8 border-b border-black/10 architect-grid">
      <div className="max-w-[1260px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/10 pb-8">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
              02 // SELECTED ENGINEERING PROOF
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 text-[#111111]">
              Shipped code &amp;{' '}
              <span className="font-serif-display italic font-normal text-[#FF3B00]">upstream</span> contributions.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3.5 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors"
                style={
                  filter === f
                    ? { backgroundColor: '#111111', borderColor: '#111111', color: '#F4F2ED' }
                    : { backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)', color: '#57534E' }
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {showFeatured && (
          <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-[#111111] text-[#F4F2ED] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs">
                <span className="px-3 py-1 rounded-full bg-[#FF3B00] text-white font-bold">FLAGSHIP_01</span>
                <span className="text-white/70">{featured.subtitle}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{featured.title}</h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">{featured.summary}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-white/10 font-mono-label text-[11px] text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="font-mono-label text-xs text-[#FF3B00]">{featured.metric}</div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF3B00] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-full bg-[#FF3B00] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-95"
                  >
                    <span>Visit Live App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-full bg-white text-[#111111] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
                >
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRest.map((work, idx) => (
            <motion.div
              layout
              key={work.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-black/30 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono-label text-xs">
                  <span className="text-[#FF3B00] font-bold">
                    {work.num} // {work.tag.toUpperCase()}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#F4F2ED] text-[#111111] font-semibold">
                    {work.metric}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111]">{work.title}</h3>
                  <div className="text-xs text-[#57534E] font-medium mt-0.5">{work.subtitle}</div>
                </div>

                <p className="text-sm text-[#57534E] leading-relaxed">{work.summary}</p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-[#111111]/90">
                  {work.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF3B00] shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10">
                <div className="flex flex-wrap gap-1.5">
                  {work.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-[#F4F2ED] font-mono-label text-[10px] text-[#57534E]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={work.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#111111] hover:text-[#FF3B00] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Inspect PRs / Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
