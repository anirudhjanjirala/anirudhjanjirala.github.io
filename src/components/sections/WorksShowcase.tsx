import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectCategory } from '../../types/portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Open Source'];

export const WorksShowcase: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const items = useMemo(
    () => (filter === 'All' ? WORKS_DATA : WORKS_DATA.filter((w) => w.category === filter)),
    [filter],
  );

  // Desktop-only GSAP ScrollTrigger pinned horizontal expedition
  useEffect(() => {
    setProgress(0);
    if (reducedMotion || typeof window === 'undefined') return;
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !stageEl || !trackEl) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const getDistance = () => Math.max(0, trackEl.scrollWidth - stageEl.clientWidth);
      if (getDistance() <= 20) return;

      gsap.to(trackEl, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${Math.max(getDistance(), 700)}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });
    });

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 80);

    return () => {
      window.clearTimeout(timer);
      mm.revert();
    };
  }, [items, reducedMotion]);

  return (
    <section
      id="works"
      ref={sectionRef}
      data-section-index="2"
      className="relative z-20 w-full lg:min-h-screen bg-[#DFFF00] text-[#080908] pt-14 sm:pt-20 pb-12 sm:pb-14 px-4 sm:px-8 md:px-14 border-t-2 border-[#080908] symbiote-grid-acid overflow-x-clip flex flex-col justify-center"
    >
      <div className="max-w-7xl w-full mx-auto space-y-6">
        {/* Header + Filter Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#080908]/20 pb-5">
          <div>
            <div className="inline-block bg-[#080908] text-[#DFFF00] px-3 py-1 -rotate-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              03 // WORKS &amp; PULL REQUESTS
            </div>
            <h2 className="font-comic-display tracking-wider uppercase text-4xl sm:text-6xl text-[#080908] drop-shadow-[3px_3px_0_#FFF8E8]">
              Verified Repositories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-cursor-label="FILTER"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider border-2 transition-colors ${
                  filter === cat
                    ? 'bg-[#080908] text-[#DFFF00] border-[#080908]'
                    : 'bg-transparent text-[#080908] border-[#080908]/30 hover:border-[#080908]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Scrub Telemetry Bar */}
        <div className="hidden lg:flex items-center justify-between gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#080908]/75">
          <span>SCROLL TO GLIDE ACROSS PROJECTS ({items.length})</span>
          <div className="w-56 h-1.5 rounded-full bg-[#080908]/15 overflow-hidden">
            <div
              style={{ width: `${Math.max(10, Math.round(progress * 100))}%` }}
              className="h-full bg-[#080908] transition-[width] duration-75"
            />
          </div>
        </div>

        {/* Pinned Horizontal Viewport (Desktop lg+) / Responsive Vertical Stack (Mobile/Tablet) */}
        <div ref={stageRef} className="w-full overflow-x-clip">
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row lg:w-max gap-6 lg:gap-8 items-stretch will-change-transform"
          >
            {items.map((project) => (
              <article
                key={project.id}
                onPointerMove={(e) => {
                  if (reducedMotion || e.pointerType !== 'mouse') return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
                  const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
                  e.currentTarget.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = '';
                }}
                className="group w-full lg:w-[820px] xl:w-[880px] shrink-0 rounded-2xl sm:rounded-3xl bg-[#080908] text-[#FFF8E8] border-[3px] border-[#080908] shadow-[5px_5px_0_#FFF8E8] sm:shadow-[8px_8px_0_#FFF8E8] p-4 sm:p-8 flex flex-col justify-between gap-4 sm:gap-6 transition-transform duration-300 ease-out will-change-transform"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="font-bold text-[#080908] bg-[#DFFF00] px-2.5 py-0.5 rounded-full">
                        {project.num}
                      </span>
                      <span className="text-[#DFFF00]/80 font-semibold">{project.statusTag}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#DFFF00] break-words">
                        {project.codename}
                      </h3>
                      <p className="text-sm font-semibold mt-1 text-[#FFF8E8]/90">{project.tagline}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#FFF8E8]/78">
                      {project.shortDescription}
                    </p>

                    <ul className="space-y-1.5 text-xs text-[#FFF8E8]/75">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#DFFF00] font-bold">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <ProjectVisualPreview projectId={project.id} reducedMotion={reducedMotion} />

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-[#DFFF00]/25 bg-[#141612] font-mono text-[10px] font-medium text-[#DFFF00]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor-label="GITHUB"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#DFFF00] text-[#080908] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#FFF8E8] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{project.githubLabel}</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor-label="PR"
                        className="inline-flex items-center gap-1 rounded-full border border-[#DFFF00]/45 text-[#DFFF00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                      >
                        <span>{project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Inspect Link'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
