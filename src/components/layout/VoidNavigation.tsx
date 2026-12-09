import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';
import { VOID_PROFILE } from '../../data/worksData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { VenomButton } from '../ui/VenomButton';

interface VoidNavigationProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export const VoidNavigation: React.FC<VoidNavigationProps> = ({ activeSection, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleGo = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const isDarkSlide =
    activeSection === 'identity' ||
    activeSection === 'laboratory' ||
    activeSection === 'human';

  return (
    <>
      {/* Minimal Fixed Pill Navigation — Adapts to Slide Background */}
      <header className="pointer-events-none fixed top-0 inset-x-0 z-[60] px-3 sm:px-8 pt-3 sm:pt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleGo('awakening')}
          className={`pointer-events-auto inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.6)] hover:scale-[1.03] transition-all duration-300 cursor-pointer ${
            isDarkSlide ? 'bg-[#DFFF00] text-[#080908]' : 'bg-[#080908] text-[#DFFF00]'
          }`}
        >
          <span>ANIRUDH JANJIRALA</span>
        </button>

        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center gap-2 sm:gap-2.5"
        >
          <VenomButton
            size="xs"
            onDark={isDarkSlide}
            strands={5}
            onClick={() => handleGo('exit')}
          >
            <span>EMAIL</span>
          </VenomButton>

          <VenomButton
            size="xs"
            onDark={isDarkSlide}
            strands={5}
            ariaExpanded={menuOpen}
            ariaLabel={menuOpen ? 'Close navigation index' : 'Open navigation index'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span>{menuOpen ? 'CLOSE' : 'INDEX'}</span>
            {menuOpen && <X className="w-3.5 h-3.5" />}
          </VenomButton>
        </nav>
      </header>

      {/* Clean Minimal Section Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Section Index"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 32px)' }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: 'circle(150% at calc(100% - 40px) 32px)' }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 32px)' }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#080908] text-[#FFF8E8] overflow-y-auto studio-scroll flex flex-col justify-between px-5 sm:px-10 md:px-16 pt-24 pb-10"
          >
            <div className="max-w-5xl w-full mx-auto space-y-2 my-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#DFFF00]/75 mb-5">
                NAVIGATE // SELECT SECTION
              </p>

              {SECTION_INDEX.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-cursor-label={item.num}
                    onClick={() => handleGo(item.id)}
                    className={`group w-full flex items-baseline justify-between gap-4 py-2.5 sm:py-3 border-b border-white/10 text-left transition-colors ${
                      isActive ? 'text-[#DFFF00]' : 'text-[#FFF8E8] hover:text-[#DFFF00]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-[#DFFF00]/70">{item.num}</span>
                      <span className="font-display font-extrabold tracking-tight uppercase text-2xl sm:text-4xl md:text-5xl group-hover:translate-x-2 transition-transform">
                        {item.label}
                      </span>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFF8E8]/55 group-hover:text-[#DFFF00]">
                      <span>{item.subtitle}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="max-w-5xl w-full mx-auto pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFF8E8]/60">
              <span>{VOID_PROFILE.email}</span>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={VOID_PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#DFFF00] hover:underline"
                >
                  github.com/anirudhjanjirala
                </a>
                <a
                  href={VOID_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#DFFF00] hover:underline"
                >
                  linkedin.com/in/janjirala-anirudh
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
