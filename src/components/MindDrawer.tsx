import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Mail,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, VERIFIED_WORKS, VerifiedWork } from '../data/portfolioData';
import { BustRenderMode, MindNodeId } from '../types/mind';

interface MindDrawerProps {
  activeNode: MindNodeId | null;
  bustMode: BustRenderMode;
  onChangeBustMode: (mode: BustRenderMode) => void;
  onClose: () => void;
  onJumpNode: (node: MindNodeId) => void;
}

type ProjectFilter = 'All' | 'Full-Stack' | 'AI / ML' | 'Open Source';

const PROCESS_STEPS = [
  {
    num: '01',
    timing: 'DAY 1',
    title: 'Scope & Architecture',
    detail:
      'Align on the core user flow, performance budgets, data schema, and deployment target so engineering starts cleanly without guesswork.',
  },
  {
    num: '02',
    timing: '48 HOURS',
    title: 'Live Clickable Prototype',
    detail:
      'A real interactive preview pushed early so layout, 3D/motion feel, and key interactions can be tested directly in your browser.',
  },
  {
    num: '03',
    timing: 'BUILD PHASE',
    title: 'Full-Stack & AI Engineering',
    detail:
      'React / Next.js + TypeScript frontends wired to FastAPI, SQL, or LLM/OpenVINO pipelines with strict type safety and clean error handling.',
  },
  {
    num: '04',
    timing: 'SHIP DAY',
    title: 'Production & Handover',
    detail:
      'End-to-end desktop & mobile verification, automated CI/CD deploy, clean codebase, and direct email support.',
  },
];

const AI_PROMPTS = [
  'What tech stack does Anirudh use?',
  'Tell me about Agam-Paper-Trading',
  'Can he build 3D WebGL sites like this?',
  'What open-source AI work has he merged?',
];

function generateMindReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('agam') || q.includes('trading') || q.includes('project')) {
    return 'Agam-Paper-Trading is a live multi-asset paper trading platform (40,800+ Equities, Crypto & FX assets) built with Next.js 16, React 19, Tailwind v4, FastAPI, SQLAlchemy, and Polars. You can inspect it live inside the Systems node.';
  }
  if (q.includes('3d') || q.includes('webgl') || q.includes('shader') || q.includes('vector')) {
    return 'Yes — this entire experience runs live in WebGL using Three.js and custom GLSL shaders, including a 1,980-segment 3D vector contour + 10,300-particle bust sculpted directly from Anirudh’s portrait.';
  }
  if (q.includes('open') || q.includes('source') || q.includes('red hat') || q.includes('keras') || q.includes('openvino')) {
    return 'Anirudh has merged upstream PRs into RedHatOfficial/aap-demo (#390, #391, #392) and contributed active fixes to Intel OpenVINO GenAI (#5081) and Keras (#24409), alongside reproducible forecasting and SQLite market analytics pipelines.';
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('tech')) {
    return 'Core frontend: React 19, Next.js 16, TypeScript, Tailwind CSS, Three.js / GLSL, Framer Motion. Backend & AI: Python, FastAPI, SQL / SQLite, Polars, statsmodels, AutoML, OpenVINO GenAI, and Keras.';
  }
  if (q.includes('hire') || q.includes('time') || q.includes('cost') || q.includes('ship') || q.includes('mail') || q.includes('contact')) {
    return 'Custom flagship websites ship in 5–7 days, applied AI integrations in 7–10 days, and full-stack web applications in 2–3 weeks. Tap "Direct Mail" below to send a message straight to anirudhjanjirala@gmail.com.';
  }
  return 'Anirudh builds custom 3D/interactive websites, applied AI tools, and full-stack web apps from Hyderabad, India — including Agam-Paper-Trading and upstream PRs to Red Hat, OpenVINO GenAI, and Keras. Want to reach him directly via email?';
}

function matchesFilter(work: VerifiedWork, filter: ProjectFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Full-Stack') return work.id === 'agam' || work.id === 'market';
  if (filter === 'AI / ML') return work.id === 'forecast' || work.id === 'ai-prs';
  if (filter === 'Open Source') return work.id === 'redhat' || work.id === 'ai-prs';
  return true;
}

export const MindDrawer: React.FC<MindDrawerProps> = ({
  activeNode,
  bustMode,
  onChangeBustMode,
  onClose,
  onJumpNode,
}) => {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  // Interactive Mind AI Q&A state
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    {
      role: 'ai',
      text: "Hey — you're inside Anirudh's mind. Ask about his 3D WebGL engineering, flagship systems, or how we can build together.",
    },
  ]);
  const [aiInput, setAiInput] = useState('');

  // Direct Email Form state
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

  const handleAsk = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateMindReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'ai', text: reply },
    ]);
    setAiInput('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleDirectEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: messageBody.trim(),
          _subject: `Portfolio Inquiry from ${senderName.trim()}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      if (!res.ok) {
        throw new Error('Failed to send');
      }
      setSent(true);
      setSenderName('');
      setSenderEmail('');
      setMessageBody('');
    } catch {
      setFormError('Network issue sending via form — try "Open Mail App" below.');
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {activeNode && (
        <motion.aside
          key={activeNode}
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-30 bottom-[74px] md:bottom-auto md:top-20 right-3 left-3 md:left-auto md:right-7 md:w-[440px] max-h-[63dvh] md:max-h-[calc(100dvh-150px)] flex flex-col rounded-2xl bg-black/80 backdrop-blur-xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                {activeNode === 'portrait' && '01 · 3D Vector Identity'}
                {activeNode === 'systems' && '02 · Flagship Systems'}
                {activeNode === 'process' && '03 · Execution Cadence'}
                {activeNode === 'ai' && "04 · Ask Anirudh's Mind"}
                {activeNode === 'contact' && '05 · Direct Mail'}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="kerago-scroll flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {activeNode === 'portrait' && (
              <>
                <div>
                  <h2 className="font-display text-2xl font-medium tracking-tight text-white">
                    Anirudh Janjirala
                  </h2>
                  <p className="mt-1 text-xs font-mono text-blue-300/90">
                    Full-Stack &amp; AI Engineer · {PROFILE.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    This 3D bust is sculpted in real time from 1,980 vector contour segments, 5,648 triangulated mesh edges, and 10,300 stardust particles extracted directly from my portrait — orbiting an illuminated cranial core.
                  </p>
                </div>

                {/* Live 3D Render Mode Switcher */}
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      3D Render Mode
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Drag canvas to rotate
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'hybrid', label: 'Vector + Light' },
                        { id: 'vector', label: 'Pure Vector' },
                        { id: 'particles', label: 'Light Cloud' },
                      ] as { id: BustRenderMode; label: string }[]
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChangeBustMode(m.id)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-all border ${
                          bustMode === m.id
                            ? 'bg-white text-black border-white'
                            : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Core Stack Pills */}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                    Core Engineering Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'React 19',
                      'Next.js 16',
                      'TypeScript',
                      'Three.js / GLSL',
                      'Python / FastAPI',
                      'OpenVINO / Keras',
                      'SQL / Polars',
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-xs bg-white/[0.06] border border-white/10 text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpNode('systems')}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white text-black text-xs font-medium hover:bg-zinc-200 transition-colors"
                  >
                    Explore Systems →
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpNode('contact')}
                    className="py-2.5 px-3 rounded-xl bg-white/[0.06] border border-white/15 text-zinc-100 text-xs font-medium hover:bg-white/15 transition-colors"
                  >
                    Direct Mail
                  </button>
                </div>
              </>
            )}

            {activeNode === 'systems' && (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Full-Stack', 'AI / ML', 'Open Source'] as ProjectFilter[]).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1 rounded-full text-xs transition-all border ${
                          filter === f
                            ? 'bg-white text-black border-white font-medium'
                            : 'bg-white/[0.04] text-zinc-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {f}
                      </button>
                    ),
                  )}
                </div>

                <div className="space-y-3">
                  {filteredWorks.map((work) => (
                    <div
                      key={work.id}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 hover:border-white/25 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                            {work.num} · {work.tag}
                          </span>
                          <h3 className="font-display text-base font-medium text-white mt-0.5">
                            {work.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-zinc-200 shrink-0">
                          {work.metric}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                        {work.summary}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {work.stack.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/50 border border-white/10 text-zinc-400"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center gap-3 text-xs">
                        <a
                          href={work.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-200 hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source / PRs</span>
                        </a>
                        {work.liveUrl && (
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200 transition-colors"
                          >
                            <span>Live App</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeNode === 'process' && (
              <>
                <p className="text-xs leading-relaxed text-zinc-300">
                  Built for speed, clarity, and production polish — from first wireframe conversation to live shipped code.
                </p>
                <div className="space-y-2.5">
                  {PROCESS_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-blue-300">
                          {step.num}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          {step.timing}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-medium text-white mt-1">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onJumpNode('contact')}
                  className="w-full py-2.5 rounded-xl bg-white text-black text-xs font-medium hover:bg-zinc-200 transition-colors"
                >
                  Start a Conversation via Direct Mail →
                </button>
              </>
            )}

            {activeNode === 'ai' && (
              <>
                <div className="space-y-2.5 max-h-[240px] overflow-y-auto kerago-scroll pr-1">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === 'ai'
                          ? 'bg-white/[0.05] border border-white/10 text-zinc-200'
                          : 'bg-blue-500/20 border border-blue-400/30 text-blue-50 ml-6'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {msg.role === 'ai' && <Sparkles className="w-3 h-3 text-blue-400" />}
                        <span>{msg.role === 'ai' ? 'Anirudh Mind AI' : 'You'}</span>
                      </div>
                      <p>{msg.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {AI_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handleAsk(p)}
                      className="text-left px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:bg-white/10 text-[11px] text-zinc-300 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAsk(aiInput);
                  }}
                  className="flex gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="Ask anything about Anirudh..."
                    className="flex-1 rounded-xl bg-white/[0.05] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    type="submit"
                    aria-label="Ask AI"
                    className="px-3.5 py-2 rounded-xl bg-white text-black text-xs font-medium hover:bg-zinc-200 transition-colors"
                  >
                    Ask
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => onJumpNode('contact')}
                  className="w-full py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-zinc-200 hover:bg-white/15 transition-colors"
                >
                  Email Anirudh directly →
                </button>
              </>
            )}

            {activeNode === 'contact' && (
              <>
                <p className="text-xs leading-relaxed text-zinc-300">
                  Send a message directly to{' '}
                  <span className="font-mono text-white">{PROFILE.email}</span> — no intermediaries, delivered straight to Gmail.
                </p>

                {sent ? (
                  <div className="rounded-xl bg-blue-500/15 border border-blue-400/30 p-4 text-center space-y-2">
                    <div className="mx-auto w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-blue-300" />
                    </div>
                    <h3 className="font-display text-base text-white">
                      Message Sent Directly
                    </h3>
                    <p className="text-xs text-zinc-300">
                      Delivered to {PROFILE.email}. I’ll respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-2 px-4 py-1.5 rounded-full bg-white text-black text-xs font-medium"
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDirectEmailSubmit} className="space-y-2.5">
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400"
                    />
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400"
                    />
                    <textarea
                      required
                      rows={3}
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="Tell me what you want to build..."
                      className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400 resize-none"
                    />
                    {formError && (
                      <p className="text-[11px] text-amber-300">{formError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-black text-xs font-medium hover:bg-zinc-200 disabled:opacity-60 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{sending ? 'Sending to Gmail...' : 'Send Direct Email'}</span>
                    </button>
                  </form>
                )}

                <div className="pt-2 border-t border-white/10 grid grid-cols-3 gap-1.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] text-zinc-200 hover:bg-white/15 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] text-zinc-200 hover:bg-white/15 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-blue-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] text-zinc-200 hover:bg-white/15 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
