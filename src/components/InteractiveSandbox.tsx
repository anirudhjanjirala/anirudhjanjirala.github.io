import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Check, Globe, Monitor, Send, Sliders, Smartphone, Sparkles } from 'lucide-react';

interface InteractiveSandboxProps {
  onApplyScope: (scopeText: string) => void;
}

const AI_PRESETS = [
  {
    label: 'Clinic Booking',
    prompt: 'We need a dental clinic website with online slot booking and WhatsApp reminders.',
    reply:
      'Recommended build: Next.js responsive storefront + real-time calendar slot API + automated WhatsApp confirmation webhook. Ready in 5–7 days.',
    json: { intent: 'BOOKING_WEBSITE', stack: ['Next.js', 'Calendar API', 'WhatsApp'], timeline: '5-7 days' },
  },
  {
    label: 'AI Knowledge Bot',
    prompt: 'Can you add an AI assistant trained on our product docs and pricing?',
    reply:
      'Yes — we index your docs into vector search and stream accurate answers with source citations inside a custom chat widget.',
    json: { intent: 'RAG_ASSISTANT', stack: ['Gemini API', 'Vector Search', 'Streaming UI'], timeline: '7-10 days' },
  },
  {
    label: 'SaaS Dashboard',
    prompt: 'Looking for a custom client portal with login, analytics, and Stripe billing.',
    reply:
      'Full-stack architecture: React + TypeScript frontend, FastAPI + PostgreSQL backend, role-based auth, and Stripe subscription webhooks.',
    json: { intent: 'SAAS_APPLICATION', stack: ['React', 'FastAPI', 'PostgreSQL', 'Stripe'], timeline: '2-3 weeks' },
  },
];

const APP_MODULES = [
  { id: 'web', label: 'Custom Website UI', tech: 'Next.js · Tailwind · Motion', days: 5 },
  { id: 'ai', label: 'AI Assistant / RAG', tech: 'Gemini / OpenAI · Streaming', days: 4 },
  { id: 'auth', label: 'Auth & User Roles', tech: 'JWT · OAuth · Protected Routes', days: 3 },
  { id: 'db', label: 'Database & REST API', tech: 'FastAPI / Node · PostgreSQL', days: 5 },
  { id: 'pay', label: 'Payments & Webhooks', tech: 'Stripe Checkout · Billing', days: 3 },
  { id: 'rush', label: '48h Live Prototype', tech: 'Clickable URL in 48 Hours', days: 0 },
];

export function InteractiveSandbox({ onApplyScope }: InteractiveSandboxProps) {
  const [tab, setTab] = useState<'site' | 'ai' | 'estimator'>('site');

  // Tab 1: Realistic Live Business Website Builder
  const [brandName, setBrandName] = useState('AURA DENTAL');
  const [siteStyle, setSiteStyle] = useState<'dark' | 'light'>('dark');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  const [slotConfirmed, setSlotConfirmed] = useState(false);

  // Tab 2: Live AI Integration Lab (supports custom input + presets)
  const [aiIdx, setAiIdx] = useState(0);
  const [customPrompt, setCustomPrompt] = useState('');
  const [activePrompt, setActivePrompt] = useState(AI_PRESETS[0].prompt);
  const [activeReply, setActiveReply] = useState(AI_PRESETS[0].reply);
  const [activeJson, setActiveJson] = useState<Record<string, unknown>>(AI_PRESETS[0].json);
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (tab !== 'ai') return;
    setTypedChars(0);
    const id = setInterval(() => {
      setTypedChars((c) => {
        if (c >= activeReply.length) {
          clearInterval(id);
          return c;
        }
        return c + 3;
      });
    }, 16);
    return () => clearInterval(id);
  }, [activeReply, tab]);

  const runCustomPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customPrompt.trim();
    if (!q) return;
    setActivePrompt(q);
    setActiveReply(
      `Analyzed "${q.slice(0, 48)}${q.length > 48 ? '...' : ''}" — I can architect a custom React frontend, FastAPI/Node backend, and Gemini AI integration tailored to this workflow.`
    );
    setActiveJson({
      intent: 'CUSTOM_BUILD_INQUIRY',
      detected_needs: ['Responsive UI', 'API Backend', 'AI Workflow'],
      next_step: '48h_clickable_prototype',
    });
    setCustomPrompt('');
  };

  // Tab 3: Custom App & Scope Estimator
  const [selectedMods, setSelectedMods] = useState<string[]>(['web', 'ai']);
  const toggleMod = (id: string) => {
    setSelectedMods((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };
  const chosenMods = APP_MODULES.filter((m) => selectedMods.includes(m.id));
  const totalDays = chosenMods.reduce((s, m) => s + m.days, 0);

  return (
    <section id="demos" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-[1220px] mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF5C1B]">
              01 // LIVE INTERACTIVE LAB
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
              Try a live{' '}
              <span className="font-serif-editorial italic font-normal text-[#14B8A6]">working</span> preview.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#12141E] border border-white/10">
            {[
              { id: 'site' as const, icon: Globe, label: 'Website Builder' },
              { id: 'ai' as const, icon: Bot, label: 'AI Integration' },
              { id: 'estimator' as const, icon: Sliders, label: 'App Estimator' },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="relative px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
                  style={{ color: active ? '#FFFFFF' : '#9AA0B4' }}
                >
                  {active && (
                    <motion.span
                      layoutId="sandboxTabBg"
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className="absolute inset-0 rounded-xl bg-[#FF5C1B]"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="surface-card rounded-3xl p-5 sm:p-8">
          {/* TAB 1: REALISTIC BUSINESS WEBSITE & BOOKING PREVIEW */}
          {tab === 'site' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">Live Client Site Preview</h3>
                  <p className="text-xs sm:text-sm text-[#9AA0B4] mt-1 leading-relaxed">
                    Type any brand name, switch Dark/Light theme, or test Desktop vs Mobile booking flow live.
                  </p>
                </div>

                <div>
                  <label className="font-mono-tech text-[10px] uppercase text-[#9AA0B4] block mb-1.5">
                    YOUR BUSINESS NAME
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    maxLength={24}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0B10] border border-white/15 text-xs font-mono-tech uppercase outline-none focus:border-[#FF5C1B]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setDevice('desktop')}
                    className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    style={
                      device === 'desktop'
                        ? { backgroundColor: '#FFFFFF', color: '#0A0B10', borderColor: '#FFFFFF' }
                        : { borderColor: 'rgba(255,255,255,0.14)', color: '#9AA0B4' }
                    }
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setDevice('mobile')}
                    className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    style={
                      device === 'mobile'
                        ? { backgroundColor: '#FFFFFF', color: '#0A0B10', borderColor: '#FFFFFF' }
                        : { borderColor: 'rgba(255,255,255,0.14)', color: '#9AA0B4' }
                    }
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>

                  <button
                    onClick={() => setSiteStyle((s) => (s === 'dark' ? 'light' : 'dark'))}
                    className="px-3.5 py-2 rounded-xl border border-white/15 text-xs font-semibold text-[#14B8A6] cursor-pointer"
                  >
                    {siteStyle === 'dark' ? 'Light Theme' : 'Dark Theme'}
                  </button>
                </div>

                <button
                  onClick={() => onApplyScope(`Custom Website for "${brandName || 'My Business'}" (5–7 Days)`)}
                  className="w-full py-3 rounded-xl bg-[#FF5C1B] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Build This Website →
                </button>
              </div>

              {/* Realistic Live Rendered Mini Website */}
              <div className="lg:col-span-8 flex justify-center bg-[#0A0B10] border border-white/10 rounded-2xl p-4 sm:p-6">
                <motion.div
                  animate={{ width: device === 'mobile' ? 270 : '100%' }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  className="rounded-2xl border overflow-hidden shadow-2xl"
                  style={{
                    backgroundColor: siteStyle === 'dark' ? '#131622' : '#FAF9F6',
                    color: siteStyle === 'dark' ? '#F5F5F7' : '#111111',
                    borderColor: siteStyle === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,17,0.14)',
                  }}
                >
                  {/* Mini Site Header */}
                  <div
                    className="px-4 py-3 border-b flex items-center justify-between text-[11px]"
                    style={{ borderColor: siteStyle === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(17,17,17,0.1)' }}
                  >
                    <span className="font-extrabold tracking-tight truncate">{brandName || 'YOUR BRAND'}</span>
                    <span className="font-mono-tech text-[10px] opacity-65">Services · Book</span>
                  </div>

                  {/* Mini Site Body with Real Booking Slots */}
                  <div className="p-5 space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono-tech text-[10px] uppercase text-[#FF5C1B] font-semibold">
                        INSTANT ONLINE BOOKING
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold leading-tight">
                        Book your visit with {brandName || 'us'}.
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {['10:00 AM', '11:00 AM', '02:30 PM', '05:00 PM'].map((slot) => (
                        <button
                          key={slot}
                          onClick={() => {
                            setSelectedSlot(slot);
                            setSlotConfirmed(false);
                          }}
                          className="px-2.5 py-1.5 rounded-lg font-mono-tech text-[10px] font-semibold border cursor-pointer"
                          style={
                            selectedSlot === slot
                              ? { backgroundColor: '#14B8A6', borderColor: '#14B8A6', color: '#0A0B10' }
                              : {
                                  borderColor:
                                    siteStyle === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(17,17,17,0.15)',
                                }
                          }
                        >
                          {slot}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setSlotConfirmed(true)}
                      className="w-full py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                      style={{ backgroundColor: slotConfirmed ? '#14B8A6' : '#FF5C1B' }}
                    >
                      {slotConfirmed ? `Confirmed ${selectedSlot} ✓` : `Reserve ${selectedSlot} Slot →`}
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE AI INTEGRATION LAB (Custom Input + Streaming + JSON) */}
          {tab === 'ai' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {AI_PRESETS.map((sc, idx) => (
                  <button
                    key={sc.label}
                    onClick={() => {
                      setAiIdx(idx);
                      setActivePrompt(sc.prompt);
                      setActiveReply(sc.reply);
                      setActiveJson(sc.json);
                    }}
                    className="px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer transition-colors"
                    style={
                      aiIdx === idx && activePrompt === sc.prompt
                        ? { backgroundColor: '#14B8A6', borderColor: '#14B8A6', color: '#0A0B10' }
                        : { borderColor: 'rgba(255,255,255,0.14)', color: '#9AA0B4' }
                    }
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              <form onSubmit={runCustomPrompt} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Or type your own idea (e.g., AI invoice parser for my team)..."
                  className="flex-1 px-4 py-3 rounded-xl bg-[#0A0B10] border border-white/15 text-xs sm:text-sm outline-none focus:border-[#14B8A6]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#14B8A6] text-[#0A0B10] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Test AI</span>
                </button>
              </form>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 rounded-2xl bg-[#0A0B10] border border-white/10 p-5 space-y-3">
                  <div className="text-xs text-[#9AA0B4]">
                    <span className="font-mono-tech text-[10px] uppercase text-[#FF5C1B] mr-2">INPUT:</span>
                    &ldquo;{activePrompt}&rdquo;
                  </div>
                  <div className="p-4 rounded-xl bg-[#161926] border border-[#14B8A6]/35 text-xs sm:text-sm text-white leading-relaxed min-h-[82px]">
                    <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-[#14B8A6] mb-1.5">
                      <Sparkles className="w-3 h-3" />
                      <span>STREAMING RESPONSE</span>
                    </div>
                    {activeReply.slice(0, typedChars)}
                    <span className="inline-block w-1.5 h-3.5 bg-[#14B8A6] ml-1 animate-pulse align-middle" />
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#0A0B10] border border-white/10 p-5 font-mono-tech text-xs overflow-x-auto">
                  <div className="text-[10px] uppercase text-[#9AA0B4] mb-2">STRUCTURED ACTION JSON</div>
                  <pre className="m-0 text-[#14B8A6] leading-relaxed">{JSON.stringify(activeJson, null, 2)}</pre>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: APP ESTIMATOR */}
          {tab === 'estimator' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {APP_MODULES.map((m) => {
                  const selected = selectedMods.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => toggleMod(m.id)}
                      className="p-4 rounded-2xl border text-left flex items-center justify-between gap-2 cursor-pointer transition-all"
                      style={{
                        backgroundColor: selected ? 'rgba(255, 92, 27, 0.16)' : '#0A0B10',
                        borderColor: selected ? '#FF5C1B' : 'rgba(255,255,255,0.12)',
                      }}
                    >
                      <div>
                        <div className="text-sm font-bold">{m.label}</div>
                        <div className="font-mono-tech text-[10px] text-[#9AA0B4] mt-0.5">{m.tech}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono-tech text-[11px] text-[#14B8A6]">
                          {m.days > 0 ? `+${m.days}d` : 'Fast'}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[#FF5C1B]" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-[#0A0B10] border border-white/15 p-6 space-y-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9AA0B4]">
                  ESTIMATED BUILD TIME
                </div>
                <div className="text-4xl font-extrabold text-[#FF5C1B] font-mono-tech">{totalDays} Days</div>
                <div className="text-xs text-[#9AA0B4] leading-relaxed">
                  {chosenMods.map((m) => m.label).join(' · ')}
                </div>
                <button
                  onClick={() =>
                    onApplyScope(`Selected Scope (${totalDays} Days): ${chosenMods.map((m) => m.label).join(' + ')}`)
                  }
                  className="w-full py-3.5 px-5 rounded-xl bg-[#FF5C1B] text-white text-xs font-bold uppercase tracking-wider cursor-pointer hover:opacity-95"
                >
                  Send This Scope →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
