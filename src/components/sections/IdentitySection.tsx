import React from 'react';
import { VOID_PROFILE } from '../../data/worksData';

export const IdentitySection: React.FC = () => {
  return (
    <section
      id="identity"
      data-section-index="1"
      className="relative z-10 w-full px-5 sm:px-8 md:px-14 py-20 md:py-28 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 space-y-7">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e13c14]">
            <span>02</span>
            <span className="h-px w-8 bg-[#e13c14]/50" />
            <span>THE IDENTITY</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141413] leading-[1.06]">
            Curious about how{' '}
            <span className="font-organic-serif font-medium text-[#e13c14] text-[1.12em]">
              intelligence
            </span>{' '}
            behaves across full-stack code &amp; data.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-black/10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78716c]">
                01 // FOUNDATION
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                {VOID_PROFILE.education}. Built solid grounding across Python, SQL, statistical validation, data cleaning, and Scikit-learn ML workflows.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78716c]">
                02 // EXECUTION
              </p>
              <p className="text-sm leading-relaxed text-[#44403c]">
                From designing FastAPI + Next.js architectures down to resolving subtle edge bugs in Red Hat Ansible tooling, OpenVINO GenAI, and Keras.
              </p>
            </div>
          </div>
        </div>

        {/* Right: User's Cleaned Stylized Portrait (ZERO 3D Live model!) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[400px] rounded-[2rem] border border-black/10 bg-gradient-to-b from-[#eae6dc] to-[#dfdad0] pt-6 px-4 overflow-hidden shadow-[0_20px_50px_rgba(20,20,19,0.06)]">
            <img
              src="./anirudh-avatar.png"
              alt="Anirudh Janjirala stylized character portrait"
              className="w-full h-auto max-h-[460px] object-contain mx-auto block select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
