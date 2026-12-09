import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ProjectVisualPreviewProps {
  projectId: string;
  reducedMotion: boolean;
}

const PR_SNIPPETS = [
  {
    id: '#390',
    title: 'has_signature_failure(catalog_name)',
    diff: '+ forward catalog_name to diagnostic reporter for exact CatalogSource attribution',
  },
  {
    id: '#391',
    title: 'x-env vs x-env-legacy precedence',
    diff: '+ enforce canonical x-env override priority over deprecated x-env-legacy keys',
  },
  {
    id: '#392',
    title: 'empty legacy schema protection',
    diff: '+ skip empty string legacy values during migration to preserve schema defaults',
  },
];

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({
  projectId,
  reducedMotion,
}) => {
  const [selectedPr, setSelectedPr] = useState(0);

  if (projectId === 'agam-paper-trading') {
    return (
      <div className="relative h-28 sm:h-40 md:h-48 rounded-2xl border border-[#DFFF00]/30 bg-[#080908] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
          <span>MULTI-ASSET TERMINAL STREAM</span>
          <span className="inline-flex items-center gap-1.5 text-[#DFFF00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFFF00] animate-pulse" />
            POLARS // FASTAPI
          </span>
        </div>

        <svg viewBox="0 0 360 110" className="w-full h-16 sm:h-24 md:h-28">
          <path
            d="M0,90 Q45,58 90,72 T180,44 T270,56 T360,22"
            fill="none"
            stroke="#DFFF00"
            strokeWidth="2.5"
          />
          <motion.path
            d="M0,78 Q60,92 120,60 T240,68 T360,36"
            fill="none"
            stroke="#DFFF00"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            animate={reducedMotion ? undefined : { strokeDashoffset: [0, -32] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#FFF8E8]/75 border-t border-white/10 pt-2">
          <span>EQUITIES · CRYPTO · FOREX</span>
          <span className="text-[#DFFF00]">LLM SENTIMENT + TAX ENGINE</span>
        </div>
      </div>
    );
  }

  if (projectId === 'openvino-keras-prs') {
    const tensorCells = Array.from({ length: 12 }, (_, idx) => idx);
    return (
      <div className="relative h-28 sm:h-40 md:h-48 rounded-2xl border border-[#DFFF00]/30 bg-[#080908] text-[#FFF8E8] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
          <span>TENSOR OPS &amp; TOKEN PIPELINE</span>
          <span className="text-[#DFFF00]">C++ / PYTHON</span>
        </div>

        <div className="grid grid-cols-6 gap-1 sm:gap-2 my-auto">
          {tensorCells.map((cell) => (
            <motion.div
              key={cell}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      borderColor:
                        cell % 4 === 0
                          ? ['rgba(223,255,0,0.3)', 'rgba(223,255,0,0.9)', 'rgba(223,255,0,0.3)']
                          : ['rgba(223,255,0,0.2)', 'rgba(223,255,0,0.8)', 'rgba(223,255,0,0.2)'],
                    }
              }
              transition={{ duration: 2.1, delay: cell * 0.1, repeat: Infinity }}
              className="h-6 sm:h-8 md:h-9 rounded-md sm:rounded-lg border bg-[#141612] flex items-center justify-center font-mono text-[8px] sm:text-[10px] text-[#DFFF00]"
            >
              {cell === 0 ? '1-TOK' : `D${cell}`}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#FFF8E8]/75 border-t border-white/10 pt-2">
          <span>OPENVINO GENAI #5081</span>
          <span className="text-[#DFFF00]">KERAS #24409</span>
        </div>
      </div>
    );
  }

  if (projectId === 'commodity-forecasting') {
    return (
      <div className="relative h-28 sm:h-40 md:h-48 rounded-2xl border border-[#DFFF00]/30 bg-[#080908] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
          <span>26-WEEK WALK-FORWARD HOLDOUT</span>
          <span className="text-[#DFFF00]">7 AUTOML FAMILIES</span>
        </div>

        <svg viewBox="0 0 360 110" className="w-full h-16 sm:h-24 md:h-28">
          <line x1="230" y1="8" x2="230" y2="104" stroke="#DFFF00" strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="236" y="20" fill="#DFFF00" fontSize="9" fontFamily="IBM Plex Mono">
            NO-LEAK HOLDOUT →
          </text>
          <path
            d="M10,72 C70,40 120,88 180,55 C215,38 230,48 250,42 C285,34 320,25 350,30"
            fill="none"
            stroke="#FFF8E8"
            strokeOpacity="0.4"
            strokeWidth="1.6"
          />
          <motion.path
            d="M10,78 C68,62 125,30 185,58 C218,70 232,46 260,38 C295,28 325,18 352,22"
            fill="none"
            stroke="#DFFF00"
            strokeWidth="2.6"
            animate={reducedMotion ? undefined : { strokeOpacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </svg>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#FFF8E8]/75 border-t border-white/10 pt-2">
          <span>SHA-256 HASHED DATA</span>
          <span className="text-[#DFFF00]">MAE · RMSE · MAPE · MASE</span>
        </div>
      </div>
    );
  }

  if (projectId === 'redhat-aap-demo') {
    const active = PR_SNIPPETS[selectedPr];
    return (
      <div className="relative h-28 sm:h-40 md:h-48 rounded-2xl border border-[#DFFF00]/30 bg-[#080908] text-[#FFF8E8] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
            MERGED PATCH INSPECTOR
          </span>
          <div className="flex gap-1.5">
            {PR_SNIPPETS.map((pr, idx) => (
              <button
                key={pr.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPr(idx);
                }}
                className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold transition-colors ${
                  selectedPr === idx
                    ? 'bg-[#DFFF00] text-[#080908]'
                    : 'bg-[#141612] text-[#FFF8E8]/70 hover:text-[#DFFF00]'
                }`}
              >
                {pr.id}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#141612] border border-[#DFFF00]/25 p-2 sm:p-3 font-mono text-[10px] sm:text-xs space-y-1 my-auto">
          <div className="text-[#DFFF00] font-semibold truncate">{active.title}</div>
          <div className="text-[10px] sm:text-[11px] text-[#FFF8E8]/85 leading-snug line-clamp-2">{active.diff}</div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#FFF8E8]/65 border-t border-white/10 pt-2">
          <span>REDHATOFFICIAL / AAP-DEMO</span>
          <span className="text-[#DFFF00] font-bold">3 MERGED UPSTREAM</span>
        </div>
      </div>
    );
  }

  const tables = ['commodities', 'prices_raw', 'fx_rates', 'norm_usd', 'ai_verified'];
  return (
    <div className="relative h-28 sm:h-40 md:h-48 rounded-2xl border border-[#DFFF00]/30 bg-[#080908] text-[#FFF8E8] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#DFFF00]">
        <span>5-TABLE SQLITE PIPELINE</span>
        <span className="text-[#DFFF00]">IQR + USDA VERIFIED</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 my-auto">
        {tables.map((tbl, i) => (
          <motion.div
            key={tbl}
            animate={
              reducedMotion
                ? undefined
                : { borderColor: ['rgba(223,255,0,0.3)', 'rgba(223,255,0,0.9)', 'rgba(223,255,0,0.3)'] }
            }
            transition={{ duration: 2.5, delay: i * 0.25, repeat: Infinity }}
            className="px-2.5 py-1.5 rounded-lg border bg-[#141612] font-mono text-[10px] text-[#DFFF00]"
          >
            {tbl}
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#FFF8E8]/75 border-t border-white/10 pt-2">
        <span>WORLD BANK + FX ATTRIBUTION</span>
        <span className="text-[#DFFF00]">FACT-CHECKED REPORTING</span>
      </div>
    </div>
  );
};
