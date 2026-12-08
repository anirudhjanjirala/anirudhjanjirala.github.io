import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectCategory, ProjectWork } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface WorksShowcaseProps {
  onSelectProject: (project: ProjectWork) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Open Source'];

interface WorkCardItemProps {
  project: ProjectWork;
  idx: number;
  reducedMotion: boolean;
  onSelectProject: (project: ProjectWork) => void;
}

const WorkCardItem: React.FC<WorkCardItemProps> = ({
  project,
  idx,
  reducedMotion,
  onSelectProject,
}) => {
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(225, 60, 20, 0.08), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      data-work-card
      data-work-index={idx}
      onPointerMove={onPointerMove}
      initial={reducedMotion ? false : { opacity: 0, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-3xl border border-black/10 bg-white p-6 sm:p-8 overflow-hidden shadow-[0_6px_28px_rgba(20,20,19,0.03)] hover:border-[#e13c14]/45 hover:-translate-y-1.5 hover:shadow-[0_22px_54px_rgba(20,20,19,0.09)] transition-all duration-300"
    >
      {/* Pointer-following subtle vermilion spotlight */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* Smooth Animated Vermilion Top Edge Sweep on Hover */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-[#e13c14] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="text-[#e13c14] font-semibold">{project.num}</span>
              <span className="text-[#78716c]">· {project.statusTag}</span>
            </div>
            <h3 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#141413] mt-1.5 break-words group-hover:text-[#e13c14] transition-colors">
              {project.codename}
            </h3>
            <p className="text-sm font-medium text-[#57534e] mt-0.5">{project.tagline}</p>
          </div>

          <motion.button
            type="button"
            whileHover={reducedMotion ? undefined : { rotate: 14, scale: 1.1 }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            onClick={() => onSelectProject(project)}
            aria-label={`Read details for ${project.codename}`}
            className="h-11 w-11 shrink-0 rounded-full border border-black/12 bg-[#f5f3ee] flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-white transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#44403c]">
          {project.shortDescription}
        </p>

        <ul className="space-y-1.5 border-t border-black/8 pt-3.5 text-xs sm:text-sm text-[#57534e]">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="text-[#e13c14] mt-1">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full bg-[#f5f3ee] border border-black/8 font-mono text-[10px] text-[#44403c] group-hover:border-[#e13c14]/25 group-hover:bg-white transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/8">
          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-white hover:bg-[#e13c14] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>{project.githubLabel}</span>
            </motion.a>
            {project.liveUrl && (
              <motion.a
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#141413] hover:border-black/45 transition-colors"
              >
                <span>{project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Open Link'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="font-mono text-[11px] uppercase tracking-wider text-[#57534e] hover:text-[#e13c14] transition-colors"
          >
            Inspect Details →
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const items = useMemo(
    () => (filter === 'All' ? WORKS_DATA : WORKS_DATA.filter((w) => w.category === filter)),
    [filter],
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const numeralY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [40, -40]);
  const railScaleY = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('[data-work-card]')) as HTMLElement[];
    if (cards.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.workIndex || 0);
            setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.4 },
    );

    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [items]);

  const activeWork = items[activeIndex] ?? items[0];

  return (
    <section
      id="works"
      ref={sectionRef}
      data-section-index="2"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Sticky Left Editorial Rail (Desktop) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>03</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>THE WORKS · VERIFIED CODE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.04]">
            GitHub{' '}
            <span className="font-organic-serif font-medium text-[#57534e] block">
              Repositories &amp; PRs
            </span>
          </h2>

          {/* Dynamic Oversized Counter Synced with Scroll */}
          {activeWork && (
            <motion.div
              style={{ y: numeralY }}
              className="hidden lg:block pt-3 border-t border-black/10 will-change-transform"
            >
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="font-display text-7xl font-extrabold tracking-tighter text-[#141413]/12 select-none">
                    {activeWork.num}
                  </div>
                  <p className="font-mono text-xs text-[#e13c14] -mt-3 font-medium">
                    NOW VIEWING · {activeWork.codename}
                  </p>
                </div>

                {/* Vertical scroll progression spine within Section 03 */}
                <div className="w-1 h-16 rounded-full bg-black/8 overflow-hidden shrink-0">
                  <motion.div
                    style={{ scaleY: railScaleY }}
                    className="w-full h-full bg-[#e13c14] origin-top"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  filter === cat
                    ? 'bg-[#141413] text-[#f5f3ee] border-[#141413]'
                    : 'bg-white text-[#57534e] border-black/10 hover:text-[#141413] hover:border-black/35'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Architectural Card Stack with Hover Sweep & Scroll Reveal */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="popLayout">
            {items.map((project, idx) => (
              <WorkCardItem
                key={project.id}
                project={project}
                idx={idx}
                reducedMotion={reducedMotion}
                onSelectProject={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
