import React from 'react';
import { VOID_PROFILE } from '../../data/worksData';

export const HumanSection: React.FC = () => {
  return (
    <section
      id="human"
      data-section-index="5"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Clean Natural Portrait — ZERO weird circle spotlight cutting across forehead */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="relative w-full max-w-[390px] mx-auto aspect-[3/4] rounded-3xl overflow-hidden border border-black/10 bg-[#eae6dc] shadow-[0_18px_45px_rgba(20,20,19,0.08)] group">
            <img
              src="./anirudh-portrait.jpg"
              alt="Anirudh Janjirala portrait"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white">
              <span>{VOID_PROFILE.location}</span>
              <span>B.TECH CSE 2025</span>
            </div>
          </div>
        </div>

        {/* Authentic Bio */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>06</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>ABOUT ME</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.06]">
            A builder wired for{' '}
            <span className="font-organic-serif font-medium text-[#e13c14] text-[1.12em]">
              relentless verification
            </span>{' '}
            and quiet curiosity.
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#44403c] max-w-2xl">
            <p>
              I graduated in Computer Science &amp; Engineering (2025) and focus on building dependable full-stack web apps and reproducible ML pipelines — from commodity market analytics and chronological forecasting suites to real-time multi-asset paper trading.
            </p>
            <p>
              Contributing upstream Pull Requests to repositories like Red Hat AAP (`aap-demo`), Intel OpenVINO GenAI, and Keras taught me to read complex systems carefully, isolate exact root causes, and verify every edge case before shipping.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 font-mono text-xs">
            <div>
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                Location
              </span>
              <span className="text-[#141413] font-medium mt-1 block">Hyderabad, India</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                Degree
              </span>
              <span className="text-[#141413] font-medium mt-1 block">B.Tech CSE (2025)</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">
                Approach
              </span>
              <span className="text-[#e13c14] font-medium mt-1 block">Source-Verified Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
