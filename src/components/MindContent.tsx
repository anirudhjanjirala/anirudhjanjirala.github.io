import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Mail, Send } from 'lucide-react';
import { PROFILE, VERIFIED_WORKS, VerifiedWork } from '../data/portfolioData';
import { BustRenderMode, MindNodeId } from '../types/mind';

interface MindContentProps {
  activeNode: MindNodeId | null;
  bustMode: BustRenderMode;
  autoSpin360: boolean;
  bustZoomClose: boolean;
  activeAngleDeg: number | null;
  onChangeBustMode: (mode: BustRenderMode) => void;
  onToggleAutoSpin: () => void;
  onToggleZoomClose: () => void;
  onSelectAngle: (deg: number) => void;
  onAskAbout: (prompt: string) => void;
  onOpenStories: () => void;
  onSwitchNode: (id: MindNodeId) => void;
}

type ProjectFilter = 'All' | 'Full-Stack' | 'AI / ML' | 'Open Source';

function matchesFilter(work: VerifiedWork, filter: ProjectFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Full-Stack') return work.id === 'agam' || work.id === 'market';
  if (filter === 'AI / ML') return work.id === 'forecast' || work.id === 'ai-prs';
  if (filter === 'Open Source') return work.id === 'redhat' || work.id === 'ai-prs';
  return true;
}

export const MindContent: React.FC<MindContentProps> = ({
  activeNode,
  bustMode,
  autoSpin360,
  bustZoomClose,
  activeAngleDeg,
  onChangeBustMode,
  onToggleAutoSpin,
  onToggleZoomClose,
  onSelectAngle,
  onAskAbout,
  onOpenStories,
  onSwitchNode,
}) => {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  // Direct Mail form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredWorks = useMemo(
    () => VERIFIED_WORKS.filter((w) => matchesFilter(w, filter)),
    [filter],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDirectEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormError('Please enter your name, email, and message.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: messageBody.trim(),
          _subject: `Portfolio Inquiry from ${senderName.trim()}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setSent(true);
      setSenderName('');
      setSenderEmail('');
      setMessageBody('');
    } catch {
      setFormError('Could not send via form — please click Mail App below.');
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {activeNode && (
        <motion.section
          key={activeNode}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-20 bottom-[138px] inset-x-0 md:bottom-28 md:top-20 md:left-auto md:right-8 md:w-[46vw] md:max-w-[520px] max-h-[43dvh] md:max-h-none flex flex-col justify-start md:justify-center pointer-events-none"
        >
          {/* Seamless dark atmospheric fade — NO heavy bordered modal box */}
          <div className="pointer-events-auto kerago-scroll h-full overflow-y-auto px-5 md:px-6 py-3 md:py-6 bg-gradient-to-t md:bg-gradient-to-l from-black via-black/92 to-black/35 md:to-transparent">
            {/* Subtle mobile grab handle matching Kerago mobile preview */}
            <div className="md:hidden mx-auto mb-3 h-1 w-9 rounded-full bg-white/25" />

            {activeNode === 'portrait' && (
              <div className="space-y-5">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                    Anirudh Janjirala
                  </h1>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Full-Stack &amp; AI Engineer. {PROFILE.location}.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="font-display text-xl text-white">Full 360° 3D Reconstruction</div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    90,000 points · 6-angle carved volume + 3,763 vector contours
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAskAbout('Tell me about Anirudh and how this 360 3D model works')}
                    className="px-4 py-2 rounded-full bg-[#3B82F6] hover:bg-blue-500 text-white text-xs font-medium transition-colors"
                  >
                    Ask Anirudh about this
                  </button>
                  <button
                    type="button"
                    onClick={onToggleAutoSpin}
                    className={`px-3.5 py-2 rounded-full text-xs transition-colors border ${
                      autoSpin360
                        ? 'bg-white text-black border-white font-medium'
                        : 'border-white/20 text-zinc-200 hover:border-white/40'
                    }`}
                  >
                    {autoSpin360 ? 'Auto 360°: On' : 'Auto 360°: Off'}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleZoomClose}
                    className="px-3.5 py-2 rounded-full border border-white/20 text-zinc-200 hover:text-white hover:border-white/40 text-xs transition-colors"
                  >
                    {bustZoomClose ? 'Full Body' : 'Upper Bust'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchNode('contact')}
                    className="px-3.5 py-2 rounded-full border border-white/20 text-zinc-200 hover:text-white hover:border-white/40 text-xs transition-colors"
                  >
                    Direct Mail
                  </button>
                </div>

                {/* 360 Turnaround Presets (matches 0..300 turnaround angles) */}
                <div className="space-y-2 pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    360° Turntable · Drag Left Side Freely
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { deg: 0, label: '0° Front' },
                      { deg: 60, label: '60°' },
                      { deg: 120, label: '120° Side' },
                      { deg: 180, label: '180° Back' },
                      { deg: 240, label: '240° Side' },
                      { deg: 300, label: '300°' },
                    ].map((ang) => (
                      <button
                        key={ang.deg}
                        type="button"
                        onClick={() => onSelectAngle(ang.deg)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-all ${
                          !autoSpin360 && activeAngleDeg === ang.deg
                            ? 'bg-blue-500 text-white font-medium'
                            : 'text-zinc-400 hover:text-white border border-white/15'
                        }`}
                      >
                        {ang.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clean inline render switch between Kerago Light Cloud & Vector Mode */}
                <div className="pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-2">
                    Render Layer
                  </p>
                  <div className="inline-flex gap-1.5 flex-wrap">
                    {(
                      [
                        { id: 'light', label: 'Light Cloud' },
                        { id: 'hybrid', label: 'Vector + Light' },
                        { id: 'vector', label: 'Pure Vector' },
                      ] as { id: BustRenderMode; label: string }[]
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChangeBustMode(m.id)}
                        className={`px-3 py-1 rounded-full text-xs transition-all ${
                          bustMode === m.id
                            ? 'bg-white text-black font-medium'
                            : 'text-zinc-400 hover:text-white border border-white/15'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  I engineer high-craft websites, multi-asset financial apps, and applied AI tools — merging Next.js, TypeScript, WebGL shaders, and Python backends without bloated abstractions.
                </p>
              </div>
            )}

            {activeNode === 'systems' && (
              <div className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                    Websites &amp; Systems
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Production web apps, time-series pipelines, and upstream PRs.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 border-b border-white/10 pb-3">
                  {(['All', 'Full-Stack', 'AI / ML', 'Open Source'] as ProjectFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      className={`text-xs transition-colors ${
                        filter === f ? 'text-white font-medium' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-white/10">
                  {filteredWorks.map((w) => (
                    <div key={w.id} className="py-3.5 first:pt-1 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg text-white">{w.title}</h3>
                        <span className="font-mono text-[11px] text-blue-400 shrink-0">
                          {w.metric}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-400">{w.summary}</p>
                      <div className="flex items-center gap-4 pt-1 text-xs">
                        <a
                          href={w.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-200 hover:text-white"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                        {w.liveUrl && (
                          <a
                            href={w.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeNode === 'ai' && (
              <div className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                    AI &amp; Open Source
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Upstream tensor ops, LLM benchmarking, and forecasting systems.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onAskAbout('What open-source AI work has Anirudh merged?')}
                  className="px-4 py-2 rounded-full bg-[#3B82F6] hover:bg-blue-500 text-white text-xs font-medium transition-colors"
                >
                  Ask Anirudh about AI work
                </button>

                <div className="divide-y divide-white/10 pt-2">
                  <div className="py-3">
                    <div className="font-display text-base text-white">Intel OpenVINO GenAI · #5081</div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Upstream fix resolving single-token prompt IndexError inside LLM benchmarking pipelines.
                    </p>
                  </div>
                  <div className="py-3">
                    <div className="font-display text-base text-white">Keras · #24409</div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Dynamic shape validation fix inside `ops.rearrange` tensor transforms.
                    </p>
                  </div>
                  <div className="py-3">
                    <div className="font-display text-base text-white">RedHatOfficial / aap-demo · #390–392</div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Three merged upstream PRs across Ansible Automation Platform config migration and diagnostics.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeNode === 'process' && (
              <div className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                    How I Build
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Rapid prototyping paired with verifiable production code.
                  </p>
                </div>

                <div className="divide-y divide-white/10">
                  {[
                    ['Day 1 · Scope', 'Lock goals, data models, performance targets, and UX flow.'],
                    ['48 Hours · Prototype', 'Real interactive build deployed early to test motion and feel.'],
                    ['Build · Engineering', 'Typed React / Next.js + FastAPI, SQL, or WebGL shaders.'],
                    ['Ship · Verification', 'Desktop & mobile browser checks + clean handover.'],
                  ].map(([title, body]) => (
                    <div key={title} className="py-3">
                      <div className="font-display text-base text-white">{title}</div>
                      <p className="text-xs text-zinc-400 mt-0.5">{body}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenStories}
                    className="px-4 py-2 rounded-full bg-[#3B82F6] hover:bg-blue-500 text-white text-xs font-medium transition-colors"
                  >
                    Watch particle stories →
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchNode('contact')}
                    className="px-4 py-2 rounded-full border border-white/20 text-zinc-200 hover:text-white text-xs transition-colors"
                  >
                    Direct Mail
                  </button>
                </div>
              </div>
            )}

            {activeNode === 'contact' && (
              <div className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                    Direct Mail
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Writes straight to <span className="text-white font-mono">{PROFILE.email}</span>
                  </p>
                </div>

                {sent ? (
                  <div className="py-4 border-t border-white/10 space-y-3">
                    <div className="inline-flex items-center gap-2 text-blue-400 text-sm font-medium">
                      <Check className="w-4 h-4" />
                      <span>Delivered to {PROFILE.email}</span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      Thanks for reaching out — I’ll reply directly from Gmail.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-medium"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDirectEmailSubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border-b border-white/20 bg-transparent px-1 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400"
                    />
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full border-b border-white/20 bg-transparent px-1 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400"
                    />
                    <textarea
                      required
                      rows={3}
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="What are we building?"
                      className="w-full border-b border-white/20 bg-transparent px-1 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400 resize-none"
                    />
                    {formError && <p className="text-xs text-amber-300">{formError}</p>}
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-medium hover:bg-zinc-200 disabled:opacity-60 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{sending ? 'Sending...' : 'Send Direct Email'}</span>
                    </button>
                  </form>
                )}

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
