import React, { useState } from 'react';
import { VOID_PROFILE } from '../../data/worksData';

export const HumanSection: React.FC = () => {
  const [lens, setLens] = useState({ x: 50, y: 40, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLens({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="human"
      data-section-index="5"
      className="relative z-10 w-full px-6 md:px-14 py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Masked Organic Portrait Reveal */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setLens((prev) => ({ ...prev, active: false }))}
            data-cursor="inspect"
            className="relative w-full max-w-[400px] mx-auto aspect-[3/4] rounded-[2rem] overflow-hidden border border-[#eae6df]/15 bg-[#0b0c10]"
          >
            {/* Base monochrome deep editorial layer */}
            <img
              src="./anirudh-portrait.jpg"
              alt="Anirudh Janjirala portrait"
              loading="lazy"
              className="w-full h-full object-cover grayscale contrast-125 brightness-75 transition-transform duration-700"
            />
            {/* Organic cursor color reveal layer */}
            <img
              src="./anirudh-portrait.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{
                clipPath: lens.active
                  ? `circle(26% at ${lens.x}% ${lens.y}%)`
                  : 'circle(16% at 50% 35%)',
              }}
              className="absolute inset-0 w-full h-full object-cover transition-[clip-path] duration-300 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 inset-x-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#eae6df]/80">
              <span>{VOID_PROFILE.location}</span>
              <span className="text-[#8b5cf6]">HOVER / TOUCH TO REVEAL</span>
            </div>
          </div>
        </div>

        {/* Authentic Mindset Without Fabricated Backstory */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6]">
            <span>06</span>
            <span className="h-px w-10 bg-[#8b5cf6]/50" />
            <span>THE HUMAN SIDE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#eae6df] leading-[1.04]">
            A builder wired for{' '}
            <span className="font-organic-serif font-medium text-[#c8ff00]">
              relentless verification
            </span>{' '}
            and quiet curiosity.
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#eae6df]/80 max-w-2xl">
            <p>
              I graduated in Computer Science &amp; Engineering (2025) in Warangal / Hyderabad and spent my time dissecting real systems — from commodity market data integrity and ML holdout testing to reading open-source C++ &amp; Python PRs across Red Hat AAP, OpenVINO GenAI, and Keras.
            </p>
            <p>
              Whether debugging config precedence edge cases or shaping interactive WebGL interfaces, I prefer honest engineering over inflated hype: understand how the machine thinks, strip away what feels artificial, and keep refining until the work speaks for itself.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#eae6df]/12 font-mono text-xs">
            <div>
              <span className="block text-[10px] text-[#9e9a92] uppercase tracking-wider">
                ROOTS
              </span>
              <span className="text-[#eae6df] mt-1 block">Hyderabad, India</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#9e9a92] uppercase tracking-wider">
                DEGREE
              </span>
              <span className="text-[#eae6df] mt-1 block">B.Tech CSE (2025)</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#9e9a92] uppercase tracking-wider">
                PRINCIPLES
              </span>
              <span className="text-[#c8ff00] mt-1 block">First-Principles &amp; Honesty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
