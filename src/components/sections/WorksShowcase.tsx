import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectWork } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface WorksShowcaseProps {
  onSelectProject: (project: ProjectWork) => void;
}

const EnvironmentVisual: React.FC<{ type: ProjectWork['environmentType'] }> = ({ type }) => {
  if (type === 'celestial') {
    return (
      <svg
        viewBox="0 0 280 220"
        aria-hidden="true"
        className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-700"
      >
        <circle cx="140" cy="110" r="88" fill="none" stroke="rgba(234,230,223,0.16)" strokeWidth="1" />
        <circle cx="140" cy="110" r="62" fill="none" stroke="rgba(139,92,246,0.45)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="140" cy="110" r="34" fill="none" stroke="rgba(234,230,223,0.28)" strokeWidth="1" />
        <polygon points="140,24 214,154 66,154" fill="none" stroke="rgba(139,92,246,0.55)" strokeWidth="1.2" />
        <polygon points="140,196 214,66 66,66" fill="none" stroke="rgba(234,230,223,0.22)" strokeWidth="1" />
        <circle cx="140" cy="110" r="4" fill="#c8ff00" />
        <circle cx="202" cy="110" r="3" fill="#8b5cf6" />
        <circle cx="108" cy="56" r="2.5" fill="#eae6df" />
      </svg>
    );
  }
  if (type === 'market') {
    return (
      <svg
        viewBox="0 0 280 220"
        aria-hidden="true"
        className="w-full h-full opacity-85 group-hover:translate-x-1 transition-transform duration-700"
      >
        <path
          d="M 10 155 Q 50 135 78 148 T 135 95 T 195 112 T 270 42"
          fill="none"
          stroke="#8b5cf6"
          strokeWidth="1.8"
        />
        <path
          d="M 10 170 Q 65 150 96 158 T 165 125 T 230 98 T 270 78"
          fill="none"
          stroke="rgba(234,230,223,0.3)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {[38, 72, 108, 146, 184, 222].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1={190}
            x2={x}
            y2={190 - (18 + ((idx * 17) % 42))}
            stroke={idx % 2 === 0 ? 'rgba(200,255,0,0.45)' : 'rgba(234,230,223,0.2)'}
            strokeWidth="2"
          />
        ))}
        <circle cx="270" cy="42" r="4" fill="#c8ff00" />
      </svg>
    );
  }
  if (type === 'acoustic') {
    return (
      <svg
        viewBox="0 0 280 220"
        aria-hidden="true"
        className="w-full h-full opacity-85 group-hover:scale-105 transition-transform duration-700"
      >
        {[-24, -12, 0, 12, 24].map((dy, idx) => (
          <path
            key={dy}
            d={`M 16 ${110 + dy * 0.4} C 76 ${45 + dy}, 135 ${175 - dy}, 190 ${80 + dy} S 245 ${135 - dy}, 266 ${110}`}
            fill="none"
            stroke={idx === 2 ? '#c8ff00' : idx % 2 === 0 ? 'rgba(139,92,246,0.55)' : 'rgba(234,230,223,0.2)'}
            strokeWidth={idx === 2 ? '1.6' : '1'}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 280 220"
      aria-hidden="true"
      className="w-full h-full opacity-85 group-hover:scale-[1.03] transition-transform duration-700"
    >
      <path
        d="M 10 120 L 62 120 L 78 96 L 94 148 L 112 62 L 132 162 L 148 118 L 195 118 L 210 92 L 224 134 L 238 118 L 270 118"
        fill="none"
        stroke="#eae6df"
        strokeWidth="1.5"
      />
      <line x1="10" y1="62" x2="270" y2="62" stroke="rgba(139,92,246,0.22)" strokeDasharray="4 4" />
      <line x1="10" y1="162" x2="270" y2="162" stroke="rgba(200,255,0,0.22)" strokeDasharray="4 4" />
      <circle cx="112" cy="62" r="3.5" fill="#c8ff00" />
    </svg>
  );
};

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="works"
      ref={sectionRef}
      data-section-index="2"
      className="relative z-10 w-full min-h-screen py-20 lg:py-0 lg:flex lg:flex-col lg:justify-center overflow-hidden"
    >
      {/* Section Heading Anchor */}
      <div className="px-6 md:px-14 pt-6 pb-8 lg:pb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6] mb-3">
            <span>03</span>
            <span className="h-px w-10 bg-[#8b5cf6]/50" />
            <span>THE WORKS · HORIZONTAL EXPEDITION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#eae6df]">
            SELECTED{' '}
            <span className="font-organic-serif font-medium text-[#9e9a92]">
              Environments
            </span>
          </h2>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9a92]">
          <span className="hidden lg:inline">SCROLL DOWN TO TRAVEL HORIZONTALLY → · </span>
          CLICK ANY SPECIMEN TO INSPECT
        </p>
      </div>

      {/* Horizontal pinned track on Desktop; clean responsive vertical column stack on Mobile/Tablet */}
      <div
        ref={trackRef}
        className="w-full px-5 sm:px-6 md:px-14 flex flex-col lg:flex-row gap-8 lg:gap-10 lg:w-max will-change-transform"
      >
        {WORKS_DATA.map((project) => (
          <article
            key={project.id}
            data-cursor="inspect"
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${project.codename} project details`}
            className="group relative w-full lg:w-[74vw] xl:w-[68vw] max-w-[920px] min-w-0 overflow-hidden shrink-0 rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#eae6df]/15 bg-[#0b0c10]/90 hover:border-[#8b5cf6]/60 transition-colors p-5 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 sm:gap-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8ff00]"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-3 sm:gap-4 border-b border-[#eae6df]/10 pb-5 min-w-0">
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8b5cf6]">
                  SPECIMEN {project.num}
                </span>
                <h3 className="font-display text-[clamp(1.25rem,5.4vw,3rem)] font-extrabold tracking-tight text-[#eae6df] mt-1 break-words group-hover:text-white transition-colors">
                  {project.codename}
                </h3>
                <p className="font-organic-serif text-base sm:text-xl text-[#9e9a92] mt-1">
                  {project.tagline}
                </p>
              </div>

              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#eae6df]/20 text-[#eae6df] group-hover:bg-[#eae6df] group-hover:text-[#050507] transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </div>

            {/* Distinct Procedural Environment Visual + Scoped Summary */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 h-44 sm:h-52 rounded-2xl border border-[#eae6df]/10 bg-[#050507]/90 p-3 flex items-center justify-center overflow-hidden">
                <EnvironmentVisual type={project.environmentType} />
              </div>

              <div className="md:col-span-7 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[#eae6df]/85">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-[#eae6df]/12 bg-[#050507]/70 font-mono text-[10px] uppercase tracking-wider text-[#9e9a92]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Hint */}
            <div className="flex items-center justify-between pt-4 border-t border-[#eae6df]/10 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#9e9a92] group-hover:text-[#c8ff00] transition-colors">
                ENTER ENVIRONMENT →
              </span>
              {project.githubUrl ? (
                <span className="text-[#8b5cf6]">SOURCE VERIFIED ↗</span>
              ) : (
                <span className="text-[#9e9a92]/70">CONCEPT / LAB ARCHITECTURE</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
