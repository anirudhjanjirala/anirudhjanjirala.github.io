import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Attaches subtle magnetic pull toward the cursor on `[data-magnetic]` buttons.
 */
export function useMagneticHover(reducedMotion: boolean, refreshKey?: string | number) {
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanups: (() => void)[] = [];
    const timer = window.setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

      els.forEach((el) => {
        el.style.willChange = 'transform';

        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = (e.clientX - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width * 0.5);
          const relY = (e.clientY - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height * 0.5);

          const dx = relX * 8;
          const dy = relY * 6;

          el.style.transition = 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)';
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        };

        const onLeave = () => {
          el.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
          el.style.transform = 'translate3d(0px, 0px, 0)';
        };

        el.addEventListener('pointermove', onMove, { passive: true });
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          el.style.transform = '';
        });
      });
    }, 60);

    return () => {
      window.clearTimeout(timer);
      cleanups.forEach((fn) => fn());
    };
  }, [reducedMotion, refreshKey]);
}

/**
 * Global hidden SVG filter definitions.
 */
export const SymbioteSvgFilters: React.FC = () => {
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (turbRef.current) {
        const freqX = 0.015 + Math.sin(now * 0.002) * 0.006;
        const freqY = 0.021 + Math.cos(now * 0.0016) * 0.006;
        turbRef.current.setAttribute('baseFrequency', `${freqX.toFixed(4)} ${freqY.toFixed(4)}`);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  return (
    <svg aria-hidden="true" className="fixed w-0 h-0 overflow-hidden pointer-events-none">
      <defs>
        <filter id="liquid-distort" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency="0.015 0.02"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
};
