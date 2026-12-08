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
      const t = now * 0.0005;
      curX += (mx - curX) * 0.05;
      curY += (my - curY) * 0.05;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle warm editorial stone gradient following cursor gently
      const g1 = ctx.createRadialGradient(curX, curY, 20, curX, curY, Math.max(w, h) * 0.45);
      g1.addColorStop(0, 'rgba(225, 60, 20, 0.055)');
      g1.addColorStop(0.55, 'rgba(218, 211, 198, 0.22)');
      g1.addColorStop(1, 'rgba(245, 243, 238, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const x2 = w * (0.5 + Math.cos(t) * 0.22);
      const y2 = h * (0.65 + Math.sin(t * 0.8) * 0.15);
      const g2 = ctx.createRadialGradient(x2, y2, 10, x2, y2, Math.max(w, h) * 0.4);
      g2.addColorStop(0, 'rgba(37, 99, 235, 0.045)');
      g2.addColorStop(1, 'rgba(245, 243, 238, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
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
