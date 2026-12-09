import React, { useEffect, useRef } from 'react';
import { SectionId } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Attaches elastic magnetic pull + squash-and-stretch toward the cursor
 * on all `[data-magnetic]` buttons and slider controls.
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

          const dx = relX * 11;
          const dy = relY * 8;
          const mag = Math.min(1.2, Math.hypot(relX, relY));
          const scaleX = 1 + mag * 0.065;
          const scaleY = 1 - mag * 0.035;
          const skewX = relX * relY * -3;

          el.style.transition = 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)';
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}) skewX(${skewX.toFixed(2)}deg)`;
        };

        const onLeave = () => {
          el.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
          el.style.transform = 'translate3d(0px, 0px, 0) scale(1, 1) skewX(0deg)';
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

function resolveGooColor(el: HTMLElement | null, darkSection: boolean): string {
  if (!el) return darkSection ? '#DFFF00' : '#080908';
  const tag = el.tagName.toLowerCase();
  if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
    const color = window.getComputedStyle(el).color;
    if (color.includes('223, 255, 0')) return '#DFFF00';
    return darkSection ? '#DFFF00' : '#080908';
  }
  const bg = window.getComputedStyle(el).backgroundColor;
  if (bg.includes('223, 255, 0')) return '#DFFF00';
  if (bg.includes('8, 9, 8') || bg.includes('17, 19, 16')) return '#080908';
  return darkSection ? '#DFFF00' : '#080908';
}

/**
 * SVG Gooey Liquid Metaball Bridge:
 * Renders the exact `#symbiote-goo` liquid metaball pull when the cursor touches or passes
 * near buttons, sliders/tabs, and headings (`h1`, `h2`, `h3`).
 */
export const SymbioteGooBridge: React.FC<{ activeSection: SectionId }> = ({ activeSection }) => {
  const reducedMotion = usePrefersReducedMotion();
  const cAnchorRef = useRef<SVGCircleElement>(null);
  const cNeckRef = useRef<SVGCircleElement>(null);
  const cCursorRef = useRef<SVGCircleElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const sectionRef = useRef<SectionId>(activeSection);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let mx = -9999;
    let my = -9999;
    let curX = -9999;
    let curY = -9999;
    let ancX = -9999;
    let ancY = -9999;
    let activeRadius = 0;
    let targetRadius = 0;
    let activeColor = '#080908';
    let lastMoveTime = 0;

    const EDGE_OUTER_PX = 24;
    const EDGE_INNER_PX = 14;

    const findNearestTarget = (x: number, y: number) => {
      const darkSec =
        sectionRef.current === 'identity' ||
        sectionRef.current === 'laboratory' ||
        sectionRef.current === 'human';

      const candidates = document.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a, h1, h2, h3, [data-magnetic]',
      );

      let bestEl: HTMLElement | null = null;
      let bestDist = EDGE_OUTER_PX;
      let bestEdgeX = x;
      let bestEdgeY = y;

      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;

        const clampedX = Math.max(r.left, Math.min(x, r.right));
        const clampedY = Math.max(r.top, Math.min(y, r.bottom));

        const inside = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
        let edgeX = clampedX;
        let edgeY = clampedY;
        let dist = 0;

        if (inside) {
          const dLeft = x - r.left;
          const dRight = r.right - x;
          const dTop = y - r.top;
          const dBottom = r.bottom - y;
          const minBorderDist = Math.min(dLeft, dRight, dTop, dBottom);
          // Skip interior center so text/letters stay clean; trigger strictly near border touch
          if (minBorderDist > EDGE_INNER_PX) continue;
          if (minBorderDist === dLeft) edgeX = r.left;
          else if (minBorderDist === dRight) edgeX = r.right;
          else if (minBorderDist === dTop) edgeY = r.top;
          else edgeY = r.bottom;
          dist = minBorderDist;
        } else {
          dist = Math.hypot(x - edgeX, y - edgeY);
          if (dist > EDGE_OUTER_PX) continue;
        }

        if (dist < bestDist) {
          bestDist = dist;
          bestEl = el;
          bestEdgeX = edgeX;
          bestEdgeY = edgeY;
        }
      }

      if (bestEl) {
        return {
          el: bestEl,
          edgeX: bestEdgeX,
          edgeY: bestEdgeY,
          dist: bestDist,
          color: resolveGooColor(bestEl, darkSec),
        };
      }
      return null;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      lastMoveTime = performance.now();
      if (curX < -500) {
        curX = mx;
        curY = my;
        ancX = mx;
        ancY = my;
      }
    };

    const onLeave = () => {
      mx = -9999;
      my = -9999;
      targetRadius = 0;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);

      const recentlyMoved = performance.now() - lastMoveTime < 260;
      const hit = mx > -500 && recentlyMoved ? findNearestTarget(mx, my) : null;

      if (hit) {
        const stretchRatio = Math.max(0, 1 - hit.dist / EDGE_OUTER_PX);
        targetRadius = 5.5 + stretchRatio * 7.5;
        activeColor = hit.color;

        if (ancX < -500) {
          ancX = hit.edgeX;
          ancY = hit.edgeY;
        } else {
          ancX += (hit.edgeX - ancX) * 0.35;
          ancY += (hit.edgeY - ancY) * 0.35;
        }
      } else {
        targetRadius = 0;
        if (mx > -500) {
          ancX += (mx - ancX) * 0.25;
          ancY += (my - ancY) * 0.25;
        }
      }

      if (mx > -500) {
        curX += (mx - curX) * 0.4;
        curY += (my - curY) * 0.4;
      }

      activeRadius += (targetRadius - activeRadius) * 0.28;

      const cA = cAnchorRef.current;
      const cN = cNeckRef.current;
      const cC = cCursorRef.current;
      const g = groupRef.current;
      if (!cA || !cN || !cC || !g) return;

      if (activeRadius < 0.45 || mx < -500) {
        g.setAttribute('opacity', '0');
        return;
      }

      const stretchDist = Math.hypot(curX - ancX, curY - ancY);
      const midX = (ancX + curX) * 0.5;
      const midY = (ancY + curY) * 0.5;
      const neckScale = Math.max(0.28, 1 - Math.min(1, stretchDist / 48) * 0.55);

      g.setAttribute('opacity', '0.92');
      g.setAttribute('fill', activeColor);

      cA.setAttribute('cx', ancX.toFixed(1));
      cA.setAttribute('cy', ancY.toFixed(1));
      cA.setAttribute('r', (activeRadius * 1.05).toFixed(1));

      cN.setAttribute('cx', midX.toFixed(1));
      cN.setAttribute('cy', midY.toFixed(1));
      cN.setAttribute('r', (activeRadius * 0.78 * neckScale).toFixed(1));

      cC.setAttribute('cx', curX.toFixed(1));
      cC.setAttribute('cy', curY.toFixed(1));
      cC.setAttribute('r', (activeRadius * 0.75).toFixed(1));
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[58] w-full h-full overflow-visible"
    >
      <g ref={groupRef} filter="url(#symbiote-goo)" opacity="0" fill="#080908">
        <circle ref={cAnchorRef} cx="-100" cy="-100" r="0" />
        <circle ref={cNeckRef} cx="-100" cy="-100" r="0" />
        <circle ref={cCursorRef} cx="-100" cy="-100" r="0" />
      </g>
    </svg>
  );
};

/**
 * Global hidden SVG definitions for Gooey Liquid merge and Wave Distortion.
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
        <filter id="symbiote-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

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
