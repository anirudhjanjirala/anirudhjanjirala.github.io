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
          aria-label={`${project.codename} technical dossier`}
          initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.4 }}
          animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
          exit={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] bg-[#050507]/96 backdrop-blur-2xl overflow-y-auto void-scroll px-6 md:px-14 py-12"
        >
          <div className="max-w-4xl mx-auto space-y-10 pb-16">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#eae6df]/12 pb-6">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#8b5cf6]">
                ENVIRONMENT {project.num} // DOSSIER
              </span>
              <button
                type="button"
                data-cursor="magnetic"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-[#eae6df]/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6df] hover:border-[#c8ff00] hover:text-[#c8ff00]"
              >
                <span>EXIT ENVIRONMENT</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Hero Title */}
            <div>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#eae6df]">
                {project.codename}
              </h2>
              <p className="font-organic-serif text-2xl sm:text-3xl text-[#9e9a92] mt-2">
                {project.tagline}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#eae6df]/90">
                {project.shortDescription}
              </p>
            </div>

            {/* Problem / Approach / Technical Challenges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-[#eae6df]/12 py-8">
              <div className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c8ff00]">
                  01 // PROBLEM
                </h3>
                <p className="text-sm leading-relaxed text-[#eae6df]/80">{project.problem}</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8b5cf6]">
                  02 // APPROACH
                </h3>
                <p className="text-sm leading-relaxed text-[#eae6df]/80">{project.approach}</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6df]">
                  03 // CHALLENGES
                </h3>
                <p className="text-sm leading-relaxed text-[#eae6df]/80">{project.challenges}</p>
              </div>
            </div>

            {/* Honest Verification & Stack */}
            <div className="space-y-4">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9a92] mb-3">
                  TECHNOLOGY STACK
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full border border-[#eae6df]/15 bg-[#0b0c10] font-mono text-xs text-[#eae6df]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#eae6df]/12 bg-[#0b0c10] p-4 font-mono text-xs text-[#9e9a92] leading-relaxed">
                <span className="text-[#eae6df] uppercase">Transparency Note: </span>
                {project.honestStatus}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#eae6df] px-5 py-2.5 font-mono text-xs font-medium text-[#050507] hover:bg-[#c8ff00] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>{project.githubLabel || 'GitHub Repository'}</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6] px-5 py-2.5 font-mono text-xs text-[#eae6df] hover:bg-[#8b5cf6]/20 transition-colors"
                    >
                      <span>Live Deployment</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Cinematic Prev / Next Navigation */}
            {prev && next && (
              <div className="pt-8 border-t border-[#eae6df]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(prev)}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9e9a92] hover:text-[#eae6df] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{prev.codename}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(next)}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9e9a92] hover:text-[#eae6df] transition-colors"
                >
                  <span>{next.codename}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
