import { useState } from 'react';
import { Github } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { BrandLogo } from './components/BrandLogo';
import { HeroStage } from './components/HeroStage';
import { DarkroomCapabilities } from './components/DarkroomCapabilities';
import { ProcessCadence } from './components/ProcessCadence';
import { SelectedProof } from './components/SelectedProof';
import { DirectDispatch } from './components/DirectDispatch';

export function App() {
  const [selectedFocus, setSelectedFocus] = useState('');

  return (
    <div className="min-h-screen bg-[#F4F2ED] text-[#111111] selection:bg-[#FF3B00] selection:text-white pb-20 sm:pb-0">
      {/* Ultra-Clean Top Navigation (Zero Progress / Loading Bar) */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F4F2ED]/88 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-[1260px] mx-auto flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <BrandLogo size={32} />
            <span className="text-sm font-extrabold tracking-tight">{PROFILE.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#57534E]">
            <a href="#capabilities" className="hover:text-[#111111] transition-colors">
              Capabilities
            </a>
            <a href="#work" className="hover:text-[#111111] transition-colors">
              Selected Work
            </a>
            <a href="#contact" className="hover:text-[#111111] transition-colors">
              Direct Mail
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-black/15 bg-white/70 hover:border-black transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full bg-[#111111] text-[#F4F2ED] text-xs font-semibold hover:bg-[#FF3B00] transition-colors"
            >
              Start a Project
            </a>
          </div>
        </div>
      </header>

      <HeroStage />

      <DarkroomCapabilities
        onSelectFocus={(focusLabel) => {
          setSelectedFocus(focusLabel);
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ProcessCadence />

      <SelectedProof />

      <DirectDispatch selectedFocus={selectedFocus} />

      {/* Mobile Floating Navigation Pill */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#111111]/95 text-[#F4F2ED] border border-white/15 backdrop-blur-md shadow-xl text-xs font-semibold"
      >
        <a href="#top" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Home
        </a>
        <a href="#capabilities" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Demos
        </a>
        <a href="#work" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Work
        </a>
        <a href="#contact" className="px-3.5 py-2 rounded-full bg-[#FF3B00] text-white">
          Email
        </a>
      </nav>
    </div>
  );
}

export default App;
