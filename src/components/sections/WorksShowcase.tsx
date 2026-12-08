import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectCategory, ProjectWork } from '../../types/portfolio';

interface WorksShowcaseProps {
  onSelectProject: (project: ProjectWork) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Open Source'];

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const items = useMemo(
    () => (filter === 'All' ? WORKS_DATA : WORKS_DATA.filter((w) => w.category === filter)),
    [filter],
  );

  return (
    <section
      id="works"
      data-section-index="2"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Heading + Clean Working Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14] mb-3">
              <span>03</span>
              <span className="h-px w-8 bg-[#e13c14]/50" />
              <span>THE WORKS · GITHUB PROJECTS &amp; OPEN SOURCE</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413]">
              Verified{' '}
              <span className="font-organic-serif font-medium text-[#57534e]">
                Repositories &amp; PRs
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  filter === cat
                    ? 'bg-[#141413] text-[#f5f3ee] border-[#141413]'
                    : 'bg-white text-[#57534e] border-black/10 hover:text-[#141413] hover:border-black/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Responsive Grid (zero horizontal trap, zero overflow) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((project, idx) => {
            const isFullWidthHero = filter === 'All' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group rounded-3xl border border-black/10 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_6px_28px_rgba(20,20,19,0.03)] hover:border-black/25 hover:shadow-[0_14px_40px_rgba(20,20,19,0.07)] transition-all ${
                  isFullWidthHero ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className="text-[#e13c14] font-semibold">{project.num}</span>
                        <span className="text-[#78716c]">· {project.statusTag}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#141413] mt-1.5 break-words">
                        {project.codename}
                      </h3>
                      <p className="text-sm font-medium text-[#57534e] mt-0.5">{project.tagline}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Read details for ${project.codename}`}
                      className="h-10 w-10 shrink-0 rounded-full border border-black/12 bg-[#f5f3ee] flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#44403c]">
                    {project.shortDescription}
                  </p>

                  <ul className="space-y-1.5 border-t border-black/8 pt-3 text-xs sm:text-sm text-[#57534e]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[#e13c14] mt-1">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-2 border-t border-black/8">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[#f5f3ee] border border-black/8 font-mono text-[10px] text-[#44403c]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-white hover:bg-[#e13c14] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{project.githubLabel}</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#141413] hover:border-black/40 transition-colors"
                        >
                          <span>{project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Live Demo'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="font-mono text-[11px] uppercase tracking-wider text-[#57534e] hover:text-[#141413]"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
