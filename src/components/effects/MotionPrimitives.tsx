import React, { useEffect, useRef } from 'react';
import { SectionId } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Attaches smooth cursor-direction magnetic pull to all `[data-magnetic]` elements
 * on desktop fine-pointer devices without replacing the native browser cursor.
 */
export function useMagneticHover(reducedMotion: boolean) {
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanups: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

    els.forEach((el) => {
      el.style.transition = el.style.transition
        ? `${el.style.transition}, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)`
        : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.32;
        const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.32;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };

      const onLeave = () => {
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

    return () => cleanups.forEach((fn) => fn());
  }, [reducedMotion]);
}

/**
 * Global hidden SVG definitions for:
 * 1) `#symbiote-goo`: Gooey liquid merge & separate filter
 * 2) `#liquid-distort`: Wave / liquid displacement distortion filter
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
        const freqX = 0.014 + Math.sin(now * 0.0018) * 0.005;
        const freqY = 0.02 + Math.cos(now * 0.0014) * 0.006;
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
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  size: number;
}

/**
 * Interactive high-density background particle field (adapts color cleanly to bright #DFFF00 vs dark #080908 sections).
 */
export const InteractiveParticleField: React.FC<{ activeSection: SectionId }> = ({
  activeSection,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(activeSection);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = [];

    const seed = (w: number, h: number) => {
      particles.length = 0;
      const count = w < 768 ? 160 : 420;
      for (let i = 0; i < count; i++) {
        const bx = Math.random() * w;
        const by = Math.random() * h;
        particles.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: 1 + Math.random() * 1.8,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed(window.innerWidth, window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize);

    let mx = -9999;
    let my = -9999;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.0006;

      ctx.clearRect(0, 0, w, h);

      const sec = sectionRef.current;
      const onDark = sec === 'identity' || sec === 'laboratory' || sec === 'human';
      ctx.fillStyle = onDark ? 'rgba(223, 255, 0, 0.28)' : 'rgba(8, 9, 8, 0.24)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.baseX += p.vx;
        p.baseY += p.vy;

        if (p.baseX < 0) p.baseX = w;
        if (p.baseX > w) p.baseX = 0;
        if (p.baseY < 0) p.baseY = h;
        if (p.baseY > h) p.baseY = 0;

        const waveX = Math.sin(t + i * 0.2) * 3;
        const waveY = Math.cos(t + i * 0.2) * 3;

        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist < 130 && dist > 0.1) {
          const force = (130 - dist) / 130;
          p.x += (dx / dist) * force * 6;
          p.y += (dy / dist) * force * 6;
        } else {
          p.x += (p.baseX + waveX - p.x) * 0.06;
          p.y += (p.baseY + waveY - p.y) * 0.06;
        }

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 w-full h-full"
    />
  );
};
