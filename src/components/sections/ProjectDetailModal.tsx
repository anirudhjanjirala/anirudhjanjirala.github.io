import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { WORKS_DATA } from '../../data/worksData';
import { ProjectWork } from '../../types/portfolio';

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
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const idx = project ? WORKS_DATA.findIndex((p) => p.id === project.id) : -1;
  const prev = idx >= 0 ? WORKS_DATA[(idx - 1 + WORKS_DATA.length) % WORKS_DATA.length] : null;
  const next = idx >= 0 ? WORKS_DATA[(idx + 1) % WORKS_DATA.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.codename} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[86vh] overflow-y-auto studio-scroll rounded-3xl bg-[#f5f3ee] border border-black/15 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#e13c14] font-semibold">
                  {project.num} · {project.statusTag}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141413] mt-1">
                  {project.codename}
                </h2>
                <p className="text-sm text-[#57534e] mt-0.5">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-full border border-black/15 bg-white text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
              {project.shortDescription}
            </p>

            <div className="rounded-2xl bg-white border border-black/10 p-5 space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#78716c]">
                Verified Engineering Highlights
              </h3>
              <ul className="space-y-2 text-sm text-[#44403c]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#e13c14] mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white border border-black/10 font-mono text-xs text-[#44403c]"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#e13c14] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>{project.githubLabel}</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#141413] hover:border-black/50 transition-colors"
                >
                  <span>{project.id === 'openvino-keras-prs' ? 'Keras PR #24409' : 'Open Live Site'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {prev && next && (
              <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono">
                <button
                  type="button"
                  onClick={() => onSelectProject(prev)}
                  className="inline-flex items-center gap-1.5 text-[#57534e] hover:text-[#141413]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{prev.codename}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(next)}
                  className="inline-flex items-center gap-1.5 text-[#57534e] hover:text-[#141413]"
                >
                  <span>{next.codename}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
