import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Globe, Layers, Send, Sparkles } from 'lucide-react';

interface DarkroomCapabilitiesProps {
  onSelectFocus: (focusLabel: string) => void;
}

const AI_DEMOS = [
  {
    label: 'Customer Support RAG',
    prompt: 'Answer user questions grounded in our help docs with source citations.',
    reply: 'Indexed documentation into vector search with streaming SSE responses and automatic source linking.',
    json: { mode: 'RAG_SUPPORT', engine: 'Gemini API', latency: '420ms', citations: true },
  },
  {
    label: 'Document Extractor',
    prompt: 'Extract line items, taxes, and totals from uploaded vendor PDFs.',
    reply: 'Structured schema validation pipeline converting unstructured invoices into clean JSON records.',
    json: { mode: 'DOC_PARSER', schema: 'Pydantic Strict', accuracy: 'Verified', webhook: true },
  },
  {
    label: 'Booking Concierge',
    prompt: 'Qualify leads and reserve calendar slots via WhatsApp or web chat.',
    reply: 'Real-time calendar availability check paired with automated WhatsApp confirmation webhook.',
    json: { mode: 'BOOKING_AGENT', channels: ['Web', 'WhatsApp'], eta: '5-7 days' },
  },
];

const SYSTEM_NODES = [
  {
    id: 'eq',
    label: 'Equities Engine',
    throughput: '14,200 ticks/s',
    stack: 'Next.js 16 · FastAPI · Polars',
    points: '0,44 35,32 70,38 105,18 140,24 175,8 210,14 245,4',
  },
  {
    id: 'fx',
    label: 'Global FX Feed',
    throughput: '24/7 Stream',
    stack: 'WebSockets · TypeScript · SQL',
    points: '0,28 35,36 70,22 105,30 140,12 175,20 210,10 245,16',
  },
  {
    id: 'tax',
    label: 'Statutory Tax Calc',
    throughput: '< 8ms query',
    stack: 'SQLAlchemy · pytest Verified',
    points: '0,42 35,40 70,30 105,32 140,18 175,18 210,8 245,6',
  },
];

export function DarkroomCapabilities({ onSelectFocus }: DarkroomCapabilitiesProps) {
  const [active, setActive] = useState<'web' | 'ai' | 'app'>('web');

  const [simWidth, setSimWidth] = useState(100);
  const [simAccent, setSimAccent] = useState<'ink' | 'vermilion'>('ink');
  const simulatedPx = Math.round(375 + (simWidth / 100) * 1065);

  const [aiIdx, setAiIdx] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [aiPrompt, setAiPrompt] = useState(AI_DEMOS[0].prompt);
  const [aiReply, setAiReply] = useState(AI_DEMOS[0].reply);
  const [aiJson, setAiJson] = useState<Record<string, unknown>>(AI_DEMOS[0].json);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (active !== 'ai') return;
    setTyped(0);
    const id = setInterval(() => {
      setTyped((c) => {
        if (c >= aiReply.length) {
          clearInterval(id);
          return c;
        }
        return c + 3;
      });
    }, 16);
    return () => clearInterval(id);
  }, [aiReply, active]);

  const handleCustomPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customInput.trim();
    if (!q) return;
    setAiPrompt(q);
    setAiReply(
      `Designed architecture for "${q.slice(0, 44)}${q.length > 44 ? '...' : ''}" using React, FastAPI, and Gemini tool calling.`
    );
    setAiJson({ mode: 'CUSTOM_FLOW', stack: ['React 19', 'FastAPI', 'Gemini API'], prototype: '48h' });
    setCustomInput('');
  };

  const [sysNodeIdx, setSysNodeIdx] = useState(0);

  const items = [
    {
      id: 'web' as const,
      num: '01',
      icon: Globe,
      title: 'Flagship Websites',
      eta: '5–7 Days',
      summary: 'High-conversion marketing sites with smooth scroll choreography and zero mobile overflow.',
    },
    {
      id: 'ai' as const,
      num: '02',
      icon: Bot,
      title: 'Applied AI & Agents',
      eta: '7–10 Days',
      summary: 'Production Gemini/OpenAI workflows, RAG knowledge search, and automated webhooks.',
    },
    {
      id: 'app' as const,
      num: '03',
      icon: Layers,
      title: 'Full-Stack Applications',
      eta: '2–3 Weeks',
      summary: 'Dashboards, client portals, FastAPI/Node APIs, PostgreSQL schemas, and Stripe billing.',
    },
  ];

  const activeItem = items.find((i) => i.id === active)!;
  const activeSys = SYSTEM_NODES[sysNodeIdx];

  return (
    <section
      id="capabilities"
      className="relative bg-[#0F0F10] text-[#F4F2ED] gallery-grid border-b border-white/10 py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-[1260px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
              01 // CAPABILITIES &amp; LIVE DEMOS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
              Three disciplines.{' '}
              <span className="font-serif-display italic font-normal text-[#F4F2ED]/80">Test each live.</span>
            </h2>
          </div>
          <span className="font-mono-label text-xs text-white/50">SELECT A DISCIPLINE TO INTERACT</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            {items.map((item) => {
              const Icon = item.icon;
              const isSelected = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className="w-full text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? '#171719' : 'rgba(255,255,255,0.02)',
                    borderColor: isSelected ? '#FF3B00' : 'rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-label text-xs text-[#FF3B00]">{item.num}</span>
                      <span className="text-lg sm:text-xl font-bold">{item.title}</span>
                    </div>
                    <Icon className="w-4 h-4 text-white/60 shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-white/60 mt-2 leading-relaxed">{item.summary}</p>
                  <div className="mt-3 font-mono-label text-[11px] text-[#FF3B00]">TIMELINE: {item.eta}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#171719] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            {active === 'web' && (
              <motion.div
                key="lab-web"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-mono-label text-[11px] text-[#FF3B00] uppercase">
                      INTERACTIVE VIEWPORT SCALE
                    </div>
                    <h3 className="text-xl font-bold mt-0.5">Fluid Mobile-to-Desktop Precision</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSimAccent((a) => (a === 'ink' ? 'vermilion' : 'ink'))}
                      className="px-3 py-1 rounded-full bg-[#0F0F10] border border-white/15 font-mono-label text-[11px] cursor-pointer"
                    >
                      Accent: {simAccent === 'ink' ? 'Ink' : 'Vermilion'}
                    </button>
                    <span className="px-3 py-1 rounded-full bg-[#0F0F10] border border-white/15 font-mono-label text-xs">
                      {simulatedPx}px
                    </span>
                  </div>
                </div>

                <div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={simWidth}
                    onChange={(e) => setSimWidth(Number(e.target.value))}
                    aria-label="Simulate viewport width"
                    className="w-full accent-[#FF3B00] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono-label text-[10px] text-white/45 mt-1">
                    <span>375px Mobile</span>
                    <span>768px Tablet</span>
                    <span>1440px Desktop</span>
                  </div>
                </div>

                <div className="bg-[#0F0F10] border border-white/10 rounded-2xl p-5 flex justify-center">
                  <div
                    style={{ width: `${Math.max(44, simWidth)}%` }}
                    className="transition-all duration-150 rounded-xl bg-[#F4F2ED] text-[#111111] p-4 sm:p-5 space-y-3 border border-black/15"
                  >
                    <div className="flex items-center justify-between font-mono-label text-[10px] text-[#57534E]">
                      <span>ATELIER.BUILD</span>
                      <span>{simulatedPx < 640 ? '1-COL MOBILE' : 'MULTI-COL'}</span>
                    </div>
                    <div className="text-base sm:text-xl font-extrabold leading-tight">
                      Fast digital storefronts built for real conversion.
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div
                        style={{ backgroundColor: simAccent === 'ink' ? '#111111' : '#FF3B00' }}
                        className="h-7 rounded-lg text-white text-[10px] font-semibold flex items-center justify-center transition-colors"
                      >
                        Book Demo
                      </div>
                      <div className="h-7 rounded-lg border border-black/20 text-[10px] font-semibold flex items-center justify-center">
                        Details
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {active === 'ai' && (
              <motion.div
                key="lab-ai"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap gap-2">
                  {AI_DEMOS.map((d, idx) => (
                    <button
                      key={d.label}
                      onClick={() => {
                        setAiIdx(idx);
                        setAiPrompt(d.prompt);
                        setAiReply(d.reply);
                        setAiJson(d.json);
                      }}
                      className="px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors"
                      style={
                        aiIdx === idx && aiPrompt === d.prompt
                          ? { backgroundColor: '#FF3B00', borderColor: '#FF3B00', color: '#FFFFFF' }
                          : { borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' }
                      }
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleCustomPrompt} className="flex gap-2">
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Or test your own AI workflow idea..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#0F0F10] border border-white/15 text-xs sm:text-sm outline-none focus:border-[#FF3B00]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-white text-[#111111] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Run</span>
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[#0F0F10] border border-white/10 space-y-2">
                    <div className="flex items-center gap-1.5 font-mono-label text-[10px] text-[#FF3B00]">
                      <Sparkles className="w-3 h-3" />
                      <span>STREAMING OUTPUT</span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                      {aiReply.slice(0, typed)}
                      <span className="inline-block w-1.5 h-3.5 bg-[#FF3B00] ml-1 animate-pulse align-middle" />
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0F0F10] border border-white/10 font-mono-label text-[11px] overflow-x-auto">
                    <div className="text-[10px] text-white/45 mb-1.5">ACTION SCHEMA</div>
                    <pre className="m-0 text-emerald-400 leading-relaxed">{JSON.stringify(aiJson, null, 2)}</pre>
                  </div>
                </div>
              </motion.div>
            )}

            {active === 'app' && (
              <motion.div
                key="lab-app"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div>
                  <div className="font-mono-label text-[11px] text-[#FF3B00] uppercase">
                    PRODUCTION ARCHITECTURE INSPECTOR
                  </div>
                  <h3 className="text-xl font-bold mt-0.5">Select a subsystem to inspect telemetry</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SYSTEM_NODES.map((node, idx) => (
                    <button
                      key={node.id}
                      onClick={() => setSysNodeIdx(idx)}
                      className="p-3.5 rounded-xl border text-left cursor-pointer transition-colors"
                      style={{
                        backgroundColor: sysNodeIdx === idx ? 'rgba(255, 59, 0, 0.14)' : '#0F0F10',
                        borderColor: sysNodeIdx === idx ? '#FF3B00' : 'rgba(255,255,255,0.1)',
                      }}
                    >
                      <div className="text-xs font-bold text-white">{node.label}</div>
                      <div className="font-mono-label text-[11px] text-emerald-400 mt-1">{node.throughput}</div>
                    </button>
                  ))}
                </div>

                {/* Live Animated Subsystem Sparkline */}
                <div className="p-4 rounded-xl bg-[#0F0F10] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between font-mono-label text-[10px] text-white/50">
                    <span>THROUGHPUT SPARKLINE // {activeSys.label.toUpperCase()}</span>
                    <span className="text-emerald-400">{activeSys.throughput}</span>
                  </div>
                  <svg viewBox="0 0 245 50" className="w-full h-12 overflow-visible" aria-hidden="true">
                    <motion.polyline
                      key={activeSys.id}
                      initial={{ pathLength: 0.2, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.55 }}
                      fill="none"
                      stroke="#FF3B00"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={activeSys.points}
                    />
                  </svg>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                    <span className="text-xs font-semibold text-white/85">{activeSys.stack}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono-label text-[10px]">
                      LIVE_PATTERN
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-label text-xs text-white/60">
                ESTIMATED DELIVERY: {activeItem.eta.toUpperCase()}
              </span>
              <button
                onClick={() => onSelectFocus(activeItem.title)}
                className="px-5 py-2.5 rounded-full bg-[#FF3B00] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
              >
                <span>Inquire About {activeItem.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
