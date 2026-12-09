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

interface ComicSpark {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  kind: 'star' | 'bolt' | 'diamond';
}

interface ComicPopBurst {
  x: number;
  y: number;
  label: string;
  scale: number;
  alpha: number;
  rot: number;
}

const COMIC_WORDS = ['ZAP!', 'POW!', 'SNAP!', 'BAM!', 'BOOM!'];

/**
 * Interactive Comic Action Field: floating comic sparks/stars that spin & scatter near cursor,
 * plus comic jagged starbursts ("ZAP!", "POW!", "SNAP!") on click/tap.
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

    const sparks: ComicSpark[] = [];
    const bursts: ComicPopBurst[] = [];

    const seed = (w: number, h: number) => {
      sparks.length = 0;
      const count = w < 768 ? 18 : 34;
      const kinds: ComicSpark['kind'][] = ['star', 'bolt', 'diamond'];
      for (let i = 0; i < count; i++) {
        const bx = Math.random() * w;
        const by = Math.random() * h;
        sparks.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.018,
          size: 5 + Math.random() * 6,
          kind: kinds[i % kinds.length],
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
    let wordIdx = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };
    const onDown = (e: PointerEvent) => {
      bursts.push({
        x: e.clientX,
        y: e.clientY,
        label: COMIC_WORDS[wordIdx % COMIC_WORDS.length],
        scale: 0.35,
        alpha: 1,
        rot: (Math.random() - 0.5) * 0.32,
      });
      wordIdx++;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });

    const drawSpark = (s: ComicSpark, color: string) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();

      if (s.kind === 'star') {
        for (let i = 0; i < 4; i++) {
          const ang = (i * Math.PI) / 4;
          ctx.moveTo(Math.cos(ang) * -s.size, Math.sin(ang) * -s.size);
          ctx.lineTo(Math.cos(ang) * s.size, Math.sin(ang) * s.size);
        }
      } else if (s.kind === 'bolt') {
        ctx.moveTo(-s.size * 0.3, -s.size);
        ctx.lineTo(s.size * 0.35, -s.size * 0.1);
        ctx.lineTo(-s.size * 0.1, -s.size * 0.1);
        ctx.lineTo(s.size * 0.3, s.size);
      } else {
        ctx.moveTo(0, -s.size * 0.85);
        ctx.lineTo(s.size * 0.65, 0);
        ctx.lineTo(0, s.size * 0.85);
        ctx.lineTo(-s.size * 0.65, 0);
        ctx.closePath();
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawComicBurst = (b: ComicPopBurst, onDark: boolean) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.scale(b.scale, b.scale);
      ctx.globalAlpha = b.alpha;

      // Jagged 10-point comic action starburst
      const spikes = 10;
      const outerR = 34;
      const innerR = 20;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i / (spikes * 2)) * Math.PI * 2;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = onDark ? '#DFFF00' : '#080908';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = onDark ? '#080908' : '#FFF8E8';
      ctx.stroke();

      ctx.fillStyle = onDark ? '#080908' : '#DFFF00';
      ctx.font = '700 13px "Bangers", "IBM Plex Mono", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, 0, 1);

      ctx.restore();
    };

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      const sec = sectionRef.current;
      const onDark = sec === 'identity' || sec === 'laboratory' || sec === 'human';
      const sparkColor = onDark ? 'rgba(223, 255, 0, 0.25)' : 'rgba(8, 9, 8, 0.22)';

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.baseX += s.vx;
        s.baseY += s.vy;
        s.rot += s.vRot;

        if (s.baseX < -20) s.baseX = w + 20;
        if (s.baseX > w + 20) s.baseX = -20;
        if (s.baseY < -20) s.baseY = h + 20;
        if (s.baseY > h + 20) s.baseY = -20;

        const dx = s.x - mx;
        const dy = s.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist < 140 && dist > 0.1) {
          const force = (140 - dist) / 140;
          s.x += (dx / dist) * force * 7;
          s.y += (dy / dist) * force * 7;
          s.rot += force * 0.12;
        } else {
          s.x += (s.baseX - s.x) * 0.06;
          s.y += (s.baseY - s.y) * 0.06;
        }

        drawSpark(s, sparkColor);
      }

      // Click / Tap Comic Action Bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.scale += (1.28 - b.scale) * 0.18;
        b.alpha *= 0.94;
        if (b.alpha < 0.03) {
          bursts.splice(i, 1);
          continue;
        }
        drawComicBurst(b, onDark);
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
