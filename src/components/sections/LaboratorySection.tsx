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
      className="relative z-10 min-h-screen w-full px-6 md:px-14 py-24 md:py-32 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#eae6df]/12 pb-6">
          <div>
            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6] mb-3">
              <span>04</span>
              <span className="h-px w-10 bg-[#8b5cf6]/50" />
              <span>THE LABORATORY · EXPERIMENTAL DISCIPLINES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#eae6df]">
              CAPABILITIES IN{' '}
              <span className="font-organic-serif font-medium text-[#9e9a92]">Motion</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9a92]">
            SELECT ANY CELL CLUSTER · ZERO FAKE METRICS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Discipline Selector */}
          <div className="lg:col-span-6 divide-y divide-[#eae6df]/10 border-t border-b border-[#eae6df]/10">
            {LAB_DISCIPLINES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor="magnetic"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className="group w-full py-4 flex items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs transition-colors ${
                        isSelected ? 'text-[#c8ff00]' : 'text-[#9e9a92]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight transition-all ${
                        isSelected
                          ? 'text-[#eae6df] translate-x-2'
                          : 'text-[#9e9a92] group-hover:text-[#eae6df]'
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <span
                    className={`h-2 w-2 rounded-full transition-all ${
                      isSelected
                        ? 'bg-[#c8ff00] shadow-[0_0_12px_#c8ff00] scale-125'
                        : 'bg-[#eae6df]/15'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Typographic Cluster Readout */}
          <div className="lg:col-span-6 rounded-[1.75rem] border border-[#eae6df]/15 bg-[#0b0c10]/90 p-7 sm:p-10 space-y-8">
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8b5cf6]">
                ACTIVE CELL // {current.num} — {current.category}
              </div>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#eae6df] leading-snug">
                {current.essence}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {current.tokens.map((token) => (
                <span
                  key={token}
                  className="px-3.5 py-2 rounded-full border border-[#eae6df]/15 bg-[#050507] font-mono text-xs text-[#eae6df] hover:border-[#8b5cf6] transition-colors"
                >
                  {token}
                </span>
              ))}
            </div>

            <div className="pt-6 border-t border-[#eae6df]/12 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e9a92]">
                OBSERVABLE PROOF
              </p>
              <p className="text-sm leading-relaxed text-[#eae6df]/85">{current.proofNote}</p>
              {current.proofUrl && (
                <a
                  href={current.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="explore"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c8ff00] hover:underline"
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
