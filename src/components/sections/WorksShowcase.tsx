import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectCategory } from '../../types/portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Open Source'];

const SHORT_NAMES: Record<string, string> = {
  'agam-paper-trading': 'Agam',
  'openvino-keras-prs': 'OpenVINO',
  'commodity-forecasting': 'AutoML',
  'redhat-aap-demo': 'Red Hat',
  'commodity-market-analysis': 'Market SQL',
};

export const WorksShowcase: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [itemIndex, setItemIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const reducedMotion = usePrefersReducedMotion();

  const items = useMemo(
    () => (filter === 'All' ? WORKS_DATA : WORKS_DATA.filter((w) => w.category === filter)),
    [filter],
  );

  useEffect(() => {
    setItemIndex(0);
    setSlideDir(1);
  }, [filter]);

  const safeIndex = Math.min(itemIndex, Math.max(0, items.length - 1));
  const project = items[safeIndex] ?? items[0];

  const selectProject = (nextIdx: number) => {
    const wrapped = (nextIdx + items.length) % items.length;
    setSlideDir(wrapped >= safeIndex ? 1 : -1);
    setItemIndex(wrapped);
  };

  return (
    <section
      id="works"
      data-section-index="2"
      data-slide-scroll="true"
      className="relative w-full h-full bg-[#DFFF00] text-[#080908] pt-14 sm:pt-16 pb-16 px-4 sm:px-8 md:px-10 md:pr-14 symbiote-grid-acid overflow-y-auto overflow-x-hidden no-scrollbar flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto space-y-2.5 sm:space-y-3.5 my-auto py-1">
        {/* Top Row: Section Heading + Category Filter Pills */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-2.5 border-b-2 border-[#080908]/20 pb-2.5"
        >
          <div>
            <div className="inline-block bg-[#080908] text-[#DFFF00] px-2.5 py-0.5 -rotate-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
              03 // WORKS &amp; PULL REQUESTS
            </div>
            <h2 className="font-comic-display tracking-wider uppercase text-2xl sm:text-4xl md:text-5xl text-[#080908] drop-shadow-[3px_3px_0_#FFF8E8] leading-none">
              Verified Repositories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-magnetic
                data-cursor-label="FILTER"
                onClick={() => setFilter(cat)}
                className={`px-2.5 sm:px-3 py-1 rounded-full font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-wider border-2 transition-colors ${
                  filter === cat
                    ? 'bg-[#080908] text-[#DFFF00] border-[#080908]'
                    : 'bg-transparent text-[#080908] border-[#080908]/35 hover:border-[#080908]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Sub-Deck Selector Strip: Repo Switch Tabs + Prev/Next Controls */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 py-0.5">
            {items.map((w, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={w.id}
                  type="button"
                  data-magnetic
                  onClick={() => selectProject(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider border-2 transition-all ${
                    active
                      ? 'bg-[#080908] text-[#DFFF00] border-[#080908] shadow-[2px_2px_0_#FFF8E8]'
                      : 'bg-[#FFF8E8]/60 text-[#080908] border-[#080908]/25 hover:border-[#080908]'
                  }`}
                >
                  <span>{w.num}</span>
                  <span>{SHORT_NAMES[w.id] ?? w.codename}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest mr-1">
              {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              data-magnetic
              aria-label="Previous project"
              onClick={() => selectProject(safeIndex - 1)}
              className="h-8 w-8 rounded-full bg-[#080908] text-[#DFFF00] flex items-center justify-center hover:bg-[#FFF8E8] hover:text-[#080908] border-2 border-[#080908] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-magnetic
              aria-label="Next project"
              onClick={() => selectProject(safeIndex + 1)}
              className="h-8 w-8 rounded-full bg-[#080908] text-[#DFFF00] flex items-center justify-center hover:bg-[#FFF8E8] hover:text-[#080908] border-2 border-[#080908] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dedicated Full-Stage Single Project Showcase */}
        {project && (
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-[3px] border-[#080908] shadow-[5px_5px_0_#FFF8E8] sm:shadow-[6px_6px_0_#FFF8E8] bg-[#080908] text-[#FFF8E8]">
            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.article
                key={project.id}
                custom={slideDir}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir > 0 ? 48 : -48, scale: 0.98 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir > 0 ? -48 : 48, scale: 0.98 }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="relative p-3.5 sm:p-5 md:p-6 lg:p-7 flex flex-col justify-between gap-3 sm:gap-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 items-center">
                  {/* Left: Repo Telemetry & Highlights */}
                  <div className="md:col-span-6 space-y-2 sm:space-y-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider">
                      <span className="font-bold text-[#080908] bg-[#DFFF00] px-2 py-0.5 rounded-full">
                        {project.num}
                      </span>
                      <span className="text-[#DFFF00]/85 font-semibold">{project.statusTag}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#DFFF00] break-words">
                        {project.codename}
                      </h3>
                      <p className="text-[11px] sm:text-xs md:text-sm font-semibold mt-0.5 text-[#FFF8E8]/90">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#FFF8E8]/80">
                      {project.shortDescription}
                    </p>

                    <ul className="hidden sm:block space-y-1 text-[11px] text-[#FFF8E8]/75">
                      {project.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#DFFF00] font-bold">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Live Visual Diagram + Stack Pills */}
                  <div className="md:col-span-6 space-y-2.5 sm:space-y-3">
                    <ProjectVisualPreview projectId={project.id} reducedMotion={reducedMotion} />

                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full border border-[#DFFF00]/30 bg-[#141612] font-mono text-[9px] sm:text-[10px] font-medium text-[#DFFF00]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/15">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      data-cursor-label="GITHUB"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#DFFF00] text-[#080908] px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#FFF8E8] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{project.githubLabel}</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-magnetic
                        data-cursor-label="PR"
                        className="inline-flex items-center gap-1 rounded-full border border-[#DFFF00]/45 text-[#DFFF00] px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                      >
                        <span>
                          {project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Inspect Link'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Mobile Prev/Next inside card */}
                  <div className="flex md:hidden items-center gap-1.5 ml-auto">
                    <button
                      type="button"
                      aria-label="Previous project"
                      onClick={() => selectProject(safeIndex - 1)}
                      className="h-7 w-7 rounded-full border border-[#DFFF00]/45 text-[#DFFF00] flex items-center justify-center"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next project"
                      onClick={() => selectProject(safeIndex + 1)}
                      className="h-7 w-7 rounded-full border border-[#DFFF00]/45 text-[#DFFF00] flex items-center justify-center"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};
