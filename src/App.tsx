import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Github, Mail } from 'lucide-react';
import { CAPABILITIES, PROFILE } from './data/portfolioData';
import { BrandLogo } from './components/BrandLogo';
import { VelocityMarquee } from './components/VelocityMarquee';
import { InteractiveSandbox } from './components/InteractiveSandbox';
import { VerifiedWorkSection } from './components/VerifiedWorkSection';

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  // Smooth parallax motion on hero showcase card for both mobile & desktop
  const parallaxY = useTransform(scrollYProgress, [0, 0.35], [0, -56]);

  const [heroCapIdx, setHeroCapIdx] = useState(0);
  const [brief, setBrief] = useState('');
  const [copied, setCopied] = useState(false);

  // Auto-rotate hero capability gently unless tapped
  useEffect(() => {
    const id = setInterval(() => setHeroCapIdx((i) => (i + 1) % CAPABILITIES.length), 4200);
    return () => clearInterval(id);
  }, []);

  const activeCap = CAPABILITIES[heroCapIdx];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen subtle-grid relative selection:bg-[#FF5C1B] selection:text-white pb-20 sm:pb-0">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#FF5C1B] to-[#14B8A6]"
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B10]/85 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-[1220px] mx-auto flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5">
            <BrandLogo size={30} />
            <span className="text-sm font-extrabold tracking-tight">{PROFILE.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#9AA0B4]">
            <a href="#demos" className="hover:text-white transition-colors">
              Interactive Demos
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              GitHub Work
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-white/15 hover:border-white/35"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full bg-[#FF5C1B] text-white text-xs font-bold hover:opacity-95"
            >
              Start Build
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH SCROLL PARALLAX & INTERACTIVE CAPABILITY CARD */}
      <section id="top" className="relative py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF5C1B 0%, #14B8A6 55%, transparent 75%)' }}
        />

        <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12141E] border border-white/10 font-mono-tech text-[11px] uppercase tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span>Available for Freelance Projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl sm:text-6xl xl:text-[4.6rem] font-extrabold tracking-tight leading-[1.02]"
            >
              Fast{' '}
              <span className="font-serif-editorial italic font-normal text-[#FF5C1B] text-[1.08em]">websites</span>,
              smart AI &amp; custom apps.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="text-base sm:text-lg text-[#9AA0B4] max-w-xl leading-relaxed"
            >
              I partner with founders and businesses to design and ship responsive websites, AI integrations, and
              full-stack web applications — built cleanly for both mobile and desktop.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.55 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#demos"
                className="px-6 py-3.5 rounded-full bg-[#FF5C1B] text-white text-sm font-bold inline-flex items-center gap-2 hover:opacity-95"
              >
                <span>Try Interactive Demos</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="px-6 py-3.5 rounded-full border border-white/15 bg-[#12141E] text-sm font-semibold hover:border-white/35"
              >
                View GitHub Work
              </a>
            </motion.div>
          </div>

          {/* Right: Interactive Scroll-Parallax Capability Card */}
          <motion.div style={{ y: parallaxY }} className="lg:col-span-5">
            <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {CAPABILITIES.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => setHeroCapIdx(idx)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                    style={
                      heroCapIdx === idx
                        ? { backgroundColor: '#FF5C1B', color: '#FFFFFF' }
                        : { backgroundColor: 'rgba(255,255,255,0.06)', color: '#9AA0B4' }
                    }
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <motion.div
                key={activeCap.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#14B8A6]">
                  <span>TURNAROUND: {activeCap.timeline}</span>
                  <span>0{heroCapIdx + 1} / 03</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold leading-snug">{activeCap.headline}</h2>
                <ul className="space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm text-[#9AA0B4]">
                  {activeCap.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C1B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SCROLL-VELOCITY REACTIVE MARQUEE */}
      <VelocityMarquee />

      {/* INTERACTIVE SANDBOX: SITE PREVIEW, AI STREAM & ESTIMATOR */}
      <InteractiveSandbox
        onApplyScope={(scopeText) => {
          setBrief(scopeText);
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* VERIFIED GITHUB WORK */}
      <VerifiedWorkSection />

      {/* DIRECT CONTACT FOOTER (No LinkedIn) */}
      <footer id="contact" className="py-20 sm:py-28 px-4 sm:px-8 border-t border-white/10">
        <div className="max-w-[1220px] mx-auto surface-card rounded-3xl p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF5C1B]">
              03 // LET&apos;S BUILD
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to launch your{' '}
              <span className="font-serif-editorial italic font-normal text-[#14B8A6]">next project?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#9AA0B4] leading-relaxed max-w-md">
              Send a quick note about your website, AI integration, or web app. I respond directly with timeline and next
              steps.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={copyEmail}
                className="px-4 py-3 rounded-full bg-[#0A0B10] border border-white/15 font-mono-tech text-xs flex items-center gap-2 cursor-pointer hover:border-white/35"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#14B8A6]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied!' : PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-full bg-[#0A0B10] border border-white/15 font-mono-tech text-xs flex items-center gap-2 hover:border-white/35"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <textarea
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Tell me briefly about your website, AI feature, or web app..."
              className="w-full p-4 rounded-2xl bg-[#0A0B10] border border-white/15 text-sm outline-none resize-none focus:border-[#FF5C1B]"
            />

            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                'Website / AI App Inquiry'
              )}&body=${encodeURIComponent(brief || 'Hi Anirudh, I would like to discuss a project.')}`}
              className="w-full py-4 px-6 rounded-full bg-[#FF5C1B] text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="max-w-[1220px] mx-auto mt-10 px-2 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-xs text-[#64748B]">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>github.com/{PROFILE.handle}</span>
        </div>
      </footer>

      {/* Mobile Floating Thumb Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#12141E]/95 border border-white/15 backdrop-blur-md shadow-xl text-xs font-semibold"
      >
        <a href="#top" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Home
        </a>
        <a href="#demos" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Demos
        </a>
        <a href="#work" className="px-3.5 py-2 rounded-full hover:bg-white/10">
          Work
        </a>
        <a href="#contact" className="px-3.5 py-2 rounded-full bg-[#FF5C1B] text-white">
          Hire
        </a>
      </nav>
    </div>
  );
}

export default App;
