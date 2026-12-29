import { Silk } from "./Silk";
import { useRef, useEffect, useLayoutEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Play,
  Square,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const git = "https://github.com/anirudhjanjirala",
  email = "anirudhjanjirala@gmail.com";
const projects = [
  [
    "Agam",
    "Trading platform",
    "Test strategies, simulate trades and track returns after fees across stocks, crypto and forex.",
    "Next.js, FastAPI, Polars",
    "Agam-Paper-Trading",
  ],
  [
    "Sravani",
    "Voice AI",
    "A hospital appointment demo that lets callers switch between Telugu, Hindi, Tamil and English.",
    "Gemini Live, WebSockets, FastAPI",
    "sravani-voice-agent",
  ],
  [
    "SETU",
    "Business software",
    "Voice calls, CRM and billing in one workspace, with isolated business records. Dashboard shown with sample data.",
    "Python, PostgreSQL, SQLAlchemy",
    "SETU",
  ],
];
const caseStudies = [
  {
    name: "Agam Paper Trading",
    tag: "01 / 03 · Trading platform",
    image: "./agam.png",
    imageAlt: "Agam paper trading terminal interface",
    problem:
      "Retail and algorithmic traders rarely get a zero-cost simulator that models real statutory taxes, exchange fees, and non-resettable capital discipline across multiple asset classes.",
    architecture:
      "Next.js 16 + React 19 synchronized 16-chart workspace wired to a FastAPI + Polars vectorized backtester and isolated SQLite/SQLAlchemy multi-currency vaults running locally with zero paid API lock-in.",
    highlights: [
      "40,808 global instruments across stocks, ETFs, crypto, and G10 forex desks",
      "Statutory fee & tax engine covering STT/CTT/SEBI, SEC Sec 31, UK SDRT, EU FTT, and maker-taker spreads",
      "Vectorized strategy backtester, order-flow suite (POC/TPO/Footprint), and scaled limit ladders",
    ],
    stack: ["Next.js 16", "React 19", "FastAPI", "Polars", "SQLAlchemy"],
    repoUrl: git + "/Agam-Paper-Trading",
  },
  {
    name: "Sravani Voice Agent",
    tag: "02 / 03 · Live Voice AI",
    image: "./voice.png",
    imageAlt: "Sravani multilingual hospital voice agent interface",
    isPortrait: true,
    problem:
      "Separate STT → LLM → TTS chains create awkward phone lag, produce unnatural textbook translations, and risk hallucinating unconfirmed hospital booking IDs.",
    architecture:
      "Browser AudioWorklet captures 16 kHz PCM16 audio over WebSockets into FastAPI and Gemini Live (gemini-live-1 BidiGenerateContent), driving 16 function-calling tools and 24 kHz playback with 3 ms barge-in fade-out.",
    highlights: [
      "Consent-based live language switching across Telugu, Hindi, Tamil, and English without resetting booking state",
      "Sub-millisecond cached doctor search across 53 departments and 67 doctors with spelling/symptom tolerance",
      "Runtime anti-hallucination guard blocking unconfirmed booking IDs and transparent emergency routing (108 / 112)",
    ],
    stack: ["Gemini Live", "AudioWorklet", "WebSockets", "FastAPI", "Python"],
    repoUrl: git + "/sravani-voice-agent",
  },
  {
    name: "SETU",
    tag: "03 / 03 · Business software",
    image: "./setu.png",
    imageAlt: "SETU multi-tenant dashboard with sample data",
    problem:
      "Multi-tenant voice AI SaaS platforms risk cross-tenant data exposure and lingering WebSocket streams when a caller revokes recording or processing consent mid-call.",
    architecture:
      "FastAPI async runtime, SQLAlchemy 2.0, and a 22-revision linear Alembic migration chain (0001 → 0022) backed by PostgreSQL 17 Forced Row-Level Security, PG LISTEN/NOTIFY cross-worker revocation, and Fernet encrypted storage.",
    highlights: [
      "Database-enforced tenant isolation via PostgreSQL 17 Forced RLS on app.tenant_id",
      "Cross-worker mid-call consent withdrawal cuts active WebSocket voice sessions immediately",
      "Three zero-build surfaces: voice desk UI, business CRM & billing panel, and platform admin console",
    ],
    stack: ["FastAPI", "PostgreSQL 17 RLS", "SQLAlchemy 2.0", "Alembic 0022", "Gemini Live"],
    repoUrl: git + "/SETU",
  },
];
const services = [
  [
    "Voice agents",
    "Let customers book by phone in their own language. I build the call flow, calendar integration and handoff to your team.",
    "Sravani",
    "sravani-voice-agent",
  ],
  [
    "Web apps",
    "Replace scattered spreadsheets with a shared workspace. I build dashboards, APIs and access controls for each role.",
    "SETU",
    "SETU",
  ],
  [
    "Forecasting",
    "Turn historical prices into weekly forecasts. I clean the data, compare models and show how they perform on unseen weeks.",
    "Commodity forecasts",
    "food-commodity-price-forecasting",
  ],
];
// Wheat, one-week horizon, Jun 12–Dec 4 2026. Actual and walk-forward forecast.
// https://github.com/anirudhjanjirala/food-commodity-price-forecasting/blob/main/reports/holdout_predictions.csv
const wheat = [
  [215.12, 216.86],
  [220.85, 214.39],
  [216.0, 220.15],
  [214.28, 215.29],
  [224.73, 213.56],
  [242.01, 224.06],
  [252.21, 241.42],
  [241.48, 251.67],
  [235.36, 240.89],
  [238.91, 234.75],
  [248.66, 238.32],
  [265.1, 248.11],
  [273.9, 264.63],
  [263.8, 273.47],
  [265.11, 263.33],
  [261.82, 264.64],
  [251.55, 261.34],
  [252.6, 251.03],
  [245.83, 252.09],
  [233.43, 245.29],
  [222.85, 232.84],
  [220.11, 222.22],
  [217.36, 219.47],
  [213.46, 216.71],
  [209.32, 212.8],
  [212.17, 208.64],
];
function ServiceVisual({ index }: { index: number }) {
  const [week, setWeek] = useState(12);
  if (index === 1)
    return (
      <figure className="previewWindow">
        <figcaption>
          <span>● ● ●</span> SETU / Demo workspace
        </figcaption>
        <img
          src="./setu.png"
          alt="SETU web app with sample contacts, open leads and follow-up tasks"
        />
      </figure>
    );
  if (index === 2)
    return (
      <div className="chart-reader">
      <svg
        className="wheat"
        viewBox="0 0 420 258"
        role="img"
        aria-label="Weekly wheat prices from June to December 2026, actual prices and one-week forecasts in US dollars per metric ton"
      >
        <text x="12" y="27" fontWeight="750" fontSize="21">
          Wheat
        </text>
        <text x="12" y="48">
          USD / metric ton
        </text>
        <path d="M196 22h25" stroke="currentColor" strokeWidth="3" />
        <text x="228" y="27">
          Actual
        </text>
        <path
          d="M293 22h25"
          stroke="var(--blue)"
          strokeWidth="3"
          strokeDasharray="6 3"
        />
        <text x="324" y="27">
          Forecast
        </text>
        {[200, 220, 240, 260, 280].map((n) => (
          <g key={n} transform={"translate(0 " + (620 - 2 * n) + ")"}>
            <text x="10" y="5">
              {n}
            </text>
            <path d="M48 0H407" stroke="#12121426" />
          </g>
        ))}
        {[0, 1].map((k) => (
          <polyline
            key={k}
            points={wheat
              .map((r, i) => [48 + 14.3 * i, 620 - 2 * r[k]].join(","))
              .join(" ")}
            fill="none"
            stroke={k ? "var(--blue)" : "currentColor"}
            strokeWidth="3"
            strokeLinejoin="round"
            strokeDasharray={k ? "6 4" : undefined}
          />
        ))}
        <g transform={"translate(" + (48 + 14.3 * week) + " 0)"}>
          <path d="M0 60V220" stroke="currentColor" opacity=".45"/>
          {wheat[week].map((price,k)=><circle key={k} cy={620-2*price} r="5" fill={k?"var(--blue)":"currentColor"} stroke="white"/>)}
        </g>
        <text x="48" y="245">
          Jun 12, 2026
        </text>
        <text x="405" textAnchor="end" y="245">
          Dec 4, 2026
        </text>
      </svg>
      <input type="range" min="0" max={wheat.length-1} value={week}
        aria-label="Wheat price comparison week" onChange={e=>setWeek(+e.target.value)} />
      <output>{new Date(2026,5,12+7*week).toLocaleDateString("en-US",{month:"short",day:"numeric"})} · Actual ${wheat[week][0].toFixed(2)} · Forecast ${wheat[week][1].toFixed(2)}</output>
      </div>
    );
  return (
    <svg className="mark" viewBox="0 0 420 320" aria-hidden="true">
      {Array.from({ length: 39 }, (_, i) => {
        const x = 20 + i * 10,
          h =
            10 +
            Math.sin((i * Math.PI) / 38) ** 2 *
              (40 + 88 * Math.cos(i * 0.54) ** 2);
        return (
          <line
            key={i}
            x1={x}
            x2={x}
            y1={160 - h}
            y2={160 + h}
            strokeWidth="7"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
const stops = ["entry", "sravani", "setu", "about", "services", "contact"];
const turns = [
  [0, -9],
  [14, 3],
  [-13, -4],
  [0, 10],
  [10, -5],
  [-9, 4],
];
function Project({
  i,
  onOpenStudy,
}: {
  i: number;
  onOpenStudy: (index: number) => void;
}) {
  const [name, type, desc, stack, repo] = projects[i];
  return (
    <section className={"frame project item" + i}>
      <div className="title">
        <h2>{name.toUpperCase()}</h2>
        <em>{["Trading", "Live Voice", "CRM"][i]}</em>
      </div>
      <div className={"device " + (i === 1 ? "mobile" : "laptop")}>
        <button
          type="button"
          className="device-btn"
          aria-label={"Read " + name + " case study"}
          onClick={() => onOpenStudy(i)}
        >
          <img
            src={["./agam.png", "./voice.png", "./setu.png"][i]}
            alt={name + (i === 2 ? " dashboard with sample data" : " interface")}
            decoding="async"
          />
        </button>
      </div>
      <div className="summary">
        <small>Selected work &nbsp; 0{i + 1} / 03</small>
        <h3>
          {type}
          <span>.</span>
        </h3>
        <div className="summary-links">
          <button
            type="button"
            className="study-link"
            onClick={() => onOpenStudy(i)}
          >
            Case study
          </button>
          <a
            href={git + "/" + repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            View code <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div className="story">
        <p>{desc}</p>
        <small>{stack}</small>
      </div>
    </section>
  );
}
const allSectionIds = ["top", ...stops] as const;

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [override, setOverride] = useState(false);
  const [service, choose] = useState(0),
    [copied, copy] = useState(false);
  const [activeStop, setActiveStop] = useState(0);
  const [openStudy, setOpenStudy] = useState<number | null>(null);

  const fly = useRef<((id:string)=>boolean) | null>(null);
  function jump(dir: number) {
    const nextIdx = Math.max(
      0,
      Math.min(allSectionIds.length - 1, activeStop + dir),
    );
    if (nextIdx === activeStop) return;
    jumpToId(allSectionIds[nextIdx]);
  }

  function jumpToId(id: string) {
    if (!fly.current?.(id)) document.getElementById(id)?.scrollIntoView({behavior:fly.current?"smooth":"instant"});
  }

  // Idle preload off-screen images after Hero mounts to prevent first-scroll pop-in.
  useEffect(() => {
    const urls = ["./agam.png", "./voice.png", "./setu.png", "./anirudh-portrait.jpg"];
    const preload = () => {
      urls.forEach((url) => {
        const img = new Image();
        img.src = url;
      });
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(preload, { timeout: 1800 });
      return () => w.cancelIdleCallback?.(id);
    }
    const tid = window.setTimeout(preload, 700);
    return () => window.clearTimeout(tid);
  }, []);

  // Keyboard navigation: ArrowUp/ArrowDown step between sections; Escape closes case study drawer.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openStudy !== null) {
        e.preventDefault();
        setOpenStudy(null);
        return;
      }
      if (openStudy !== null || playing) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        jump(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        jump(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Lock background scroll while Case Study drawer is open.
  useEffect(() => {
    if (openStudy === null) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [openStudy]);
  useLayoutEffect(() => {
    // Some mobile browsers update the visual viewport before CSS viewport units.
    const viewport = window.visualViewport;
    const root = document.documentElement;
    let pending = 0;
    function syncHeight() {
      pending = 0;
      if (viewport && Math.abs(viewport.scale - 1) > 0.01) return;
      const height = Math.round(viewport?.height ?? window.innerHeight);
      if (height > 0) root.style.setProperty("--screen-height", height + "px");
    }
    function scheduleHeight() {
      if (!pending) pending = requestAnimationFrame(syncHeight);
    }
    syncHeight();
    viewport?.addEventListener("resize", scheduleHeight);
    window.addEventListener("resize", scheduleHeight);
    root.classList.toggle("motion-opt-in", override);
    const mm = gsap.matchMedia();
    if (!override)
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const anchors = gsap.utils.toArray<HTMLElement>(".stop");
        const sections = gsap.utils.toArray<HTMLElement>(".frame:not(.hero)");
        anchors.forEach((anchor, i) => {
          anchor.removeAttribute("id");
          sections[i].id = stops[i];
        });
        return () =>
          anchors.forEach((anchor, i) => {
            sections[i].removeAttribute("id");
            anchor.id = stops[i];
          });
      });
    mm.add(override ? "all" : "(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h1", { clipPath: "inset(0 0 100% 0)", duration: 0.78 });
      gsap.from(".autograph", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.8,
        delay: 0.45,
      });
      const frames = gsap.utils.toArray<HTMLElement>(".scene .frame");
      const gate = document.querySelector<HTMLElement>(".gate")!;
      const anchors = gsap.utils.toArray<HTMLElement>(".stop");
      const clamp = gsap.utils.clamp(0, 1);
      function smooth(v: number) {
        const t = clamp(v);
        return t * t * (3 - 2 * t);
      }
      // Cache viewport metrics outside scroll ticks to eliminate layout thrashing.
      let vw = innerWidth;
      let vh = innerHeight;
      const updateViewport = () => {
        vw = innerWidth;
        vh = innerHeight;
      };
      window.addEventListener("resize", updateViewport, { passive: true });
      // Move the virtual camera along the row of devices. Each shot starts
      // and ends at the original layout so reverse scrolling follows the same path.
      const scene = document.querySelector<HTMLElement>(".scene")!;
      const strip = document.querySelector<HTMLElement>(".film")!;
      const dots = strip.querySelector<HTMLElement>(".film-dots");
      const shots = frames.slice(1, 4).map((frame) => ({
        frame,
        screen: frame.querySelector<HTMLElement>(".device")!,
        title: frame.querySelector<HTMLElement>(".title")!,
        left: frame.querySelector<HTMLElement>(".summary")!,
        right: frame.querySelector<HTMLElement>(".story")!,
      }));
      const signal = strip.querySelector<HTMLElement>(".signal")!;
      let tracking = false;
      function leaveTracking() {
        if (!tracking) return;
        tracking = false;
        scene.classList.remove("tracking");
        strip.style.opacity = "0";
        shots.forEach(({ screen, title, left, right }) => {
          screen.style.transform = "";
          screen.style.opacity = "";
          title.style.transform = "";
          title.style.opacity = "";
          left.style.transform = "";
          left.style.opacity = "";
          right.style.transform = "";
          right.style.opacity = "";
        });
      }
      function track(pos: number) {
        tracking = true;
        scene.classList.add("tracking");
        const segment = pos < 2 ? 0 : 1;
        const u = pos - 1 - segment;
        const side = segment === 0 ? 1 : -1;
        const distance = Math.min(u, 1 - u);
        const close = smooth((distance - 0.05) / 0.32);
        const portrait = vw < vh;
        const travel = portrait
          ? smooth((u - 0.2) / 0.6)
          : smooth((u - 0.25) / 0.5);
        const copyExit = smooth((distance - 0.045) / 0.21);
        const narrow = portrait;
        const camera = segment + travel;
        strip.style.opacity = String(copyExit);
        strip.style.setProperty("--travel", String((pos - 1) / 2));
        if (dots) {
          dots.style.transform = `translate3d(${(-camera * vw * 0.14).toFixed(1)}px,0,0)`;
        }
        const across = side * (0.5 - travel) * (narrow ? 118 : 80);
        signal.style.transform = `translate3d(${(across + (narrow ? 6 : 10)).toFixed(2)}vw,0,0) scaleY(${(0.55 + 0.45 * Math.cos(travel * 4 * Math.PI)).toFixed(3)})`;
        signal.style.opacity = String(
          smooth((0.42 - Math.abs(travel - 0.5)) / 0.23),
        );
        shots.forEach(({ frame, screen, title, left, right }, index) => {
          const delta = index - camera;
          const visible = Math.abs(delta) < 1;
          frame.style.visibility = visible ? "visible" : "hidden";
          if (!visible) return;
          frame.style.transform = "none";
          frame.style.opacity = "1";
          frame.style.clipPath = "none";
          const offset = delta * side;
          const pitch = side * close * (4 + 4 * Math.cos(u * Math.PI));
          const yaw = close * (side * (1 - 2 * u) * 23 - offset * 19);
          const roll = side * close * (1 - 2 * u) * 5;
          const x = offset * (narrow ? 118 : 80);
          const y = close * ((narrow ? 6 : -11) + side * delta * 12);
          const magnification =
            index === 1 ? (narrow ? 2.08 : 1.56) : narrow ? 1.52 : 1.68;
          const scale = 1 + (magnification - 1) * close;
          screen.style.transform = `translate3d(${x.toFixed(2)}vw,${y.toFixed(2)}svh,0) perspective(1400px) rotateY(${yaw.toFixed(2)}deg) rotateX(${pitch.toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          screen.style.opacity = String(
            1 - smooth((Math.abs(delta) - 0.61) / 0.36),
          );
          const opacity = String(1 - copyExit);
          title.style.opacity =
            left.style.opacity =
            right.style.opacity =
              opacity;
          title.style.transform = `translate3d(0,${(-55 * copyExit).toFixed(2)}%,0) scale(${(1 + copyExit * 0.28).toFixed(3)})`;
          left.style.transform = `translate3d(${(-12 * copyExit).toFixed(2)}vw,0,0)`;
          right.style.transform = `translate3d(${(12 * copyExit).toFixed(2)}vw,0,0)`;
        });
      }

      // The masks share a vanishing point, but pass the viewer at different depths.
      const layers = gsap.utils.toArray<HTMLElement>(".iris-layer");
      function aperture(t:number, section:number) {
        const depth = smooth((t-.18)/.62);
        const x = 50 + (section===4 ? -18 : 14)*(1-depth);
        const y = 50 + (section===6 ? 17 : -4)*(1-depth);
        function mask(progress:number) {
          if(progress>=1) return "none";
          const r = progress*Math.hypot(vw*.72,vh*.7);
          if(section===5) {
            const a=x-95*progress, b=x+95*progress;
            return `polygon(${a+17}% 0, ${b+17}% 0, ${b-17}% 100%, ${a-17}% 100%)`;
          }
          if(section===6) return `ellipse(${r*1.65}px ${r}px at ${x}% ${y}%)`;
          return `circle(${r}px at ${x}% ${y}%)`;
        }
        layers.forEach((layer,i)=>{
          const p=smooth((t-.19-i*.072)/.46);
          layer.style.visibility=p>0 && t<.81 ? "visible":"hidden";
          if(p>0 && t<.81) layer.style.clipPath=mask(p);
        });
        return mask(smooth((t-.34)/.46));
      }
      function passage(from:number,to:number,t:number) {
        const section=Math.max(from,to);
        const clip=aperture(t,section);
        const push=smooth((t-.12)/.48);
        const land=1-smooth((t-.32)/.55);
        frames.forEach((el,i)=>{
          if(i!==from && i!==to){
            el.style.visibility="hidden";
            return;
          }
          const entering=i===to;
          el.style.visibility=(entering ? t>.34 : t<.65)?"visible":"hidden";
          el.style.zIndex=entering?"3":"1";
          el.style.opacity="1";
          el.style.clipPath=entering?clip:"none";
          el.style.transformOrigin="50% 50%";
          const amount=entering?land:push;
          const scale=1+amount*(entering ? .16 : .42);
          const dx=section===6?0:(section===4?1:-1)*amount*(entering ? -3 : 12);
          const dy=section===6?amount*(entering ? 4 : -14):0;
          el.style.transform=amount ? `translate3d(${dx}%,${dy}%,0) scale(${scale})` : "none";
        });
      }
      let prior = -1;
      function draw(pos: number) {
        const active = Math.round(pos);
        if (prior !== active) {
          setActiveStop(active);
        }
        if (pos > 3) {
          leaveTracking();
          gate.style.visibility="hidden";
          const start=Math.min(Math.floor(pos),frames.length-2);
          passage(start,start+1,pos-start);
          frames.forEach((el,i)=>{el.inert=i!==active});
          prior=active;
          return;
        }
        layers.forEach(layer=>{layer.style.visibility="hidden"});
        if (pos >= 1 && pos <= 3) {
          frames.forEach((el, i) => {
            if (i < 1 || i > 3) el.style.visibility = "hidden";
            el.style.zIndex = "";
            el.inert = i !== active;
          });
          gate.style.visibility = "hidden";
          gate.style.opacity = "0";
          track(pos);
          prior = active;
          return;
        }
        leaveTracking();
        frames.forEach((el, i) => {
          const d = i - pos;
          if (prior !== active) el.inert = active !== i;
          if (Math.abs(d) >= 0.84) {
            if (el.style.visibility !== "hidden") el.style.visibility = "hidden";
            return;
          }
          const incoming = d > 0;
          const gap = incoming ? i - 1 : i;
          const [, pitch] = turns[gap] ?? [0, 0];
          // Original WORK camera path, with perspective local to each plane.
          if (gap === 0) {
            const t = clamp((Math.abs(d) - 0.12) / 0.72);
            const alpha = incoming ? smooth((pos - 0.49) / 0.14) : 1 - smooth((pos - 0.14) / 0.21);
            const aperture = smooth((pos - 0.65) / 0.16);

            const z = (incoming ? -5000 : 2300) * t * t;
            const tilt = pitch * Math.sin(t * Math.PI) * Math.sign(d);
            const radius = 0.058 * vw * Math.pow(48, clamp((pos - 0.18) / 0.63)) * 0.26 * (1 - z / 1300);
            el.style.clipPath = incoming && aperture < 1 ? "circle(" + (radius + aperture * Math.max(vw, vh)) + "px at center)" : "none";
            el.style.visibility = alpha > 0 ? "visible" : "hidden";
            el.style.zIndex = incoming ? "2" : "1";
            el.style.transform = `perspective(1300px) translateZ(${z}px) rotateX(${tilt}deg)`;
            el.style.opacity = String(alpha);
            return;
          }

        });
        const k = clamp((pos - 0.18) / 0.63);
        if (k > 0 && k < 1) {
          gate.style.visibility = "visible";
          gate.style.opacity = Math.min(1, k * 4, (1 - k) * 5).toFixed(3);
          gate.style.transform = `scale(${(Math.pow(48, k) * 0.26).toFixed(3)})`;
        } else if (gate.style.visibility !== "hidden") {
          gate.style.visibility = "hidden";
          gate.style.opacity = "0";
        }
        prior = active;
      }
      // Keep free scrolling and map every section anchor to a resting view.
      let positions: number[] = [];
      let flight: gsap.core.Tween | undefined;
      function update(progress: number) {
        if (flight) return;
        if (!positions.length) return;
        const y = progress * positions[positions.length - 1];
        const index = positions.findIndex((stop) => stop >= y);
        if (index < 1) {
          draw(index === 0 ? 0 : stops.length);
          return;
        }
        draw(
          index -
            1 +
            (y - positions[index - 1]) /
              (positions[index] - positions[index - 1]),
        );
      }
      ScrollTrigger.create({
        trigger: ".runway",
        start: "top top",
        end: () => "+=" + anchors[anchors.length - 1].offsetTop,
        // Finish partial reveals after input stops, leaving the project rail free.
        snap: {
          inertia: false,
          delay: 0.2,
          duration: { min: 0.2, max: 0.48 },
          ease: "power2.inOut",
          snapTo: (progress: number, trigger?: ScrollTrigger) => {
            const end = positions[positions.length - 1];
            const y = progress * end;
            if (flight || !end || y <= positions[3]) return progress;
            const next = positions.findIndex(stop => stop >= y);
            if (next < 4) return progress;
            const fraction = (y - positions[next-1]) / (positions[next] - positions[next-1]);
            if (fraction < .07 || fraction > .93) return progress;
            return positions[trigger?.direction === -1 ? next-1 : next] / end;
          },
        },
        onRefresh: (self) => {
          updateViewport();
          positions = [0, ...anchors.map((el) => el.offsetTop)];
          update(self.progress);
        },
        onUpdate: (self) => {
          update(self.progress);
        },
      });
      function cancelFlight(){
        if(!flight)return;
        flight.kill();
        flight=undefined;
        window.scrollTo(0,positions[prior]);draw(prior);
      }
      // Direct navigation bypasses unrelated sections, even across several stops.
      fly.current=(id)=>{
        const to=allSectionIds.findIndex(key=>key===id);
        if(to<0||!positions.length)return false;
        const from=prior;
        cancelFlight();
        if(from<0||from===to||Math.max(from,to)<4)return false;
        leaveTracking();
        gate.style.visibility="hidden";

        const state={t:0};
        flight=gsap.to(state,{t:1,duration:1.08,ease:"sine.inOut",onUpdate:()=>{
          const t=state.t;

          const active=t<.5?from:to;
          if(prior!==active)setActiveStop(active);
          prior=active;
          passage(Math.min(from,to),Math.max(from,to),from<to?t:1-t);
          frames.forEach((el,i)=>{el.inert=i!==active});
        },onComplete:()=>{window.scrollTo(0,positions[to]);flight=undefined;draw(to)}});
        return true;
      };
      window.addEventListener("wheel",cancelFlight,{passive:true});
      window.addEventListener("touchstart",cancelFlight,{passive:true});
      return () => {
        flight?.kill();
        layers.forEach(layer=>layer.style.visibility="hidden");
        fly.current=null;
        window.removeEventListener("wheel",cancelFlight);
        window.removeEventListener("touchstart",cancelFlight);
        window.removeEventListener("resize", updateViewport);
        leaveTracking();
        frames.forEach((el) => {
          el.inert = false;
          el.removeAttribute("style");
        });
      };
    });
    return () => {
      mm.revert();
      root.classList.remove("motion-opt-in");
      viewport?.removeEventListener("resize", scheduleHeight);
      window.removeEventListener("resize", scheduleHeight);
      cancelAnimationFrame(pending);
      root.style.removeProperty("--screen-height");
    };
  }, [override]);
  useLayoutEffect(() => {
    if (!playing) return;
    const finish = () => setPlaying(false);
    const interrupt = (e: Event) => {
      if (e.target instanceof Element && e.target.closest(".stop-tour")) return;
      finish();
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key.startsWith("Arrow") || e.key === " ")
        finish();
    };
    const cursor = { y: window.scrollY };
    const reel = gsap.timeline({
      onComplete: finish,
      onUpdate: () => window.scrollTo(0, cursor.y),
    });
    // Resolve each anchor when its shot starts so mobile browser chrome can resize.
    for (const [index, id] of ["entry", "sravani", "setu"].entries()) {
      reel.to(
        cursor,
        {
          y: () => document.getElementById(id)!.offsetTop,
          duration: index ? 3.6 : 1.6,
          ease: index ? "none" : "power1.inOut",
        },
        index ? "+=0.42" : 0,
      );
    }
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("keydown", keys);
    window.addEventListener("orientationchange", finish);
    return () => {
      reel.kill();
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("orientationchange", finish);
    };
  }, [playing]);
  return (
    <main
      id="top"
      onClick={(e) => {
        const target = (e.target as Element).closest<HTMLAnchorElement>(
          'a[href^="#"]',
        );
        if (
          !target ||
          e.defaultPrevented ||
          (!override && matchMedia("(prefers-reduced-motion: reduce)").matches)
        )
          return;
        e.preventDefault();
        jumpToId(target.hash.slice(1));
      }}
    >
      <header>
        <a className="logo" href="#top">
          AJ<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a
            href="#entry"
            className={activeStop >= 1 && activeStop <= 3 ? "is-active" : undefined}
          >
            Work
          </a>
          <a
            href="#about"
            className={activeStop === 4 ? "is-active" : undefined}
          >
            About
          </a>
          <a
            href="#services"
            className={activeStop === 5 ? "is-active" : undefined}
          >
            Services
          </a>
        </nav>
        <a className="cta" href="#contact">
          Get in touch <ArrowUpRight size={18} />
        </a>
      </header>
      <div className="runway">
        {stops.map((id, index) => (
          <div
            className="stop"
            key={id}
            id={id}
            style={{ top: 135 + index * 100 + Math.min(index, 2) * 45 + "svh" }}
          />
        ))}
        <div className="scene">
          {["#1623aa", "#647eff"].map((background,i)=>(
            <div className="iris-layer" key={i} style={{background}} aria-hidden="true" />
          ))}
          <section className="frame hero">
            <Silk />
            <div className="name">
              <h1>ANIRUDH</h1>
              <div className="autograph">Janjirala</div>
            </div>
            <div className="edge bio">
              <small>Hyderabad, India</small>
              <h2>
                AI & full-stack
                <br />
                engineer<span>.</span>
              </h2>
              <button
                className="explore play-work"
                onClick={() => {
                  if (matchMedia("(prefers-reduced-motion: reduce)").matches)
                    setOverride(true);
                  setPlaying(true);
                }}
              >
                <Play size={18} fill="currentColor" />
                Play work
              </button>
              <a className="explore manual-work" href="#entry">
                <ArrowDown size={18} /> View projects
              </a>
            </div>
            <div className="edge availability">
              <div>
                <i /> Available for freelance
              </div>
              <p>
                I build voice agents, web apps and data tools for businesses.
              </p>
            </div>
            <img
              className="portrait"
              alt="Anirudh Janjirala"
              src="./anirudh-human.webp"
              fetchPriority="high"
            />
          </section>
          <div className="gate" aria-hidden="true">
            W<span>O</span>RK
          </div>

          <div className="film" aria-hidden="true">
            <span className="film-dots" />
            <aside className="signal">
              {Array.from({ length: 31 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height:
                      6 +
                      Math.pow(Math.sin((i * Math.PI) / 30), 2) *
                        (26 + 65 * Math.pow(Math.cos(i * 4.2), 2)) +
                      "%",
                  }}
                />
              ))}
            </aside>
          </div>
          <Project i={0} onOpenStudy={setOpenStudy} />
          <Project i={1} onOpenStudy={setOpenStudy} />
          <Project i={2} onOpenStudy={setOpenStudy} />
          <section className="frame journal">
            <figure>
              <img
                src="./anirudh-portrait.jpg"
                alt="Anirudh Janjirala"
                decoding="async"
              />
              <figcaption>Hyderabad, India</figcaption>
            </figure>
            <div className="notes">
              <small>About me</small>
              <h2>
                Hi, I’m <em>Anirudh.</em>
              </h2>
              <p>
                I build AI products and web apps in Hyderabad. I like
                working on the details that make software useful, like letting a
                caller switch languages halfway through booking an appointment.
              </p>
              <div className="proof">
                <small>4 merged open-source fixes</small>
                <a
                  href="https://github.com/openvinotoolkit/openvino.genai/pull/5081"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="proof-title">
                    OpenVINO GenAI <b className="merged-pill">Merged</b>
                  </span>
                  <span>01 ↗</span>
                </a>
                <a
                  href="https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="proof-title">
                    Red Hat AAP demo <b className="merged-pill">Merged</b>
                  </span>
                  <span>03 ↗</span>
                </a>
              </div>
            </div>
          </section>
          <section className="frame studio">
            <div className="chooser">
              <small>Services &nbsp; / &nbsp; 0{service + 1} of 03</small>
              <div>
                {services.map(([name], i) => (
                  <button
                    key={name}
                    aria-pressed={service === i}
                    onClick={() => choose(i)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="offer" key={service} aria-live="polite">
              {service === 2 ? (
                <div className="showcase"><ServiceVisual index={service} /></div>
              ) : (
                <div className="showcase">
                  <ServiceVisual index={service} />
                  <button className="preview-study" onClick={()=>setOpenStudy(service+1)}>
                    Explore {services[service][2]} case study <ArrowUpRight size={16}/>
                  </button>
                </div>
              )}
              <div>
                <h2>
                  {services[service][0]}
                  <span>.</span>
                </h2>
                <p>{services[service][1]}</p>
                <div className="actions">
                  <a
                    className="cta"
                    href={
                      "mailto:" +
                      email +
                      "?subject=" +
                      encodeURIComponent(services[service][0] + " project")
                    }
                  >
                    Start a project <ArrowUpRight size={17} />
                  </a>
                  <a
                    href={git + "/" + services[service][3]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    See {services[service][2]} ↗
                  </a>
                </div>
              </div>
            </div>
            <div className="switcher">
              <button
                aria-label="Previous service"
                onClick={() => choose((service + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Next service"
                onClick={() => choose((service + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </div>
          </section>
          <footer className="frame contact">
            <Silk night />
            <div className="title">
              <h2>LET’S TALK</h2>
              <em>Get in touch</em>
            </div>
            <div className="connect">
              <small>Available for freelance projects</small>
              <div>
                <a href={"mailto:" + email}>{email}</a>
                <button
                  type="button"
                  aria-label={copied ? "Email copied" : "Copy email"}
                  className="copy-btn"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(email);
                      copy(true);
                      setTimeout(() => copy(false), 1800);
                    } catch {
                      location.href = "mailto:" + email;
                    }
                  }}
                >
                  {copied ? <Check /> : <Copy />}
                  {copied && (
                    <span className="copy-toast" role="status" aria-live="polite">
                      Copied
                    </span>
                  )}
                </button>
              </div>
              <nav>
                <a href={git} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/janjirala-anirudh/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a href="#top">
                  Top <ArrowUp size={16} />
                </a>
              </nav>
            </div>
          </footer>
        </div>
      </div>
      {playing && (
        <button className="stop-tour" onClick={() => setPlaying(false)}>
          <Square size={12} fill="currentColor" />
          Stop
        </button>
      )}
      {activeStop >= 1 && activeStop <= 3 && (
        <nav className="work-dots" aria-label="Selected projects">
          {[
            { id: "entry", label: "01 Agam", stop: 1 },
            { id: "sravani", label: "02 Sravani", stop: 2 },
            { id: "setu", label: "03 SETU", stop: 3 },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={"Jump to " + item.label}
              aria-current={activeStop === item.stop ? "step" : undefined}
              className={activeStop === item.stop ? "is-active" : undefined}
              onClick={() => jumpToId(item.id)}
            >
              <span>0{item.stop}</span>
            </button>
          ))}
        </nav>
      )}
      <div className="jump">
        <a
          aria-label="Previous section"
          aria-disabled={activeStop === 0}
          href={
            "#" + allSectionIds[Math.max(0, activeStop - 1)]
          }
          tabIndex={activeStop === 0 ? -1 : 0}
          className={activeStop === 0 ? "is-disabled" : undefined}
          onClick={(e) => {
            e.preventDefault();
            jump(-1);
          }}
        >
          <ArrowUp size={17} />
        </a>
        <a
          aria-label="Next section"
          aria-disabled={activeStop === allSectionIds.length - 1}
          href={
            "#" +
            allSectionIds[Math.min(allSectionIds.length - 1, activeStop + 1)]
          }
          tabIndex={activeStop === allSectionIds.length - 1 ? -1 : 0}
          className={
            activeStop === allSectionIds.length - 1 ? "is-disabled" : undefined
          }
          onClick={(e) => {
            e.preventDefault();
            jump(1);
          }}
        >
          <ArrowDown size={17} />
        </a>
      </div>
      {openStudy !== null && caseStudies[openStudy] && (
        <div
          className="study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="study-drawer-title"
          onClick={() => setOpenStudy(null)}
        >
          <div
            className={
              "study-drawer" +
              (caseStudies[openStudy].isPortrait ? " is-portrait" : "")
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="study-head">
              <small>{caseStudies[openStudy].tag}</small>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setOpenStudy(null)}
              >
                <X size={19} />
              </button>
            </div>
            <div className="study-body">
              <div
                className={
                  "study-media" +
                  (caseStudies[openStudy].isPortrait ? " is-phone" : " is-screen")
                }
              >
                <img
                  className="study-img"
                  src={caseStudies[openStudy].image}
                  alt={caseStudies[openStudy].imageAlt}
                />
              </div>
              <div className="study-copy">
                <h3 id="study-drawer-title">{caseStudies[openStudy].name}</h3>
                <div className="study-grid">
                  <div>
                    <small>Problem</small>
                    <p>{caseStudies[openStudy].problem}</p>
                  </div>
                  <div>
                    <small>Architecture</small>
                    <p>{caseStudies[openStudy].architecture}</p>
                  </div>
                </div>
                <div className="study-highlights">
                  <small>Verified highlights</small>
                  <ul>
                    {caseStudies[openStudy].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="study-foot">
              <div className="study-stack">
                {caseStudies[openStudy].stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="study-actions">
                <a
                  className="cta"
                  href={caseStudies[openStudy].repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View code <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
