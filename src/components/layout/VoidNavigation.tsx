import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SECTION_INDEX, SectionId } from '../../types/portfolio';

interface VoidNavigationProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export const VoidNavigation: React.FC<VoidNavigationProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-black/10 bg-[#f5f3ee]/88 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#awakening"
          onClick={(e) => {
            e.preventDefault();
            go('awakening');
          }}
          className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#141413]"
        >
          <span>anirudh</span>
          <span className="h-2 w-2 rounded-full bg-[#e13c14]" />
        </a>

        {/* Desktop Direct Single-Click Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {SECTION_INDEX.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#141413] text-[#f5f3ee]'
                    : 'text-[#57534e] hover:text-[#141413] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#exit"
            onClick={(e) => {
              e.preventDefault();
              go('exit');
            }}
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#e13c14] text-white text-xs font-semibold hover:bg-[#c5320f] transition-colors"
          >
            Direct Email
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 bg-white text-xs font-medium text-[#141413]"
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Simple Accessible Mobile / Tablet Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-black/10 bg-[#f5f3ee] px-5 py-4 space-y-1 shadow-lg"
        >
          {SECTION_INDEX.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active ? 'bg-[#141413] text-[#f5f3ee]' : 'text-[#141413] hover:bg-black/5'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs opacity-60">{item.num}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
