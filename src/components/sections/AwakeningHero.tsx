import React from 'react';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { VOID_PROFILE } from '../../data/worksData';

interface AwakeningHeroProps {
  onExploreWorks: () => void;
  onGoContact: () => void;
}

export const AwakeningHero: React.FC<AwakeningHeroProps> = ({
  onExploreWorks,
  onGoContact,
}) => {
  return (
    <section
      id="awakening"
      data-section-index="0"
      className="relative z-10 min-h-[88vh] w-full px-5 sm:px-8 md:px-14 pt-28 pb-16 flex flex-col justify-between max-w-7xl mx-auto"
    >
      {/* Top Status Line */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#57534e]">
          <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
          <span className="text-[#141413] font-medium">{VOID_PROFILE.availability}</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#57534e]">
          {VOID_PROFILE.location}
        </span>
      </div>

      {/* Main Typography Stage (strictly contained, zero mobile clipping) */}
      <div className="my-auto py-10 md:py-16 space-y-6">
        <h1 className="font-display font-extrabold tracking-tight text-[#141413] leading-[0.92] text-[clamp(2.55rem,9vw,7.4rem)]">
          ANIRUDH
          <span className="block font-organic-serif font-medium text-[#e13c14] text-[clamp(2.6rem,8.4vw,6.8rem)] leading-[0.95] mt-1">
            Janjirala.
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-end">
          <div className="md:col-span-7 space-y-3 border-l-2 border-[#e13c14] pl-4 sm:pl-5">
            <p className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#141413] leading-snug">
              AI &amp; Full-Stack Software Engineer building production web systems, ML forecasting pipelines, and verified open-source tools.
            </p>
            <p className="text-sm sm:text-base text-[#57534e] leading-relaxed max-w-2xl">
              From institutional multi-asset paper trading (`Agam-Paper-Trading`) to upstream Pull Requests merged across Red Hat AAP, Intel OpenVINO GenAI, and Keras.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
            <button
              type="button"
              onClick={onExploreWorks}
              className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-xs sm:text-sm font-semibold text-[#f5f3ee] hover:bg-[#e13c14] transition-colors"
            >
              <span>View Projects &amp; PRs</span>
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#141413] hover:border-black/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Direct Email</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Quick Highlights Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-black/10 pt-6 font-mono text-xs">
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Flagship App</span>
          <a
            href="https://agam-paper-trading.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-1 font-medium text-[#141413] hover:text-[#e13c14]"
          >
            <span>Agam Trading</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Open Source</span>
          <span className="mt-1 block font-medium text-[#141413]">Red Hat · OpenVINO · Keras</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Core Stack</span>
          <span className="mt-1 block font-medium text-[#141413]">Python · TS · Next.js · FastAPI</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#78716c] uppercase tracking-wider">Education</span>
          <span className="mt-1 block font-medium text-[#141413]">B.Tech CSE (2025)</span>
        </div>
      </div>
    </section>
  );
};
