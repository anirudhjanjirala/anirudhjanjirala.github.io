import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LAB_DISCIPLINES } from '../../data/worksData';

export const LaboratorySection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(LAB_DISCIPLINES[0].id);
  const current = LAB_DISCIPLINES.find((d) => d.id === activeId) ?? LAB_DISCIPLINES[0];

  return (
    <section
      id="laboratory"
      data-section-index="3"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14] mb-3">
              <span>04</span>
              <span className="h-px w-8 bg-[#e13c14]/50" />
              <span>SKILLS &amp; CAPABILITIES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413]">
              Disciplines in{' '}
              <span className="font-organic-serif font-medium text-[#57534e]">Practice</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716c]">
            CLICK OR HOVER ANY DISCIPLINE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive List */}
          <div className="lg:col-span-6 divide-y divide-black/10 border-t border-b border-black/10">
            {LAB_DISCIPLINES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className="group w-full py-4 flex items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'text-[#e13c14] font-semibold' : 'text-[#78716c]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-all ${
                        isSelected
                          ? 'text-[#141413] translate-x-1.5'
                          : 'text-[#57534e] group-hover:text-[#141413]'
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#e13c14]' : 'bg-black/12'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Light Studio Detail Panel */}
          <div className="lg:col-span-6 rounded-3xl border border-black/10 bg-white p-7 sm:p-9 shadow-[0_10px_36px_rgba(20,20,19,0.04)] space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e13c14] font-medium">
                {current.num} · {current.category}
              </div>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#141413] leading-snug">
                {current.essence}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {current.tokens.map((token) => (
                <span
                  key={token}
                  className="px-3.5 py-1.5 rounded-full border border-black/10 bg-[#f5f3ee] font-mono text-xs text-[#292524]"
                >
                  {token}
                </span>
              ))}
            </div>

            <div className="pt-5 border-t border-black/10 space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78716c]">
                Verified Project Proof
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">{current.proofNote}</p>
              {current.proofUrl && (
                <a
                  href={current.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#e13c14] hover:underline font-medium"
                >
                  <span>Verify on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
