import React, { useEffect, useRef } from 'react';
import { SectionId } from '../../types/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Attaches elastic jelly-like magnetic pull + squash-and-stretch toward the cursor
 * on all `[data-magnetic]` buttons without replacing the native browser cursor.
 */
export function useMagneticHover(reducedMotion: boolean) {
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanups: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

    els.forEach((el) => {
      el.style.willChange = 'transform';

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width * 0.5);
        const relY = (e.clientY - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height * 0.5);

        const dx = relX * 14;
        const dy = relY * 10;
        const mag = Math.min(1.2, Math.hypot(relX, relY));
        const scaleX = 1 + mag * 0.08;
        const scaleY = 1 - mag * 0.04;
        const skewX = relX * relY * -4;

        el.style.transition = 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}) skewX(${skewX.toFixed(2)}deg)`;
      };

      const onLeave = () => {
        // Elastic jelly rebound on release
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

    return () => cleanups.forEach((fn) => fn());
  }, [reducedMotion]);
}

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

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  size: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Interactive Constellation Particle Field + Click Shockwave Ripples.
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
    const shockwaves: Shockwave[] = [];

    const seed = (w: number, h: number) => {
      particles.length = 0;
      const count = w < 768 ? 140 : 320;
      for (let i = 0; i < count; i++) {
        const bx = Math.random() * w;
        const by = Math.random() * h;
        particles.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: 1.1 + Math.random() * 1.9,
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
    const onDown = (e: PointerEvent) => {
      shockwaves.push({ x: e.clientX, y: e.clientY, radius: 8, alpha: 0.55 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });

    let raf = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.0007;

      ctx.clearRect(0, 0, w, h);

      const sec = sectionRef.current;
      const onDark = sec === 'identity' || sec === 'laboratory' || sec === 'human';
      const inkRgb = onDark ? '223, 255, 0' : '8, 9, 8';

      ctx.fillStyle = `rgba(${inkRgb}, 0.28)`;
      ctx.strokeStyle = `rgba(${inkRgb}, 0.16)`;
      ctx.lineWidth = 0.8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.baseX += p.vx;
        p.baseY += p.vy;

        if (p.baseX < 0) p.baseX = w;
        if (p.baseX > w) p.baseX = 0;
        if (p.baseY < 0) p.baseY = h;
        if (p.baseY > h) p.baseY = 0;

        const waveX = Math.sin(t + i * 0.2) * 3.5;
        const waveY = Math.cos(t + i * 0.2) * 3.5;

        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist < 150 && dist > 0.1) {
          const force = (150 - dist) / 150;
          p.x += (dx / dist) * force * 6.5;
          p.y += (dy / dist) * force * 6.5;

          // Connect constellation synapse line near pointer
          if (i % 2 === 0) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        } else {
          p.x += (p.baseX + waveX - p.x) * 0.06;
          p.y += (p.baseY + waveY - p.y) * 0.06;
        }

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      // Expanding click shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += 7.5;
        sw.alpha *= 0.93;
        if (sw.alpha < 0.02) {
          shockwaves.splice(s, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${inkRgb}, ${sw.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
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

/**
 * Draws an interactive sticky jelly substance bridging between `[data-magnetic]` buttons
 * and the cursor when hovering nearby, keeping the native browser cursor unobstructed.
 */
export const MagneticJellyBridge: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dropRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let activeEl: HTMLElement | null = null;
    let mx = 0;
    let my = 0;
    let jx = 0;
    let jy = 0;
    let strength = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const hit = (e.target as HTMLElement | null)?.closest('[data-magnetic]') as HTMLElement | null;
      if (hit) {
        if (activeEl !== hit) {
          jx = mx;
          jy = my;
        }
        activeEl = hit;
      } else {
        // Detect nearby magnetic buttons within 42px outside their border so jelly stretches outside the border!
        let closest: HTMLElement | null = null;
        let bestDist = Infinity;
        const candidates = document.querySelectorAll<HTMLElement>('[data-magnetic]');
        candidates.forEach((el) => {
          const r = el.getBoundingClientRect();
          const cx = Math.max(r.left, Math.min(mx, r.right));
          const cy = Math.max(r.top, Math.min(my, r.bottom));
          const edgeDist = Math.hypot(mx - cx, my - cy);
          if (edgeDist < 42 && edgeDist < bestDist) {
            bestDist = edgeDist;
            closest = el;
          }
        });
        activeEl = closest;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const path = pathRef.current;
      const drop = dropRef.current;
      const svg = svgRef.current;
      if (!path || !drop || !svg) return;

      if (activeEl) {
        strength += (1 - strength) * 0.25;
        jx += (mx - jx) * 0.45;
        jy += (my - jy) * 0.45;
      } else {
        strength += (0 - strength) * 0.2;
      }

      if (strength < 0.03 || !activeEl) {
        svg.style.opacity = '0';
        return;
      }

      const rect = activeEl.getBoundingClientRect();
      const bx = rect.left + rect.width * 0.5;
      const by = rect.top + rect.height * 0.5;
      const halfW = rect.width * 0.5;
      const halfH = rect.height * 0.5;

      const dx = jx - bx;
      const dy = jy - by;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / dist;
      const ny = dx / dist;

      // Project anchor cleanly onto the button's exact outer border edge (slightly tucked 3px inside so zero gap)
      const borderScale = 1 / Math.max(0.001, Math.abs(dx) / Math.max(1, halfW - 3), Math.abs(dy) / Math.max(1, halfH - 3));
      const clampedScale = Math.min(1, borderScale);
      const ax = bx + dx * clampedScale;
      const ay = by + dy * clampedScale;

      const stretchDist = Math.hypot(jx - ax, jy - ay);
      const baseR = Math.min(24, Math.max(12, halfH * 0.82)) * strength;
      const tipR = Math.max(4.5, 7.5 - stretchDist * 0.04) * strength;

      const midX = (ax + jx) * 0.5;
      const midY = (ay + jy) * 0.5;
      const neck = Math.max(2.0, Math.min(baseR, tipR) * 0.36);

      const d = [
        `M ${(ax + nx * baseR).toFixed(1)} ${(ay + ny * baseR).toFixed(1)}`,
        `Q ${(midX + nx * neck).toFixed(1)} ${(midY + ny * neck).toFixed(1)} ${(jx + nx * tipR).toFixed(1)} ${(jy + ny * tipR).toFixed(1)}`,
        `L ${(jx - nx * tipR).toFixed(1)} ${(jy - ny * tipR).toFixed(1)}`,
        `Q ${(midX - nx * neck).toFixed(1)} ${(midY - ny * neck).toFixed(1)} ${(ax - nx * baseR).toFixed(1)} ${(ay - ny * baseR).toFixed(1)}`,
        'Z',
      ].join(' ');

      path.setAttribute('d', d);
      drop.setAttribute('cx', jx.toFixed(1));
      drop.setAttribute('cy', jy.toFixed(1));
      drop.setAttribute('r', tipR.toFixed(1));
      svg.style.opacity = String(Math.min(0.95, strength).toFixed(2));
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      style={{ opacity: 0, filter: 'url(#symbiote-goo)' }}
      className="pointer-events-none fixed inset-0 z-[55] w-full h-full transition-opacity duration-150"
    >
      <path ref={pathRef} fill="#080908" stroke="#DFFF00" strokeWidth="1.2" />
      <circle ref={dropRef} fill="#080908" stroke="#DFFF00" strokeWidth="1.2" />
    </svg>
  );
};
