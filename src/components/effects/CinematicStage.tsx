import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';
import { symbioteScrollTelemetry } from '../../hooks/useSymbioteScroll';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * High-speed 0.9s Cinema Shutter Opening Curtain (non-blocking if reduced motion).
 */
export const CinematicCurtain: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let frame = 0;
    const start = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setPct(Math.round(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 120);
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
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] pointer-events-none flex flex-col justify-between"
        >
          {/* Top Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="h-1/2 w-full bg-[#080908] flex items-end justify-between gap-2 px-4 sm:px-14 pb-4 border-b border-[#DFFF00]/30"
          >
            <span className="font-mono text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.24em] text-[#DFFF00] uppercase truncate">
              ANIRUDH JANJIRALA // REEL
            </span>
            <span className="font-mono text-xs font-bold text-[#DFFF00]">{pct}%</span>
          </motion.div>

          {/* Bottom Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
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

/**
 * Cinema Film Grain + Live Frame / Scroll Percentage HUD.
 */
export const CinematicHUD: React.FC<{ activeSection: SectionId }> = ({ activeSection }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [scrollPct, setScrollPct] = useState(0);

  const meta = SECTION_INDEX.find((s) => s.id === activeSection) ?? SECTION_INDEX[0];

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const sync = () => {
      raf = requestAnimationFrame(sync);
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const raw = symbioteScrollTelemetry.scrollY || window.scrollY;
      const p = Math.min(100, Math.max(0, Math.round((raw / docH) * 100)));
      setScrollPct((prev) => (prev !== p ? p : prev));
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  return (
    <>
      {/* Subtle 35mm Cinema Grain Overlay */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 opacity-[0.035] symbiote-film-grain"
        />
      )}

      {/* Bottom-Left Compact Cinema Telemetry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 left-4 sm:left-8 z-40 hidden sm:flex items-center gap-3 rounded-full bg-[#080908]/92 text-[#DFFF00] border border-[#DFFF00]/30 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
      >
        <span>REEL {meta.num} / 07</span>
        <span className="h-3 w-px bg-[#DFFF00]/30" />
        <span>{String(scrollPct).padStart(3, '0')}%</span>
      </div>

      {/* Bottom-Right Back-to-Top Progress Ring */}
      {scrollPct > 12 && (
        <button
          type="button"
          aria-label="Scroll back to top"
          onClick={() => {
            if (window.__symbioteLenis) {
              window.__symbioteLenis.scrollTo(0, { duration: 1.0 });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="fixed bottom-4 right-4 sm:right-8 z-40 h-11 w-11 rounded-full bg-[#080908] text-[#DFFF00] border border-[#DFFF00]/40 flex items-center justify-center shadow-lg hover:bg-[#DFFF00] hover:text-[#080908] transition-colors"
        >
          <svg viewBox="0 0 36 36" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray={`${(scrollPct / 100) * 97.4} 97.4`}
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" />
        </button>
      )}
    </>
  );
};
