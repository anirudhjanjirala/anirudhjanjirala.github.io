import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { VOID_PROFILE } from '../../data/worksData';
import { IdentityFaceWireframe } from '../void/IdentityFaceWireframe';

export const IdentitySection: React.FC = () => {
  const [wireMode, setWireMode] = useState<'natural' | 'blueprint'>('natural');

  return (
    <section
      id="identity"
      data-section-index="1"
      className="relative z-10 min-h-screen w-full px-6 md:px-14 py-24 md:py-32 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Staggered Editorial Statements */}
        <div className="lg:col-span-7 space-y-10">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#8b5cf6]">
            <span>02</span>
            <span className="h-px w-10 bg-[#8b5cf6]/50" />
            <span>THE IDENTITY · ANATOMY OF CURIOSITY</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#eae6df] leading-[1.03]"
          >
            Curious about how{' '}
            <span className="font-organic-serif font-medium text-[#8b5cf6] text-[1.1em]">
              intelligence
            </span>{' '}
            behaves when code meets motion.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#eae6df]/12">
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e9a92]">
                01 // FOUNDATION
              </p>
              <p className="text-sm leading-relaxed text-[#eae6df]/85">
                {VOID_PROFILE.education}. Trained across Python, SQL, statistical validation, and machine learning preprocessing — building from first principles instead of copying boilerplate.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e9a92]">
                02 // OBSESSION
              </p>
              <p className="text-sm leading-relaxed text-[#eae6df]/85">
                Bridging clean algorithmic backends with interfaces that feel perceptive, spatial, and alive — verifying every model output and open-source PR down to edge cases.
              </p>
            </div>
          </div>

          {/* Interactive 3D Face Telemetry Readout */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#eae6df]/10">
            <span className="font-mono text-[11px] text-[#9e9a92]">
              INTERACTIVE RECONSTRUCTION · DRAG SPECIMEN RIGHT
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-cursor="magnetic"
                onClick={() => setWireMode('natural')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                  wireMode === 'natural'
                    ? 'bg-[#eae6df] text-[#050507] border-[#eae6df]'
                    : 'border-[#eae6df]/20 text-[#9e9a92] hover:text-[#eae6df]'
                }`}
              >
                Natural Wire
              </button>
              <button
                type="button"
                data-cursor="magnetic"
                onClick={() => setWireMode('blueprint')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                  wireMode === 'blueprint'
                    ? 'bg-[#8b5cf6] text-[#eae6df] border-[#8b5cf6]'
                    : 'border-[#eae6df]/20 text-[#9e9a92] hover:text-[#eae6df]'
                }`}
              >
                Violet Topology
              </button>
            </div>
          </div>
        </div>

        {/* Organic Viewport Housing Your Reconstructed Exact 3D Face Wireframe */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[420px] h-[420px] sm:h-[470px] rounded-[2rem] border border-[#eae6df]/15 bg-[#08090d]/85 overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.08)]">
            <div className="absolute top-4 left-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e9a92] pointer-events-none">
              NEURAL-DEPTH MESH // 8,257 SEGMENTS
            </div>
            <IdentityFaceWireframe mode={wireMode} />
            <div className="absolute bottom-3 inset-x-4 flex items-center justify-between font-mono text-[10px] text-[#9e9a92] pointer-events-none">
              <span>PORTRAIT TOPOLOGY</span>
              <span className="text-[#c8ff00]">3D LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
