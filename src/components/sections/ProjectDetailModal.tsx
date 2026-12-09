import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectWork } from '../../types/portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ProjectDetailModalProps {
  project: ProjectWork | null;
  onClose: () => void;
  onSelectProject: (p: ProjectWork) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const reducedMotion = usePrefersReducedMotion();

  const idx = project ? WORKS_DATA.findIndex((p) => p.id === project.id) : -1;
  const prev = idx >= 0 ? WORKS_DATA[(idx - 1 + WORKS_DATA.length) % WORKS_DATA.length] : null;
  const next = idx >= 0 ? WORKS_DATA[(idx + 1) % WORKS_DATA.length] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prev) onSelectProject(prev);
      if (e.key === 'ArrowRight' && next) onSelectProject(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, prev, next, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.codename} technical dossier`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#080908]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[94vh] overflow-hidden rounded-3xl bg-[#080908] text-[#FFF8E8] border-2 border-[#DFFF00] shadow-[0_0_80px_rgba(223,255,0,0.16)] flex flex-col"
          >
            <div className="overflow-y-auto studio-scroll p-5 sm:p-7 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <span className="inline-block rounded-full bg-[#DFFF00] text-[#080908] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                  {project.num} · {project.statusTag}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#DFFF00] tracking-tight mt-2 break-words">
                  {project.codename}
                </h2>
                <p className="text-sm sm:text-base text-[#FFF8E8]/80 mt-1">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2.5 rounded-full border border-[#DFFF00]/40 bg-[#20221C] text-[#DFFF00] hover:bg-[#DFFF00] hover:text-[#080908] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm leading-relaxed text-[#FFF8E8]/90">
                  {project.shortDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <div className="rounded-2xl bg-[#111310] border border-white/10 p-3.5 space-y-1">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
                      Problem Addressed
                    </h3>
                    <p className="text-xs text-[#FFF8E8]/80 leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#111310] border border-white/10 p-3.5 space-y-1">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
                      System Implementation
                    </h3>
                    <p className="text-xs text-[#FFF8E8]/80 leading-relaxed">
                      {project.architectureNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <ProjectVisualPreview projectId={project.id} reducedMotion={reducedMotion} />

                <div className="rounded-2xl bg-[#111310] border border-[#DFFF00]/25 p-4 space-y-2">
                  <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#DFFF00]">
                    Verified Engineering Highlights
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#FFF8E8]/85">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#FF5A1F] mt-0.5">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-[#20221C] border border-white/15 font-mono text-xs text-[#DFFF00]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#DFFF00] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#080908] hover:bg-[#FF5A1F] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>{project.githubLabel}</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFFF00] bg-transparent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#DFFF00] hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
                >
                  <span>{project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Inspect Link'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {prev && next && (
              <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => onSelectProject(prev)}
                  className="inline-flex items-center gap-1.5 text-[#FFF8E8]/70 hover:text-[#DFFF00] text-left truncate"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{prev.codename}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(next)}
                  className="inline-flex items-center gap-1.5 text-[#FFF8E8]/70 hover:text-[#DFFF00] text-right truncate"
                >
                  <span className="truncate">{next.codename}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
