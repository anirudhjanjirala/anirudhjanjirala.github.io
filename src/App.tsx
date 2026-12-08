import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Menu,
  Mic,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { KeragoScene } from './components/KeragoScene';
import { MindContent } from './components/MindContent';
import { PROFILE, VERIFIED_WORKS } from './data/portfolioData';
import {
  BustRenderMode,
  ExperienceAct,
  MIND_NODES,
  MindNodeId,
  PARTICLE_STORIES,
  ProjectedNode,
} from './types/mind';
import { soundEngine } from './utils/soundEngine';

const BEAT_CAPTIONS = [
  { line1: 'Before you ask me anything…', line2: 'let me show you how I think.' },
  { line1: 'A face made of light.', line2: 'Not just for screens.' },
  { line1: 'And slowly, the sparks began to connect.', line2: 'So tell me… how can I help?' },
];

export function App() {
  const [act, setAct] = useState<ExperienceAct>('gate');
  const [introBeat, setIntroBeat] = useState(0);
  const [introSubLine, setIntroSubLine] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [storiesVisited, setStoriesVisited] = useState<number[]>([]);
  const [bustMode, setBustMode] = useState<BustRenderMode>('light');
  const [autoSpin360, setAutoSpin360] = useState(true);
  const [bustZoomClose, setBustZoomClose] = useState(false);
  const [bustAngleDeg, setBustAngleDeg] = useState<number | null>(null);
  const [activeNode, setActiveNode] = useState<MindNodeId | null>(null);
  const [projectedNodes, setProjectedNodes] = useState<ProjectedNode[]>([]);
  const [muted, setMuted] = useState(true);
  const [meshLoaded, setMeshLoaded] = useState(false);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  // Persistent Kerago bottom AI voice/text prompt bar
  const [promptInput, setPromptInput] = useState('');
  const [showPromptMenu, setShowPromptMenu] = useState(false);
  const [aiCaption, setAiCaption] = useState(
    "Hi — I'm Anirudh's AI. Ask about my work, switch 3D vector mode, or send a direct email.",
  );

  // Guided 3-beat Kerago Intro sequence
  useEffect(() => {
    if (act !== 'intro') return;
    setIntroBeat(0);
    setIntroSubLine(0);
    soundEngine.playSpark(0);

    const tSub1 = window.setTimeout(() => {
      setIntroSubLine(1);
      soundEngine.playSpark(1);
    }, 2400);
    const tBeat1 = window.setTimeout(() => {
      setIntroBeat(1);
      soundEngine.playSpark(2);
    }, 5200);
    const tBeat2 = window.setTimeout(() => {
      setIntroBeat(2);
      soundEngine.playSpark(3);
    }, 8100);
    const tEnd = window.setTimeout(() => {
      setAct('mind');
      setActiveNode(null);
      soundEngine.playSpark(4);
    }, 11400);

    return () => {
      window.clearTimeout(tSub1);
      window.clearTimeout(tBeat1);
      window.clearTimeout(tBeat2);
      window.clearTimeout(tEnd);
    };
  }, [act]);

  const markStoryVisited = useCallback((idx: number) => {
    setStoriesVisited((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  const openStory = useCallback(
    (idx: number) => {
      const clamped = ((idx % PARTICLE_STORIES.length) + PARTICLE_STORIES.length) % PARTICLE_STORIES.length;
      setStoryIndex(clamped);
      markStoryVisited(clamped);
      setActiveNode(null);
      setAct('story');
      soundEngine.playSpark(clamped);
    },
    [markStoryVisited],
  );

  const handleEnter = (withSound: boolean) => {
    if (withSound) {
      soundEngine.start();
      setMuted(false);
    } else {
      soundEngine.setMuted(true);
      setMuted(true);
    }
    setActiveNode(null);
    setAct('intro');
  };

  const handleToggleSound = () => {
    const next = !muted;
    soundEngine.setMuted(next);
    setMuted(next);
  };

  const handleSelectNode = useCallback((id: MindNodeId) => {
    soundEngine.playSpark(MIND_NODES.findIndex((n) => n.id === id));
    setAct('mind');
    setActiveNode(id);
    if (id === 'portrait') {
      setAiCaption('Full 360° model rebuilt from all 6 angles — drag freely or tap 0°–300° presets.');
    } else if (id === 'systems') {
      setAiCaption('Agam-Paper-Trading tracks 40,800+ equities, crypto & FX assets live in Next.js 16 & FastAPI.');
    } else if (id === 'ai') {
      setAiCaption('Upstream fixes merged into Intel OpenVINO GenAI, Keras, and Red Hat AAP.');
    } else if (id === 'process') {
      setAiCaption('From Day 1 architecture to a clickable prototype in 48 hours and verified production code.');
    } else if (id === 'contact') {
      setAiCaption(`Send a message directly here — delivered straight to ${PROFILE.email}.`);
    }
  }, []);

  const handleMindQuery = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    setShowPromptMenu(false);
    setPromptInput('');
    const lower = q.toLowerCase();

    if (lower.includes('vector') || lower.includes('3d') || lower.includes('model') || lower.includes('face') || lower.includes('bust')) {
      setBustMode(lower.includes('pure vector') ? 'vector' : 'hybrid');
      handleSelectNode('portrait');
      setAiCaption(
        lower.includes('pure vector')
          ? 'Switched to 1,726 depth-sculpted Pure Vector contours traced from Anirudh’s portrait.'
          : 'Loaded 3D Vector + Light Bust — toggle between Light Cloud and Pure Vector on the right.',
      );
      return;
    }
    if (lower.includes('mail') || lower.includes('email') || lower.includes('contact') || lower.includes('hire')) {
      handleSelectNode('contact');
      return;
    }
    if (lower.includes('agam') || lower.includes('project') || lower.includes('website') || lower.includes('system') || lower.includes('stack')) {
      handleSelectNode('systems');
      return;
    }
    if (lower.includes('open') || lower.includes('source') || lower.includes('ai') || lower.includes('keras') || lower.includes('openvino') || lower.includes('red hat')) {
      handleSelectNode('ai');
      return;
    }
    if (lower.includes('process') || lower.includes('how') || lower.includes('fast') || lower.includes('build')) {
      handleSelectNode('process');
      return;
    }
    if (lower.includes('story') || lower.includes('stories') || lower.includes('explore')) {
      openStory(0);
      return;
    }

    soundEngine.playSpark(2);
    setAiCaption(
      'Anirudh builds custom 3D websites, full-stack React/Next.js + FastAPI systems, and applied AI. Tap any star or "Direct Mail" to connect.',
    );
  };

  // Fallback HTML view when WebGL is turned off
  if (webglUnsupported) {
    return (
      <div className="min-h-screen w-full overflow-y-auto bg-black text-zinc-100 px-6 py-10">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-display italic text-xl">anirudh.</span>
            <span className="font-mono text-xs text-zinc-500">WebGL Disabled Mode</span>
          </div>
          <h1 className="font-display text-4xl">Anirudh Janjirala</h1>
          <p className="text-sm text-zinc-400">
            This browser has 3D graphics turned off. Explore projects or email {PROFILE.email} directly.
          </p>
          <div className="divide-y divide-white/10">
            {VERIFIED_WORKS.map((w) => (
              <div key={w.id} className="py-4">
                <h2 className="font-display text-lg">{w.title}</h2>
                <p className="text-xs text-zinc-400 mt-1">{w.summary}</p>
              </div>
            ))}
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-block px-5 py-2.5 rounded-full bg-white text-black text-xs font-medium"
          >
            Email {PROFILE.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-black text-[#F4F4F5] overflow-hidden select-none">
      {/* Live 3D WebGL Scene */}
      <KeragoScene
        act={act}
        introBeat={introBeat}
        storyIndex={storyIndex}
        bustMode={bustMode}
        bustYawTargetDeg={bustAngleDeg}
        autoSpin360={autoSpin360}
        bustZoomClose={bustZoomClose}
        activeNode={activeNode}
        onSelectNode={handleSelectNode}
        onProjectNodes={setProjectedNodes}
        onMeshLoaded={() => setMeshLoaded(true)}
        onWebGLUnsupported={() => setWebglUnsupported(true)}
      />

      {/* TOP HUD (Minimal Kerago Layout — Zero loading/progress bar above nav) */}
      <header className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-5 md:px-8 py-5 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (act === 'mind') setActiveNode(null);
              else if (act === 'story') setAct('mind');
              else setAct('gate');
            }}
            className="font-display italic text-[22px] tracking-tight text-white hover:opacity-80 transition-opacity"
          >
            anirudh.
          </button>

          {act === 'mind' && !activeNode && (
            <button
              type="button"
              onClick={() => openStory(0)}
              className="text-xs text-zinc-400 hover:text-white transition-colors"
            >
              Explore
            </button>
          )}

          {act === 'mind' && activeNode && (
            <button
              type="button"
              onClick={() => setActiveNode(null)}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Pull back</span>
            </button>
          )}

          {act === 'story' && (
            <button
              type="button"
              onClick={() => setAct('mind')}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Pull back</span>
            </button>
          )}
        </div>

        {/* Center: 4 Particle Story Progress Dots (Kerago HUD) */}
        {(act === 'mind' || act === 'story') && (
          <div className="pointer-events-auto hidden sm:flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              {PARTICLE_STORIES.map((s) => {
                const active = act === 'story' && storyIndex === s.id;
                const visited = storiesVisited.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.eyebrow}
                    onClick={() => openStory(s.id)}
                    className={`h-2 w-2 rounded-full transition-all border ${
                      active
                        ? 'bg-blue-400 border-blue-300 scale-125'
                        : visited
                        ? 'bg-white/75 border-white/75'
                        : 'bg-transparent border-white/30 hover:border-white/70'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-zinc-500">
              {storiesVisited.length} of {PARTICLE_STORIES.length} stories
            </span>
          </div>
        )}

        {/* Right: Intro Replay & Speaker Toggle */}
        <div className="pointer-events-auto flex items-center gap-3.5">
          {act === 'mind' && (
            <button
              type="button"
              onClick={() => {
                setActiveNode(null);
                setAct('intro');
              }}
              className="text-xs text-zinc-400 hover:text-white transition-colors"
            >
              Intro
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={muted ? 'Enable ambient sound' : 'Mute ambient sound'}
            className="p-1.5 text-zinc-300 hover:text-white transition-colors"
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-zinc-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-white" />
            )}
          </button>
        </div>
      </header>

      {/* ACT 0: GATE SCREEN ("Step inside my mind.") */}
      <AnimatePresence>
        {act === 'gate' && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-14 sm:pb-20 px-6 text-center pointer-events-none"
          >
            <div className="max-w-md space-y-4 pointer-events-auto">
              <p className="text-xs tracking-wide text-zinc-400">
                Anirudh Janjirala, Full-Stack &amp; AI Engineer
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white">
                Step inside my mind.
              </h1>
              <p className="text-sm text-zinc-400 leading-relaxed">
                A short story in particles and 3D vectors. Then ask my AI how I can help you.
              </p>

              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnter(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white text-white hover:text-black border border-white/25 text-sm backdrop-blur-md transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>
                    {meshLoaded ? 'Step inside, sound on' : 'Loading 3D portrait…'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleEnter(false)}
                  className="text-xs text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  Enter quietly
                </button>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* ACT 1: INTRO STORY OVERLAY ("Before you ask me anything..." / Portrait of Light) */}
      <AnimatePresence>
        {act === 'intro' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-20 px-6 md:px-10 pb-8 flex items-end justify-between pointer-events-none"
          >
            <div className="hidden md:block w-24" />
            <AnimatePresence mode="wait">
              <motion.p
                key={`${introBeat}-${introSubLine}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="mx-auto text-center font-display text-2xl sm:text-3xl font-normal tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]"
              >
                {introBeat === 0
                  ? introSubLine === 0
                    ? BEAT_CAPTIONS[0].line1
                    : BEAT_CAPTIONS[0].line2
                  : introBeat === 1
                  ? BEAT_CAPTIONS[1].line2
                  : BEAT_CAPTIONS[2].line1}
              </motion.p>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => {
                setAct('mind');
                setActiveNode(null);
              }}
              className="pointer-events-auto text-xs text-zinc-500 hover:text-white transition-colors shrink-0"
            >
              Skip intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACT 2: CONSTELLATION SPATIAL LABELS & "YOU" NODE */}
      {act === 'mind' && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          {projectedNodes.map((proj) => {
            if (!proj.visible) return null;

            // Hide right-side labels when desktop split-screen editorial text covers right half
            const hiddenBehindSplit =
              activeNode !== null &&
              typeof window !== 'undefined' &&
              window.innerWidth >= 768 &&
              proj.x > window.innerWidth * 0.56;
            if (hiddenBehindSplit) return null;

            if (proj.id === 'you') {
              if (activeNode) return null;
              return (
                <button
                  key="you"
                  type="button"
                  onClick={() => handleSelectNode('contact')}
                  style={{ transform: `translate3d(${proj.x}px, ${proj.y}px, 0) translate(-50%, 16px)` }}
                  className="pointer-events-auto fixed top-0 left-0 text-xs font-medium text-blue-300 hover:text-white transition-colors"
                >
                  You
                </button>
              );
            }

            const isFocused = activeNode === proj.id;
            // Avoid placing floating badge across face/collar when bust is in full focus
            if (isFocused && proj.id === 'portrait') return null;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleSelectNode(proj.id as MindNodeId)}
                style={{ transform: `translate3d(${proj.x}px, ${proj.y}px, 0) translate(-50%, 18px)` }}
                className={`pointer-events-auto fixed top-0 left-0 px-2.5 py-0.5 rounded-full text-xs transition-all whitespace-nowrap ${
                  isFocused
                    ? 'bg-[#3B82F6] text-white font-medium shadow-[0_0_24px_rgba(59,130,246,0.5)]'
                    : 'text-zinc-300/90 hover:text-white bg-black/45 backdrop-blur-sm'
                }`}
              >
                {isFocused ? 'Ask Anirudh' : proj.label}
              </button>
            );
          })}
        </div>
      )}

      {/* ACT 2: BORDERLESS KERAGO SPLIT-SCREEN / MOBILE EDITORIAL VIEW */}
      <MindContent
        activeNode={act === 'mind' ? activeNode : null}
        bustMode={bustMode}
        autoSpin360={autoSpin360}
        bustZoomClose={bustZoomClose}
        activeAngleDeg={bustAngleDeg}
        onChangeBustMode={setBustMode}
        onToggleAutoSpin={() => setAutoSpin360((v) => !v)}
        onToggleZoomClose={() => setBustZoomClose((v) => !v)}
        onSelectAngle={(deg) => {
          setAutoSpin360(false);
          setBustAngleDeg(deg);
        }}
        onAskAbout={handleMindQuery}
        onOpenStories={() => openStory(0)}
        onSwitchNode={handleSelectNode}
      />

      {/* ACT 2: PERSISTENT BOTTOM VOICE / AI INPUT BAR (Exact Kerago bottom pill!) */}
      <AnimatePresence>
        {act === 'mind' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-0 pb-3.5 pt-8 inset-x-0 z-30 flex flex-col items-center px-4 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none"
          >
            {/* Quick Prompt Popover triggered from ≡ icon inside the pill */}
            {showPromptMenu && (
              <div className="pointer-events-auto mb-2.5 flex flex-wrap justify-center gap-1.5 max-w-lg rounded-2xl bg-black/90 border border-white/15 backdrop-blur-xl p-2.5 shadow-2xl">
                {[
                  'Show 3D Vector Model',
                  'Pure Vector Bust',
                  'Websites & Agam-Paper-Trading',
                  'Open Source & AI',
                  'Direct Mail',
                  'Watch Particle Stories',
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleMindQuery(chip)}
                    className="px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white text-zinc-200 hover:text-black text-[11px] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Live AI Spoken Caption */}
            <p className="mb-2 text-center text-xs sm:text-sm text-zinc-200 max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {aiCaption}
            </p>

            {/* Exact Pill Input Bar matching Kerago */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleMindQuery(promptInput);
              }}
              className="pointer-events-auto w-full max-w-[390px] flex items-center gap-2 rounded-full bg-[#09090b]/90 border border-white/15 backdrop-blur-xl px-2.5 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                aria-label="Open quick topics"
                onClick={() => setShowPromptMenu((v) => !v)}
                className="p-1.5 rounded-full text-zinc-400 hover:text-white transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="A website, an AI app, 3D portrait, direct email..."
                className="flex-1 min-w-0 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />

              <button
                type="submit"
                aria-label={promptInput.trim() ? 'Ask Anirudh AI' : 'Open quick topics'}
                onClick={(e) => {
                  if (!promptInput.trim()) {
                    e.preventDefault();
                    setShowPromptMenu((v) => !v);
                  }
                }}
                className="h-8 w-8 shrink-0 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors"
              >
                {promptInput.trim() ? (
                  <Send className="w-3.5 h-3.5" />
                ) : (
                  <Mic className="w-3.5 h-3.5" />
                )}
              </button>
            </form>

            <span className="mt-1.5 text-[10px] text-zinc-500">
              You&apos;re talking to Anirudh&apos;s AI
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACT 3: STORIES TOLD IN PARTICLES */}
      <AnimatePresence>
        {act === 'story' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-20 px-6 md:px-10 pb-8 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center gap-2 text-xs text-zinc-400">
              <button
                type="button"
                onClick={() => openStory(storyIndex - 1)}
                className="px-3 py-1 rounded-full border border-white/15 hover:text-white hover:border-white/35 transition-colors"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => openStory(storyIndex + 1)}
                className="px-3 py-1 rounded-full border border-white/15 hover:text-white hover:border-white/35 transition-colors"
              >
                Next
              </button>
            </div>

            <div className="text-center max-w-lg">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-400 mb-1">
                {PARTICLE_STORIES[storyIndex].eyebrow}
              </p>
              <p className="font-display text-xl sm:text-2xl text-white">
                {PARTICLE_STORIES[storyIndex].caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAct('mind')}
              className="pointer-events-auto text-xs text-zinc-300 hover:text-white transition-colors"
            >
              Back to the mind →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
