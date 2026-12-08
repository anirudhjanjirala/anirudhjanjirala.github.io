import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const LightMotionCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.35;
    let curX = mx;
    let curY = my;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const t = now * 0.0008;
      curX += (mx - curX) * 0.08;
      curY += (my - curY) * 0.08;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Soft warm vermilion & stone light wash following pointer smoothly
      const g1 = ctx.createRadialGradient(curX, curY, 16, curX, curY, Math.max(w, h) * 0.42);
      g1.addColorStop(0, 'rgba(225, 60, 20, 0.06)');
      g1.addColorStop(0.55, 'rgba(218, 211, 198, 0.20)');
      g1.addColorStop(1, 'rgba(245, 243, 238, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Subtle living architectural lattice dots that wave gently toward cursor
      const gap = w < 640 ? 44 : 52;
      const scrollOffset = (window.scrollY * 0.12) % gap;

      for (let y = -gap; y < h + gap; y += gap) {
        const py = y - scrollOffset;
        for (let x = gap * 0.5; x < w; x += gap) {
          const dx = curX - x;
          const dy = curY - py;
          const dist = Math.hypot(dx, dy);
          const pull = Math.max(0, 1 - dist / 240);
          const wave = Math.sin(t + x * 0.015 + y * 0.015) * 2.2;
          const px = x + (dx / Math.max(20, dist)) * pull * 8 + wave;
          const ry = py + (dy / Math.max(20, dist)) * pull * 8;

          ctx.beginPath();
          ctx.arc(px, ry, 1.0 + pull * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = pull > 0.25 ? `rgba(225, 60, 20, ${0.14 + pull * 0.25})` : 'rgba(20, 20, 19, 0.09)';
          ctx.fill();
        }
      }
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
};
