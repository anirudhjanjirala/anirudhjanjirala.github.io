import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Search, X } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';
import { VOID_PROFILE, WORKS_DATA } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CommandPaletteProps {
  onNavigate: (id: SectionId) => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = SECTION_INDEX.map((s) => ({
      id: `sec-${s.id}`,
      group: 'SECTIONS',
      label: `${s.num} · ${s.label}`,
      hint: s.subtitle,
      run: () => {
        setOpen(false);
        onNavigate(s.id);
      },
    }));

    const workItems: PaletteItem[] = WORKS_DATA.map((w) => ({
      id: `work-${w.id}`,
      group: 'REPOSITORIES',
      label: w.codename,
      hint: w.statusTag,
      run: () => {
        setOpen(false);
        window.open(w.githubUrl, '_blank', 'noopener,noreferrer');
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-copy-email',
        group: 'QUICK ACTIONS',
        label: copied ? 'Copied Email!' : `Copy ${VOID_PROFILE.email}`,
        hint: 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(VOID_PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // Clipboard declined
          }
        },
      },
      {
        id: 'act-github',
        group: 'QUICK ACTIONS',
        label: 'Open GitHub Profile',
        hint: 'github.com/anirudhjanjirala',
        run: () => {
          setOpen(false);
          window.open(VOID_PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        group: 'QUICK ACTIONS',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/janjirala-anirudh',
        run: () => {
          setOpen(false);
          window.open(VOID_PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...actionItems, ...navItems, ...workItems];
  }, [copied, onNavigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[85] bg-[#080908]/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl border-2 border-[#DFFF00] bg-[#080908] text-[#FFF8E8] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/15">
              <Search className="w-4 h-4 text-[#DFFF00] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, GitHub repo, or quick action..."
                className="w-full bg-transparent text-sm text-[#FFF8E8] placeholder:text-[#FFF8E8]/40 focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="p-1.5 rounded-full text-[#FFF8E8]/60 hover:text-[#DFFF00]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto studio-scroll p-3 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[#FFF8E8]/50">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-[#DFFF00] hover:text-[#080908] group transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#DFFF00] group-hover:text-[#080908]/70 shrink-0">
                        {item.group}
                      </span>
                      <span className="text-sm font-semibold truncate">{item.label}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] opacity-60 shrink-0">
                      {item.id === 'act-copy-email' ? (
                        copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />
                      ) : item.id === 'act-github' ? (
                        <Github className="w-3.5 h-3.5" />
                      ) : item.id === 'act-linkedin' ? (
                        <Linkedin className="w-3.5 h-3.5" />
                      ) : item.id === 'sec-exit' ? (
                        <Mail className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#FFF8E8]/45">
              <span>CTRL + K / CMD + K</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
