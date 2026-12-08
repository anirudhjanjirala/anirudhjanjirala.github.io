import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Sparkles, Mail } from 'lucide-react';
import { KeragoScene } from './components/KeragoScene';
import { MindDrawer } from './components/MindDrawer';
import { PROFILE, VERIFIED_WORKS } from './data/portfolioData';
import {
  BustRenderMode,
  ExperienceAct,
  MIND_NODES,
  MindNodeId,
  ProjectedNode,
} from './types/mind';
import { soundEngine } from './utils/soundEngine';

const INTRO_CAPTIONS = [
  { text: 'Before you read a portfolio…', sub: 'Drag anywhere to orbit the 3D vector bust.' },
  { text: 'let me show you how I think.', sub: '1,980 vector contours sculpted from light.' },
  { text: 'And slowly, the sparks began to connect.', sub: 'Full-stack architecture meets applied AI.' },
  { text: 'This is my mind.', sub: 'Explore any node — or ask my AI directly.' },
];

export function App() {
  const [act, setAct] = useState<ExperienceAct>('gate');
  const [bustMode, setBustMode] = useState<BustRenderMode>('hybrid');
  const [activeNode, setActiveNode] = useState<MindNodeId | null>(null);
  const [projectedNodes, setProjectedNodes] = useState<ProjectedNode[]>([]);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [meshLoaded, setMeshLoaded] = useState(false);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  // Advance synced narrative captions during Act 1 ('portrait'), then glide to Act 2 ('mind')
  useEffect(() => {
    if (act !== 'portrait') return;
    setCaptionIndex(0);
    soundEngine.playSpark(0);

    const t1 = window.setTimeout(() => {
      setCaptionIndex(1);
      soundEngine.playSpark(1);
    }, 3100);
    const t2 = window.setTimeout(() => {
      setCaptionIndex(2);
      soundEngine.playSpark(2);
    }, 6200);
    const t3 = window.setTimeout(() => {
      setCaptionIndex(3);
      soundEngine.playSpark(3);
    }, 9300);
    const tEnd = window.setTimeout(() => {
      setAct('mind');
      setActiveNode('portrait');
      soundEngine.playSpark(4);
    }, 12200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tEnd);
    };
  }, [act]);

  const handleEnterExperience = (withSound: boolean) => {
    if (withSound) {
      soundEngine.start();
      setMuted(false);
    } else {
      soundEngine.setMuted(true);
      setMuted(true);
    }
    setActiveNode(null);
    setAct('portrait');
  };

  const handleSkipIntro = () => {
    soundEngine.playSpark(4);
    setAct('mind');
    setActiveNode('portrait');
  };

  const handleReplayIntro = () => {
    setActiveNode(null);
    setAct('portrait');
  };

  const handleToggleSound = () => {
    const nextMuted = !muted;
    soundEngine.setMuted(nextMuted);
    setMuted(nextMuted);
  };

  const handleSelectNode = useCallback((id: MindNodeId) => {
    soundEngine.playSpark(MIND_NODES.findIndex((n) => n.id === id));
    setAct('mind');
    setActiveNode((prev) => (prev === id ? null : id));
  }, []);

  const handleJumpNode = useCallback((id: MindNodeId) => {
    soundEngine.playSpark(MIND_NODES.findIndex((n) => n.id === id));
    setAct('mind');
    setActiveNode(id);
  }, []);

  // Accessible HTML fallback if device WebGL is disabled
  if (webglUnsupported) {
    return (
      <div className="min-h-screen w-full overflow-y-auto bg-black text-zinc-100 px-6 py-10">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-display italic text-xl tracking-tight">anirudh.</span>
            <span className="font-mono text-xs text-zinc-500">3D Graphics Fallback Mode</span>
          </div>
          <div>
            <h1 className="font-display text-4xl tracking-tight">Anirudh Janjirala</h1>
            <p className="mt-2 text-zinc-400 text-sm">
              This browser has WebGL / 3D graphics turned off. All flagship projects and direct email remain accessible below.
            </p>
          </div>
          <div className="grid gap-4">
            {VERIFIED_WORKS.map((w) => (
              <div key={w.id} className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
                <div className="font-mono text-xs text-blue-300">{w.num} · {w.tag}</div>
                <h2 className="font-display text-lg mt-1">{w.title}</h2>
                <p className="text-xs text-zinc-400 mt-1">{w.summary}</p>
              </div>
            ))}
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium"
          >
            <Mail className="w-4 h-4" />
            <span>Email {PROFILE.email}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-black text-[#F4F4F5] overflow-hidden select-none">
      {/* Live 3D Three.js + GLSL WebGL World */}
      <KeragoScene
        act={act}
        bustMode={bustMode}
        activeNode={activeNode}
        onSelectNode={handleSelectNode}
        onProjectNodes={setProjectedNodes}
        onMeshLoaded={() => setMeshLoaded(true)}
        onWebGLUnsupported={() => setWebglUnsupported(true)}
      />

      {/* Minimal Top HUD (zero loading bar above navbar) */}
      <header className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-5 md:px-8 py-5 pointer-events-none">
        <button
          type="button"
          onClick={() => {
            if (act === 'mind') setActiveNode(null);
            else setAct('gate');
          }}
          className="pointer-events-auto font-display italic text-[22px] tracking-tight text-white hover:opacity-80 transition-opacity"
        >
          anirudh.
        </button>

        <div className="pointer-events-auto flex items-center gap-2.5">
          {act === 'mind' && (
            <button
              type="button"
              onClick={handleReplayIntro}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay intro</span>
            </button>
          )}

          {act !== 'gate' && (
            <button
              type="button"
              onClick={() => handleJumpNode('contact')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs text-zinc-200 hover:bg-white hover:text-black transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Direct Mail</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={muted ? 'Enable ambient sound' : 'Mute ambient sound'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5 text-zinc-400" /> : <Volume2 className="w-3.5 h-3.5 text-blue-300" />}
            <span className="hidden sm:inline">
              {muted ? 'Sound off' : "Anirudh's sound"}
            </span>
          </button>
        </div>
      </header>

      {/* ACT 0: GATE OVERLAY ("Step inside my mind.") */}
      <AnimatePresence>
        {act === 'gate' && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-14 sm:pb-20 px-6 text-center pointer-events-none"
          >
            <div className="max-w-md space-y-4 pointer-events-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Anirudh Janjirala · Full-Stack &amp; AI Engineer
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white leading-[1.08]">
                Step inside my mind.
              </h1>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Explore a real-time 3D vector portrait sculpted from my photo, then walk through my systems, ask my AI, or send me a direct email.
              </p>

              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnterExperience(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-black border border-white/25 text-sm font-medium backdrop-blur-md transition-all shadow-[0_0_40px_rgba(96,165,250,0.22)]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>
                    {meshLoaded ? 'Step inside, sound on' : 'Preparing 3D vector mind…'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleEnterExperience(false)}
                  className="text-xs text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  Enter quietly without audio
                </button>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* ACT 1: PORTRAIT INTRO HUD (Synced captions + Live Vector Mode Toggle + Skip intro) */}
      <AnimatePresence>
        {act === 'portrait' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-10 px-5 md:px-8 pb-6 flex flex-col md:flex-row items-center justify-between gap-3.5 pointer-events-none"
          >
            {/* Left: Interactive 3D Mode Switcher right on the Bust */}
            <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/65 border border-white/15 backdrop-blur-md p-1">
              {(
                [
                  { id: 'hybrid', label: 'Vector + Light' },
                  { id: 'vector', label: 'Pure Vector' },
                  { id: 'particles', label: 'Point Cloud' },
                ] as { id: BustRenderMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setBustMode(m.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                    bustMode === m.id
                      ? 'bg-white text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Center: Synced Studio Captions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={captionIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="text-center max-w-md px-2"
              >
                <p className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                  {INTRO_CAPTIONS[captionIndex].text}
                </p>
                <p className="mt-1 font-mono text-[11px] text-zinc-400">
                  {INTRO_CAPTIONS[captionIndex].sub}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Right: Skip intro */}
            <button
              type="button"
              onClick={handleSkipIntro}
              className="pointer-events-auto px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs text-zinc-300 hover:text-white hover:bg-white/15 backdrop-blur-md transition-colors"
            >
              Skip intro →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACT 2: CONSTELLATION 3D-PROJECTED FLOATING LABELS */}
      {act === 'mind' && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          {projectedNodes.map((proj) => {
            if (!proj.visible) return null;
            const meta = MIND_NODES.find((m) => m.id === proj.id);
            if (!meta) return null;
            const isSelected = activeNode === meta.id;

            // Hide floating spatial label if drawer is open on desktop right or mobile bottom
            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => handleSelectNode(meta.id)}
                style={{
                  transform: `translate3d(${proj.x}px, ${proj.y}px, 0) translate(-50%, 28px)`,
                }}
                className={`pointer-events-auto fixed top-0 left-0 px-3 py-1 rounded-full border backdrop-blur-md text-[11px] transition-colors ${
                  isSelected
                    ? 'bg-white text-black border-white font-medium shadow-[0_0_24px_rgba(255,255,255,0.4)]'
                    : 'bg-black/60 text-zinc-200 border-white/15 hover:border-blue-400/60 hover:text-white'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70 mr-1.5">{meta.num}</span>
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ACT 2: BOTTOM CONSTELLATION NAVIGATION DOCK */}
      <AnimatePresence>
        {act === 'mind' && (
          <motion.nav
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            aria-label="Constellation Navigation"
            className="fixed bottom-3.5 sm:bottom-4 inset-x-0 z-20 flex justify-center px-2 sm:px-3 pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center justify-center gap-0.5 sm:gap-1 max-w-full rounded-full bg-black/80 border border-white/15 backdrop-blur-xl p-1 sm:p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
              {MIND_NODES.map((node) => {
                const isSelected = activeNode === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectNode(node.id)}
                    className={`shrink-0 inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-black font-medium'
                        : 'text-zinc-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {node.id === 'ai' && (
                      <Sparkles
                        className={`hidden sm:inline w-3 h-3 ${isSelected ? 'text-black' : 'text-blue-400'}`}
                      />
                    )}
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ACTIVE NODE DARK-GLASS DRAWER */}
      <MindDrawer
        activeNode={act === 'mind' ? activeNode : null}
        bustMode={bustMode}
        onChangeBustMode={setBustMode}
        onClose={() => setActiveNode(null)}
        onJumpNode={handleJumpNode}
      />
    </div>
  );
}

export default App;
