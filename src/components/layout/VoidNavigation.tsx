import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';
import { VOID_PROFILE } from '../../data/worksData';

interface VoidNavigationProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export const VoidNavigation: React.FC<VoidNavigationProps> = ({ activeSection, onNavigate }) => {
  const [open, setOpen] = useState(false);

  const currentMeta = SECTION_INDEX.find((s) => s.id === activeSection) ?? SECTION_INDEX[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSelect = (id: SectionId) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Minimal Edge Triggers — Zero conventional navbar & zero top progress bar */}
      <div className="fixed top-5 inset-x-5 md:top-7 md:inset-x-9 z-40 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          data-cursor="magnetic"
          onClick={() => handleSelect('awakening')}
          aria-label="Return to top of Living Void"
          className="pointer-events-auto group flex items-center gap-3 text-left"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#8b5cf6] shadow-[0_0_12px_#8b5cf6] group-hover:scale-150 transition-transform" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#eae6df]/85 uppercase">
            ANIRUDH // {currentMeta.num}
          </span>
        </button>

        <button
          type="button"
          data-cursor="magnetic"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation organism' : 'Open navigation organism'}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#eae6df]/20 bg-[#050507]/75 backdrop-blur-md px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6df] hover:border-[#c8ff00]/60 hover:text-[#c8ff00] transition-colors"
        >
          <span>{open ? 'CLOSE' : 'INDEX'}</span>
          {open ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Full-Screen Organic Liquid Reveal Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Primary Portfolio Navigation"
            initial={{ clipPath: 'circle(0% at 94% 5%)', opacity: 0.4 }}
            animate={{ clipPath: 'circle(150% at 94% 5%)', opacity: 1 }}
            exit={{ clipPath: 'circle(0% at 94% 5%)', opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#050507]/96 backdrop-blur-2xl flex flex-col justify-between px-6 md:px-14 py-20 overflow-y-auto void-scroll"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="fixed top-5 right-5 md:top-7 md:right-9 inline-flex items-center gap-2 rounded-full border border-[#eae6df]/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6df] hover:border-[#c8ff00] hover:text-[#c8ff00]"
            >
              <span>CLOSE</span>
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="max-w-5xl w-full mx-auto my-auto space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8b5cf6] mb-6">
                SPECIMEN MAP · 01 — 07
              </p>

              <ul className="divide-y divide-[#eae6df]/10">
                {SECTION_INDEX.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.04, duration: 0.4 }}
                    >
                      <button
                        type="button"
                        data-cursor="explore"
                        onClick={() => handleSelect(item.id)}
                        className="group w-full py-3.5 md:py-4 flex items-baseline justify-between gap-4 text-left"
                      >
                        <div className="flex items-baseline gap-4 md:gap-8">
                          <span
                            className={`font-mono text-xs ${
                              isActive ? 'text-[#c8ff00]' : 'text-[#9e9a92]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span
                            className={`font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-3 ${
                              isActive ? 'text-[#eae6df]' : 'text-[#eae6df]/75 group-hover:text-[#eae6df]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9a92] group-hover:text-[#8b5cf6] transition-colors">
                            {item.subtitle}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#9e9a92] group-hover:text-[#c8ff00] transition-colors" />
                        </div>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="max-w-5xl w-full mx-auto pt-8 border-t border-[#eae6df]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#9e9a92]">
              <span>{VOID_PROFILE.location}</span>
              <div className="flex items-center gap-6">
                <a
                  href={`mailto:${VOID_PROFILE.email}`}
                  className="hover:text-[#eae6df] transition-colors"
                >
                  {VOID_PROFILE.email}
                </a>
                <a
                  href={VOID_PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#eae6df] transition-colors"
                >
                  GITHUB ↗
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
