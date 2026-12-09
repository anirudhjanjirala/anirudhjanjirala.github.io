import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const SymbioteCursor: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    document.body.classList.add('symbiote-cursor-active');

    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.5;
    let cx = tx;
    let cy = ty;

    const nodes = Array.from({ length: 5 }, () => ({ x: tx, y: ty }));
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest('a, button, [data-magnetic]') as HTMLElement | null;
      const head = headRef.current;
      const label = labelRef.current;
      if (head && label) {
        if (el) {
          head.dataset.state = 'hover';
          label.textContent = el.dataset.cursorLabel || 'OPEN';
        } else {
          head.dataset.state = 'idle';
          label.textContent = '';
        }
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const vx = tx - cx;
      const vy = ty - cy;
      cx += vx * 0.25;
      cy += vy * 0.25;

      const speed = Math.hypot(vx, vy);
      const stretch = 1 + Math.min(speed * 0.014, 0.5);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      if (headRef.current) {
        const isHover = headRef.current.dataset.state === 'hover';
        headRef.current.style.transform = isHover
          ? `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(1.12)`
          : `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${angle}deg) scaleX(${stretch}) scaleY(${Math.max(0.75, 1 / stretch)})`;
      }

      let px = cx;
      let py = cy;
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].x += (px - nodes[i].x) * (0.44 - i * 0.05);
        nodes[i].y += (py - nodes[i].y) * (0.44 - i * 0.05);
        px = nodes[i].x;
        py = nodes[i].y;

        const dom = trailRefs.current[i];
        if (dom) {
          const s = 1 - i * 0.16;
          dom.style.transform = `translate3d(${nodes[i].x}px, ${nodes[i].y}px, 0) translate(-50%, -50%) scale(${s})`;
        }
      }
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.body.classList.remove('symbiote-cursor-active');
    };
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#080908]/85 border border-[#DFFF00]/75 will-change-transform"
        />
      ))}

      <div
        ref={headRef}
        data-state="idle"
        className="fixed top-0 left-0 flex items-center justify-center rounded-full bg-[#080908] border-2 border-[#DFFF00] shadow-[0_0_10px_rgba(8,9,8,0.45)] will-change-transform transition-[width,height,background-color] duration-150 h-4 w-4 data-[state=hover]:h-7 data-[state=hover]:w-auto data-[state=hover]:px-2.5 data-[state=hover]:bg-[#DFFF00] data-[state=hover]:border-[#080908]"
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-bold tracking-widest text-[#080908] uppercase whitespace-nowrap"
        />
      </div>
    </div>
  );
};
