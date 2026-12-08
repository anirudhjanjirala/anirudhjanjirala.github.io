import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const EdgeTendrils: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 28;
      ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 28;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const loop = () => {
      raf = requestAnimationFrame(loop);
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      setOffset({ x: Number(cx.toFixed(2)), y: Number(cy.toFixed(2)) });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="fixed inset-0 z-[2] w-full h-full pointer-events-none opacity-45"
    >
      {/* Upper-Left Reactive Symbiotic Filaments */}
      <path
        d={`M -20 90 C ${110 + offset.x * 1.4} ${40 + offset.y}, ${210 - offset.x} ${180 + offset.y * 1.2}, ${330 + offset.x * 0.6} ${70 + offset.y * 0.5}`}
        fill="none"
        stroke="rgba(139, 92, 246, 0.22)"
        strokeWidth="1.2"
      />
      <path
        d={`M -10 150 C ${90 + offset.x} ${220 + offset.y * 0.8}, ${180 + offset.x * 1.3} ${120 - offset.y}, ${260 + offset.x * 0.8} 210`}
        fill="none"
        stroke="rgba(234, 230, 223, 0.1)"
        strokeWidth="0.9"
      />

      {/* Lower-Right Creeping Tendrils */}
      <path
        d={`M 1460 760 C ${1310 - offset.x * 1.3} ${690 - offset.y}, ${1210 + offset.x * 0.9} ${840 - offset.y * 1.1}, ${1090 - offset.x * 0.7} ${750 - offset.y * 0.5}`}
        fill="none"
        stroke="rgba(139, 92, 246, 0.2)"
        strokeWidth="1.2"
      />
      <path
        d={`M 1460 830 C ${1340 - offset.x} ${870 - offset.y}, ${1260 - offset.x * 1.2} ${740 + offset.y * 0.8}, ${1180 - offset.x * 0.6} 865`}
        fill="none"
        stroke="rgba(234, 230, 223, 0.08)"
        strokeWidth="0.8"
      />
    </svg>
  );
};
