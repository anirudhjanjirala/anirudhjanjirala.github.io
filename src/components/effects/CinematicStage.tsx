import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * High-speed 0.7s Cinema Shutter Opening Curtain (non-blocking if reduced motion).
 */
export const CinematicCurtain: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let frame = 0;
    const start = performance.now();
    const duration = 620;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setPct(Math.round(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 110);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] pointer-events-none flex flex-col justify-between"
        >
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="h-1/2 w-full bg-[#080908] flex items-end justify-between gap-2 px-4 sm:px-14 pb-4 border-b border-[#DFFF00]/30"
          >
            <span className="font-mono text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.24em] text-[#DFFF00] uppercase truncate">
              ANIRUDH JANJIRALA // STAGE
            </span>
            <span className="font-mono text-xs font-bold text-[#DFFF00]">{pct}%</span>
          </motion.div>

          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="h-1/2 w-full bg-[#080908] flex items-start justify-between px-6 sm:px-14 pt-4"
          >
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                style={{ width: `${pct}%` }}
                className="h-full bg-[#DFFF00] transition-[width] duration-75"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface SliderHudProps {
  activeSection: SectionId;
  activeIndex: number;
  totalSlides: number;
  onSelectSection: (id: SectionId) => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Slider Revolution Style Stage HUD:
 * - Subtle 35mm cinema grain overlay
 * - Right-edge interactive slide bullet rail (desktop)
 * - Bottom compact Prev / Slide Counter / Next deck bar
 */
export const CinematicHUD: React.FC<SliderHudProps> = ({
  activeSection,
  activeIndex,
  totalSlides,
  onSelectSection,
  onPrev,
  onNext,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const currentMeta = SECTION_INDEX[activeIndex] ?? SECTION_INDEX[0];
  const progressPct = ((activeIndex + 1) / totalSlides) * 100;

  return (
    <>
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 opacity-[0.03] symbiote-film-grain"
        />
      )}

      {/* Right-Edge Slider Revolution Bullet Rail (Desktop/Tablet md+) */}
      <nav
        aria-label="Slide pagination"
        className="hidden md:flex fixed right-2.5 lg:right-4 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-1.5 pointer-events-auto"
      >
        {SECTION_INDEX.map((sec) => {
          const active = sec.id === activeSection;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onSelectSection(sec.id)}
              aria-label={`Go to Slide ${sec.num}: ${sec.label}`}
              aria-current={active ? 'step' : undefined}
              className="group relative flex items-center justify-center p-1 focus:outline-none"
            >
              <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-200 bg-[#080908] text-[#DFFF00] border border-[#DFFF00]/50 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 shadow-md">
                {sec.num} · {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 border ${
                  active
                    ? 'w-2.5 h-6 bg-[#DFFF00] border-[#080908] shadow-[0_0_0_2px_#080908]'
                    : 'w-2 h-2 bg-[#080908]/65 border-[#DFFF00]/75 group-hover:bg-[#DFFF00] group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Bottom Slider Revolution Control Dock */}
      <div className="pointer-events-none fixed bottom-2.5 sm:bottom-4 inset-x-2.5 sm:inset-x-8 z-50 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Slide Progress Counter Pill */}
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#080908] text-[#DFFF00] border border-[#DFFF00]/45 px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] shadow-md">
          <span>
            {currentMeta.num} / {String(totalSlides).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline text-[#FFF8E8]/50">·</span>
          <span className="hidden sm:inline text-[#FFF8E8]">{currentMeta.label}</span>
          <span className="hidden sm:inline-block w-16 md:w-20 h-1.5 rounded-full bg-white/15 overflow-hidden">
            <span
              style={{ width: `${progressPct}%` }}
              className="block h-full bg-[#DFFF00] transition-all duration-300"
            />
          </span>
        </div>

        {/* Mobile Bullet Dots (Visible on < md) */}
        <div className="pointer-events-auto flex md:hidden items-center gap-1 rounded-full bg-[#080908]/95 border border-[#DFFF00]/35 px-2 py-1.5">
          {SECTION_INDEX.map((sec) => {
            const active = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                type="button"
                aria-label={`Slide ${sec.num}: ${sec.label}`}
                onClick={() => onSelectSection(sec.id)}
                className={`rounded-full transition-all ${
                  active ? 'w-3.5 h-1.5 bg-[#DFFF00]' : 'w-1.5 h-1.5 bg-[#FFF8E8]/35'
                }`}
              />
            );
          })}
        </div>

        {/* Prev / Next Arrows */}
        <div className="pointer-events-auto inline-flex items-center gap-1.5">
          <button
            type="button"
            data-magnetic
            onClick={onPrev}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            data-cursor-label="PREV"
            className="inline-flex items-center gap-1 rounded-full bg-[#080908] text-[#DFFF00] border border-[#DFFF00]/45 px-2.5 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#DFFF00] hover:text-[#080908] hover:border-[#080908] disabled:opacity-35 disabled:pointer-events-none transition-colors shadow-md"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">PREV</span>
          </button>

          <button
            type="button"
            data-magnetic
            onClick={onNext}
            disabled={activeIndex === totalSlides - 1}
            aria-label="Next slide"
            data-cursor-label="NEXT"
            className="inline-flex items-center gap-1 rounded-full bg-[#080908] text-[#DFFF00] border border-[#DFFF00]/45 px-2.5 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#DFFF00] hover:text-[#080908] hover:border-[#080908] disabled:opacity-35 disabled:pointer-events-none transition-colors shadow-md"
          >
            <span className="hidden sm:inline">NEXT</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};
