import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface NodePt {
  x: number;
  y: number;
  r: number;
}

export const LivingCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) {
      setEnabled(false);
      document.body.classList.remove('void-cursor-active');
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      const ok = mq.matches;
      setEnabled(ok);
      document.body.classList.toggle('void-cursor-active', ok);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      document.body.classList.remove('void-cursor-active');
    };
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = -120;
    let my = -120;
    let visible = false;
    let modeLabel = '';
    let isInteractive = false;
    let magneticTarget: { x: number; y: number } | null = null;

    const trail: NodePt[] = Array.from({ length: 12 }, (_, idx) => ({
      x: mx,
      y: my,
      r: Math.max(1.8, 10 - idx * 0.7),
    }));

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      visible = true;

      const el = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button');
      if (el instanceof HTMLElement) {
        isInteractive = true;
        const tag = el.dataset.cursor || '';
        modeLabel =
          tag === 'inspect'
            ? 'INSPECT'
            : tag === 'drag'
            ? 'ORBIT'
            : tag === 'explore'
            ? 'EXPLORE'
            : tag === 'transmit'
            ? 'SIGNAL'
            : '';
        if (el.dataset.cursor === 'magnetic') {
          const rect = el.getBoundingClientRect();
          magneticTarget = {
            x: rect.left + rect.width * 0.5,
            y: rect.top + rect.height * 0.5,
          };
        } else {
          magneticTarget = null;
        }
      } else {
        isInteractive = false;
        modeLabel = '';
        magneticTarget = null;
      }
    };

    const onLeave = () => {
      visible = false;
    };

    const onClickRefresh = () => {
      window.setTimeout(() => {
        if (!visible) return;
        const under = document.elementFromPoint(mx, my)?.closest('[data-cursor], a, button');
        if (under instanceof HTMLElement) {
          isInteractive = true;
          const tag = under.dataset.cursor || '';
          modeLabel =
            tag === 'inspect'
              ? 'INSPECT'
              : tag === 'drag'
              ? 'ORBIT'
              : tag === 'explore'
              ? 'EXPLORE'
              : tag === 'transmit'
              ? 'SIGNAL'
              : '';
        } else {
          isInteractive = false;
          modeLabel = '';
          magneticTarget = null;
        }
      }, 60);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onClickRefresh, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!visible) return;

      const aimX = magneticTarget ? mx * 0.72 + magneticTarget.x * 0.28 : mx;
      const aimY = magneticTarget ? my * 0.72 + magneticTarget.y * 0.28 : my;

      // Update spring-linked fluid droplets
      trail[0].x += (aimX - trail[0].x) * 0.38;
      trail[0].y += (aimY - trail[0].y) * 0.38;
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.42;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.42;
      }

      const speed = Math.hypot(aimX - trail[2].x, aimY - trail[2].y);
      const headRadius = isInteractive ? 17 : Math.max(7, Math.min(13, 9 + speed * 0.08));

      // Organic black liquid droplets + subtle metallic-violet rim
      ctx.save();
      for (let i = trail.length - 1; i >= 0; i--) {
        const pt = trail[i];
        const rad = i === 0 ? headRadius : Math.max(1.5, pt.r * (isInteractive ? 0.65 : 0.95));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? 'rgba(5, 5, 7, 0.85)' : `rgba(234, 230, 223, ${0.14 - i * 0.01})`;
        ctx.fill();
      }

      // Outer razor biological halo around head pointer
      ctx.beginPath();
      ctx.arc(trail[0].x, trail[0].y, headRadius, 0, Math.PI * 2);
      ctx.strokeStyle = isInteractive ? 'rgba(200, 255, 0, 0.85)' : 'rgba(234, 230, 223, 0.65)';
      ctx.lineWidth = isInteractive ? 1.4 : 1.0;
      ctx.stroke();

      // Tiny inner core spark
      ctx.beginPath();
      ctx.arc(aimX, aimY, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = isInteractive ? '#c8ff00' : '#eae6df';
      ctx.fill();

      if (modeLabel) {
        ctx.font = '500 9px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#c8ff00';
        ctx.fillText(modeLabel, trail[0].x + headRadius + 8, trail[0].y + 3);
      }
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onClickRefresh);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none"
    />
  );
};
