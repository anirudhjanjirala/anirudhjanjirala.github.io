import { Details, Signature } from "./Details";
import { serviceMotion } from "./serviceMotion";
import { createMailTransition } from "./mailTransition";

import { createPortraitTransition, waveHeight } from "./portraitTransition";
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
    "Forecasting",
    "Turn historical prices into weekly forecasts. I clean the data, compare models and show how they perform on unseen weeks.",
    "Commodity forecasts",
    "food-commodity-price-forecasting",
  ],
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
  if (index === 2)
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
  if (index === 0)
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
          stroke="var(--accent)"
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
            stroke={k ? "var(--accent)" : "currentColor"}
            strokeWidth="3"
            strokeLinejoin="round"
            strokeDasharray={k ? "6 4" : undefined}
          />
        ))}
        <g transform={"translate(" + (48 + 14.3 * week) + " 0)"}>
          <path d="M0 60V220" stroke="currentColor" opacity=".45"/>
          {wheat[week].map((price,k)=><circle key={k} cy={620-2*price} r="5" fill={k?"var(--accent)":"currentColor"} stroke="white"/>)}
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
          h = waveHeight(i);
        return (
          <line
            key={i}
            style={{animationDelay: (i * .037) + "s"}}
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
const stops = ["entry", "sravani", "setu", "about", "services", "voice-agents", "web-apps", "contact"];

function Project({
  i,
  onOpenStudy,
}: {
  i: number;
  onOpenStudy: (index: number) => void;
}) {
  const [name, type, desc, stack, repo] = projects[i];
  const hardware=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=hardware.current;
    if(!node||i===1)return;
    let gone=false,release:(()=>void)|undefined;
    Promise.all([import("./laptop"),node.querySelector("img")!.decode()]).then(([model])=>{
      if(!gone)release=model.mountLaptop(node,i===0?1:-1);
    }).catch(()=>{/* Keep the CSS laptop if WebGL is unavailable. */});
    return ()=>{gone=true;release?.()};
  },[i]);
  const [clock,setClock]=useState(new Date());
  useEffect(()=>{
    if(i!==1)return;
    const timer=window.setInterval(()=>setClock(new Date()),1000);
    return ()=>clearInterval(timer);
  },[i]);
  return (
    <section className={"frame project item" + i}>
      <div className="title">
        <small>Work &nbsp; / &nbsp; 0{i + 1} of 03</small>
        <h2>{name}<span className={i===2 ? "period" : undefined}>.</span></h2>
        <em>{type}</em>
      </div>
      <div ref={hardware} className={"device " + (i === 1 ? "mobile" : "laptop")}>
        {i!==1 && <div className="deck" aria-hidden="true">
          <div className="keys">{[
            "esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ◉",
            "~ 1 2 3 4 5 6 7 8 9 0 - = ⌫",
            "tab Q W E R T Y U I O P [ ]",
            "caps A S D F G H J K L ; ’ ↵",
            "⇧ Z X C V B N M , . / ⇧",
            "fn ctrl alt ⌘ _ ⌘ ← ↕ →",
          ].map((row,i)=><div key={i}>{row.split(" ").map((key,j)=>
            <i key={j}>{key==="_"?"":key}</i>)}</div>)}</div>
          <div className="trackpad"/>
        </div>}
        <button
          type="button"
          className="device-btn"
          onPointerMove={e => {
            if (e.pointerType !== "mouse") return;
            const box = e.currentTarget.getBoundingClientRect();
            const device = e.currentTarget.parentElement!;
            device.style.setProperty("--tilt-x", String((e.clientX - box.left) / box.width - .5));
            device.style.setProperty("--tilt-y", String((e.clientY - box.top) / box.height - .5));
          }}
          onPointerLeave={e => {
            const device = e.currentTarget.parentElement!;
            device.style.removeProperty("--tilt-x");
            device.style.removeProperty("--tilt-y");
          }}
          aria-label={"Read " + name + " case study"}
          onClick={() => onOpenStudy(i)}
        >
          {i===1 && <span className="always-on" aria-hidden="true"><strong>{clock.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</strong><span>{clock.toLocaleDateString([], {weekday:"short",month:"short",day:"numeric"})}</span></span>}
          {i===1 && <span className="call-ui" aria-hidden="true">
            <span>Incoming call</span>
            <b>S</b>
            <strong>Sravani</strong>
            <span>Yashoda Hospitals · Secunderabad</span>
            <span className="call-meta">AI practice call · Recorded locally</span>
            <span className="call-actions"><span>Decline</span><span>Answer</span></span>
          </span>}
          <img
            src={["./agam-terminal.svg", "./voice.png", "./setu.png"][i]}
            alt={name + (i === 2 ? " dashboard with sample data" : " interface")}
            decoding="async"
          />
        </button>
        {i!==1 && <><div aria-hidden="true" className="lid-back"/><div className="lid-rim" aria-hidden="true"><i/></div></>}
      </div>
      <div className="summary">

        <div className="summary-links">
          <button
            type="button"
            className="study-link"
            onClick={() => onOpenStudy(i)}
          >
            Case study <ArrowUpRight size={16} />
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
  const [copied, copy] = useState(false);
  const [activeStop, setActiveStop] = useState(0);
  const [openStudy, setOpenStudy] = useState<number | null>(null);

  const fly = useRef<((id:string)=>boolean) | null>(null);
  function goService(index: number) { jumpToId(stops[4 + index]); }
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

  // Start the detail view at the visible mockup, including when opened from Services.
  useLayoutEffect(() => {
    if (openStudy === null) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>(".study-backdrop")!;
    const panel = dialog.querySelector<HTMLElement>(".study-drawer")!;
    const source = document.querySelector<HTMLElement>(
      `.item${openStudy}:not([inert]) .device, .studio:not([inert]) .showcase`
    );
    const siblings = Array.from(dialog.parentElement!.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== dialog && !el.inert
    );
    siblings.forEach(el => { el.inert = true; });
    panel.querySelector("button")?.focus({preventScroll:true});
    if (source && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = source.getBoundingClientRect();
      const dest = panel.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - dest.left - dest.width / 2;
      const dy = rect.top + rect.height / 2 - dest.top - dest.height / 2;
      const scale = Math.min(.9, Math.max(.36, rect.width / dest.width));
      panel.animate([
        {transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: .2},
        {transform: "none", opacity: 1},
      ], {duration: 450, easing: "cubic-bezier(.2,.82,.2,1)"});
    }
    return () => {
      siblings.forEach(el => { el.inert = false; });
      previous?.focus({preventScroll:true});
    };
  }, [openStudy]);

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
      // A rotation can clamp scrollY to the new document end before refresh.
      // Remember the last progress measured with the previous runway geometry.
      let stableProgress = 0;
      let resizeProgress: number | undefined;
      let resizeFrame = 0;
      function preserveView() {
        if (!flight && positions.length && anchors[anchors.length - 1].offsetTop !== positions[positions.length - 1]) {
          resizeProgress ??= stableProgress;
          cancelAnimationFrame(resizeFrame);
          resizeFrame = requestAnimationFrame(() => {
            if (resizeProgress !== undefined) scroll.refresh();
          });
        }
        updateViewport();
      }
      window.addEventListener("resize", preserveView, { passive: true });
      // Move the virtual camera along the row of devices. Each shot starts
      // and ends at the original layout so reverse scrolling follows the same path.
      const scene = document.querySelector<HTMLElement>(".scene")!;
      const shots = frames.slice(1, 4).map((frame) => ({
        frame,
        screen: frame.querySelector<HTMLElement>(".device")!,
        title: frame.querySelector<HTMLElement>(".title")!,
        left: frame.querySelector<HTMLElement>(".summary")!,
        right: frame.querySelector<HTMLElement>(".story")!,
      }));
      const lids = shots.map(()=>({amount:0,closed:false}));
      function hingeAt(screen:HTMLElement,amount:number) {
        const elevation=24+amount*21;
        const angle=8+127*amount;
        const radians=angle*Math.PI/180;
        const hinge=(Math.max(0,Math.cos(radians))-Math.sin(elevation*Math.PI/180)-1)*50;
        screen.style.setProperty("--sleep",String(amount));
        screen.style.setProperty("--elevation",elevation+"deg");
        screen.style.setProperty("--lid",angle+"deg");
        screen.style.setProperty("--hinge",hinge+"%");
        screen.style.setProperty("--rim",String(1-smooth((Math.abs(angle-90)-2)/13)));
        screen.style.setProperty("--rim-y",(100+hinge-100*Math.cos(radians)/(1-.102*Math.sin(radians)))+"%");
      }
      let tracking = false;
      function leaveTracking() {
        if (!tracking) return;
        tracking = false;
        scene.classList.remove("tracking");
        lids.forEach(lid=>{gsap.killTweensOf(lid);lid.closed=false;lid.amount=0});
        shots.forEach(({ screen, title, left, right }) => {
          screen.style.transform = "";
          screen.style.opacity = "";
          for(const key of ["--sleep","--elevation","--lid","--hinge","--rim","--rim-y"]) screen.style.removeProperty(key);
          title.style.transform = "";
          title.style.opacity = "";
          left.style.transform = "";
          left.style.opacity = "";
          right.style.transform = "";
          right.style.opacity = "";
        });
      }
      function track(pos: number) {
        const trackingBefore=tracking;
        tracking = true;
        scene.classList.add("tracking");
        const segment = pos < 2 ? 0 : 1;
        const u = pos - 1 - segment;
        const side = segment === 0 ? 1 : -1;
        const distance = Math.min(u, 1 - u);
        const close = smooth((distance - 0.05) / 0.32);
        const portrait = vw <= vh;
        const travel = portrait
          ? smooth((u - 0.2) / 0.6)
          : smooth((u - 0.25) / 0.5);
        const copyExit = smooth((distance - 0.045) / 0.155);
        const titleExit = smooth((distance - .065) / .17);
        const storyExit = smooth((distance - .025) / .14);
        const narrow = portrait;
        const camera = segment + travel;
        const climb = segment === 1 ? Math.sin(travel * Math.PI) : 0;
        shots.forEach(({ frame, screen, title, left, right }, index) => {
          const delta = index - camera;
          const visible = Math.abs(delta) < 1;
          frame.style.visibility = visible ? "visible" : "hidden";
          const away = Math.abs(pos - (index + 1));
          if(index!==1) {
            const lid=lids[index];
            const closed=away>(lid.closed ? .14 : .19);
            if(!visible || !trackingBefore) {
              gsap.killTweensOf(lid);
              lid.amount=Number(closed);
              hingeAt(screen,lid.amount);
            } else if(closed!==lid.closed) {
              gsap.to(lid,{amount:Number(closed),duration:.44,ease:"power2.inOut",overwrite:true,
                onUpdate:()=>hingeAt(screen,lid.amount)});
            }
            lid.closed=closed;
          }
          if (!visible) return;
          frame.style.transform = "none";
          frame.style.opacity = "1";
          frame.style.clipPath = "none";
          if(index===1) screen.style.setProperty("--sleep",String(smooth((away-.15)/.16)));
          const offset = delta * side;
          const pitch = side * close * (4 + 4 * Math.cos(u * Math.PI));
          const yaw = close * (side * (1 - 2 * u) * 23 - offset * 19);
          const roll = side * close * (1 - 2 * u) * 5 + climb * delta * 17;
          const x = offset * (narrow ? 118 - climb * 61 : 80 - climb * 7) - (narrow ? 0 : 21 * close);
          const y = close * ((narrow ? 4 : -5) + side * delta * (12 + climb * (narrow ? 83 : 64)));
          const magnification =
            index === 1 ? (narrow ? 2.08 : 1.56) : narrow ? 1.52 : 1.68;
          const scale = 1 + (magnification - 1) * close;
          screen.style.transform = `translate3d(${x.toFixed(2)}vw,${y.toFixed(2)}svh,0) perspective(1400px) rotateY(${yaw.toFixed(2)}deg) rotateX(${pitch.toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          screen.style.opacity = String(
            1 - smooth((Math.abs(delta) - 0.61) / 0.36),
          );
          title.style.opacity = String(away >= .5 ? 0 : 1 - titleExit);
          left.style.opacity = String(1 - copyExit);
          right.style.opacity = String(1 - storyExit);
          title.style.transform = `translate3d(0,${(-24 * titleExit).toFixed(2)}%,0) scale(${(1 + titleExit * .12).toFixed(3)})`;
          left.style.transform = `translate3d(${(-6 * copyExit).toFixed(2)}vw,0,0)`;
          right.style.transform = `translate3d(${(6 * storyExit).toFixed(2)}vw,0,0)`;
        });
      }

      const point = scene.querySelector<HTMLElement>(".travelling-dot")!;
      const origin = frames[3].querySelector<HTMLElement>("h2 span")!;
      const destination = frames[4].querySelector<HTMLElement>(".period")!;
      function connectTitles(p:number) {
        const a=origin.getBoundingClientRect(), b=destination.getBoundingClientRect();
        const box=scene.getBoundingClientRect();
        const size=a.width+(b.width-a.width)*p;
        const arc=16*p*p*(1-p)*(1-p)*Math.min(vh*.08,vw*.09);
        const x=a.left+(b.left-a.left)*p-box.left;
        const y=a.top+(b.top-a.top)*p-box.top-arc;
        point.style.width=size+"px";
        point.style.transform=`translate3d(${x}px,${y}px,0)`;
      }

      // Start a short, self-finishing reveal on a service change. A stationary
      // scroll position must never leave two offers visible or a chart half drawn.
      const tabs = frames.map(frame=>frame.querySelectorAll<HTMLButtonElement>(".chooser button"));
      const exchange=serviceMotion(scene);
      let servicePage = -1;
      let reveals: Animation[] = [];
      function showService(index:number) {
        if (servicePage === index) return;
        const previous = servicePage;
        servicePage=index;
        for (const animation of reveals) animation.cancel();
        reveals=[];
        exchange.reset();
        if (index<0 || previous<0) return;
        exchange.start(previous,index);
        const page=frames[index];
        const play=(selector:string, keys:Keyframe[], duration:number, delay=0)=>{
          const element=page.querySelector(selector);
          if (element) reveals.push(element.animate(keys,{
            duration,delay,easing:"cubic-bezier(.2,.72,.24,1)",fill:"backwards",
          }));
        };
        play(".offer h2",[{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 -10% 0)"}],410);
        play(".offer p",[{opacity:.25},{opacity:1}],350,65);
        play(".actions",[{opacity:0},{opacity:1}],260,145);
        play(".preview-study",[{opacity:0},{opacity:1}],240,520);
      }
      const portrait = createPortraitTransition(scene);
      const sun = scene.querySelector<HTMLElement>(".sun")!;
      const envelope = scene.querySelector<HTMLElement>(".envelope")!;
      let studio = frames[5];
      const contact = frames[8];

      const mail = createMailTransition(scene, envelope);
      function openLetter(t: number) {
        const p = smooth((t - .17) / .62);
        const fold = smooth((t - .05) / .42);
        studio.style.setProperty("--fold", String(fold));
        contact.style.setProperty("--open", String(smooth((t - .5) / .43)));
        contact.style.setProperty("--read", String(smooth((t - .56) / .31)));
        envelope.style.transform = `translate(${(vw > vh ? -48 : 0) * (1-p)}vw, ${(vw > vh ? 0 : 14) * (1-p)}svh) rotate(${-22*(1-p)}deg) scale(${.23+.77*p})`;
      }
      function clearLetter() {
        if (!scene.classList.contains("mailing")) return;
        mail.reset();
        scene.classList.remove("mailing");
        envelope.style.transform = "";
      }

      // Sample the handwriting once, retaining pen lifts and every chart vertex.
      const signature=frames[4].querySelector<SVGSVGElement>(".ink-name")!;
      const curves=scene.querySelectorAll<SVGPathElement>(".signature-curve path");
      const plots=frames[5].querySelectorAll<SVGPolylineElement>(".wheat polyline");
      const strokes=Array.from(signature.querySelectorAll("path"),(path,k)=>{
        const plot=plots[k], length=path.getTotalLength();
        const steps=k ? 4 : 12;
        const count=(plot.points.numberOfItems-1)*steps;
        const samples=Array.from({length:count+1},(_,i)=>path.getPointAtLength(length*i/count));
        return samples.map((point,i)=>{
          const j=Math.min(Math.floor(i/steps),plot.points.numberOfItems-2);
          const a=plot.points[j], b=plot.points[j+1], f=i/steps-j;
          const lift=i>0 && Math.hypot(point.x-samples[i-1].x,point.y-samples[i-1].y)>length/count*2;
          return {point,lift,target:new DOMPoint(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f)};
        });
      });
      function unfoldSignature(t:number) {
        const start=signature.getScreenCTM(), end=plots[0].getScreenCTM();
        if (!start || !end) return;
        const origin=scene.getBoundingClientRect();
        const landed=smooth((t-.73)/.09);
        const lift=smooth((t-.06)/.06);
        scene.style.setProperty("--landed",String(landed));
        scene.style.setProperty("--lift",String(lift));
        scene.style.setProperty("--ink-color",smooth((t-.16)/.21)*100+"%");
        strokes.forEach((samples,k)=>{
          const ink=curves[k];
          const q=smooth((t-.15-k*.045)/.52);
          const d=samples.map(({point,target,lift},i)=>{
            const a=point.matrixTransform(start), b=target.matrixTransform(end);
            const x=a.x+(b.x-a.x)*q-origin.left;
            const y=a.y+(b.y-a.y)*q-origin.top;
            return (i===0 || (lift && q<.97) ? "M":"L")+x.toFixed(2)+" "+y.toFixed(2);
          });
          ink.setAttribute("d",d.join(""));
          ink.style.opacity=String(lift*(1-landed));
          ink.style.strokeWidth=String(3.1*Math.hypot(start.a,start.b)*(1-q)+3*end.a*q);
          if(k) ink.style.strokeDasharray=6*end.a+" "+4*end.a*smooth((t-.42)/.26);
        });
      }
      function passage(from: number, to: number, t: number) {
        const reading = from >= 5 && to <= 7;
        if (from >= 5 && from <= 7) studio = frames[from];
        const mailing = from >= 5 && to === 8 && t > 0 && t < 1;
        if (mailing) {
          scene.classList.add("mailing");
        } else clearLetter();
        if (from === 0) frames[0].style.removeProperty("--leave");
        const services = to >= 5 && to <= 7 && from === 4;
        const turning = from === 3 && to === 4;
        const signing = services && to===5;
        scene.classList.toggle("about-services", signing && t>0 && t<1);
        if(signing && t>0 && t<1){
          unfoldSignature(t);
          scene.style.setProperty("--portrait-out", String(smooth((t - .12) / .32)));
          scene.style.setProperty("--copy-out", String(smooth((t - .09) / .3)));
          scene.style.setProperty("--visual-in", String(smooth((t - .49) / .29)));
          scene.style.setProperty("--copy-in", String(smooth((t - .32) / .36)));
        }
        const source = turning || signing ? null : services ? frames[to].querySelector(".mark, .previewWindow, .wheat")
          : to === 4 && from > 0 ? frames[from].querySelector(".device img") : null;
        const shared = signing || !!source || mailing;
        const reveal = smooth((t - .12) / .76);
        showService(reading ? (t<.5 ? from : to) :
          from===7 && t===0 ? 7 : to===5 && t===1 ? 5 : -1);
        scene.classList.toggle("browsing",reading);
        scene.classList.toggle("linking",turning && reveal>0 && reveal<1);
        frames.forEach((el, i) => {
          const entering = i === to;
          const visible = reading ? i === servicePage :
            (i === from && t < 1) || (entering && t > 0);
          el.style.visibility = visible ? "visible" : "hidden";
          el.inert = !visible || (shared && entering !== (t >= .5));
          if (!visible) return;
          el.style.zIndex = entering ? "2" : "1";
          el.style.clipPath = "none";
          if (reading) {
            // Track the finger between pages, even before the next service opens.
            const a=tabs[i][from-5], b=tabs[i][to-5];
            const left=a.offsetLeft+(b.offsetLeft-a.offsetLeft)*t;
            const width=a.offsetWidth+(b.offsetWidth-a.offsetWidth)*t;
            el.style.setProperty("--tab-left",left+"px");
            el.style.setProperty("--tab-width",width+"px");
            el.inert = entering !== (t >= .5);
            el.style.opacity = "1";
            el.style.transform = "none";
            return;
          }
          if (turning) {
            el.inert = entering !== (t>=.5);
            el.style.transform = "none";
            el.style.opacity = String(entering ? smooth((reveal-.28)/.23) : 1-smooth((reveal-.11)/.26));
            el.style.setProperty("--notes-in", String(smooth((reveal-.5)/.34)));
            el.style.setProperty("--portrait-in", (1-smooth((reveal-.28)/.37))*100+"%");
            return;
          }
          const fade = mailing
            ? entering ? smooth((t - .2) / .24) : 1 - smooth((t - .12) / .28)
            : entering ? smooth((t - .48) / .36) : 1 - smooth((t - .16) / .32);
          const serviceFade = entering ? smooth((t - .31) / .33) : 1 - smooth((t - .09) / .24);
          const opacity =
            signing ? 1 : services && !source?.classList.contains("mark") ? serviceFade : shared ? fade : 1;
          const waveSource = !entering && services && source?.classList.contains("mark");
          if (waveSource) el.style.setProperty("--notes-fade", String(opacity));
          el.style.opacity = String(opacity);
          el.style.transform = shared ? "none" : `translate3d(0, ${100 * (entering ? 1-t : -t)}%, 0)`;
        });
        if (turning && reveal>0 && reveal<1) connectTitles(reveal);
        const effect = mailing && mail.draw(t, studio);
        if (mailing && !effect) openLetter(t);
        if (effect) {
          studio.style.setProperty("--fold", String(smooth((t - .03) / .2)));
          studio.style.opacity = String(1 - smooth((t - .065) / .19));
          contact.style.opacity = String(smooth((t - (effect === "paper" ? .565 : .535)) / .155));
          contact.style.setProperty("--open", String(smooth((t - .63) / .29)));
          contact.style.setProperty("--read", String(smooth((t - .55) / .29)));
        }
        portrait.render(source, t, services);
        if (scene.classList.contains("drawing-wave")) frames[4].style.opacity="1";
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
          // Leave room to read the first and last service on both approaches.
          const fraction = pos - start;
          const t = start === 4 ? clamp(fraction/.84) : start === 7 ? clamp((fraction-.16)/.84) : fraction;
          passage(start,start+1,t);
          prior=active;
          return;
        }
        scene.classList.remove("linking","browsing","about-services");
        showService(-1);
        clearLetter();
        portrait.reset();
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
        // The background disc becomes the O in WORK, then opens onto Agam.
        // Finish the handoff while both discs still share the same center.
        const handoff = smooth((pos - .09) / .075);
        sun.style.opacity = String(1 - handoff);
        const move = smooth((pos - .165) / .215);
        const dive = smooth((pos - .45) / .44);
        const grow = Math.pow(1 + Math.hypot(vw, vh) / (.09 * vw), dive);
        // Reveal the whole project only once the solid disc covers every corner.
        const coverage = .18 * vw * grow / Math.hypot(vw, vh);
        const reveal = smooth((coverage - 1) / .95);
        const zoom = .88 + .12 * reveal;
        const hero = frames[0];
        const work = frames[1];
        frames.forEach((el,i)=>{
          el.inert = i !== active;
          if (i > 1) el.style.visibility = "hidden";
        });
        hero.style.transform = "none";
        hero.style.clipPath = "none";
        hero.style.zIndex = "1";
        hero.style.visibility = pos < .39 ? "visible" : "hidden";
        hero.style.opacity = String(1 - smooth((pos - .085) / .18));
        hero.style.setProperty("--leave", String(smooth((pos - .025) / .14)));
        work.style.zIndex = "2";
        work.style.visibility = reveal > 0 ? "visible" : "hidden";
        work.style.transform = `scale(${zoom})`;
        work.style.opacity = "1";
        work.style.clipPath = "none";
        const transit = pos > .09 && pos < .9;
        gate.style.visibility = transit ? "visible" : "hidden";
        if (transit) {
          const disc = sun.getBoundingClientRect();
          const base = scene.getBoundingClientRect();
          const dx = disc.left + disc.width / 2 - base.left - base.width / 2;
          const dy = disc.top + disc.height / 2 - base.top - base.height / 2;
          const scale = (1 + (disc.width / (.18 * vw) - 1) * (1 - move)) * grow;
          gate.style.transform = `translate(${dx * (1-move)}px, ${dy * (1-move)}px) scale(${scale})`;
          gate.style.opacity = String(handoff * (1 - reveal));
          gate.style.setProperty("--letters", String(smooth((pos-.24)/.14)));
        }
        prior = active;
      }
      // Keep free scrolling and map every section anchor to a resting view.
      let positions: number[] = [];
      let flight: gsap.core.Tween | undefined;
      function update(progress: number) {
        if (flight) return;
        if (!positions.length) return;
        if (resizeProgress !== undefined) return;
        if (innerWidth === vw && innerHeight === vh) stableProgress = progress;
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
      const scroll = ScrollTrigger.create({
        trigger: ".runway",
        start: "top top",
        end: () => "+=" + anchors[anchors.length - 1].offsetTop,
        onRefresh: (self) => {
          preserveView();
          positions = [0, ...anchors.map((el) => el.offsetTop)];
          if (resizeProgress !== undefined) {
            const progress = resizeProgress;
            resizeProgress = undefined;
            window.scrollTo(0, progress * positions[positions.length - 1]);
            update(progress);
          } else update(self.progress);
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
        if (from < 0 || from === to || Math.max(from, to) < 4) return false;
        // Adjacent links can use the current native scroll offset, even mid-page.
        const mailLink = Math.min(from,to) >= 5 && Math.max(from,to) === 8 &&
          Math.abs(window.scrollY - positions[from]) < 3;
        const portraitLink = (from === 4 || to === 4) && Math.min(from,to) >= 1 && Math.max(from,to) <= 7
          && Math.abs(window.scrollY - positions[from]) < 3;
        const serviceLink = Math.min(from,to)>=5 && Math.max(from,to)<=7;
        if (serviceLink) {
          showService(from);
          window.scrollTo(0,positions[to]);
          draw(to);
          return true;
        }
        if (!portraitLink && !mailLink && Math.min(from, to) >= 3 && Math.abs(from - to) === 1) return false;
        leaveTracking();
        gate.style.visibility="hidden";

        const state={t:0};
        flight=gsap.to(state,{t:1,duration:mailLink || portraitLink ? 1.1 : .78,ease:mailLink || portraitLink ? "none" : "power2.inOut",onUpdate:()=>{
          const t=state.t;

          const active=t<.5?from:to;
          if(prior!==active)setActiveStop(active);
          prior=active;
          passage(Math.min(from,to),Math.max(from,to),from<to?t:1-t);
        },onComplete:()=>{window.scrollTo(0,positions[to]);flight=undefined;draw(to)}});
        return true;
      };
      window.addEventListener("resize",exchange.reset);
      window.addEventListener("wheel",cancelFlight,{passive:true});
      window.addEventListener("touchstart",cancelFlight,{passive:true});
      return () => {
        cancelAnimationFrame(resizeFrame);
        scene.classList.remove("linking","browsing","about-services");
        showService(-1);
        clearLetter();
        portrait.reset();
        sun.style.removeProperty("opacity");
        flight?.kill();
        fly.current=null;
        window.removeEventListener("resize",exchange.reset);
        window.removeEventListener("wheel",cancelFlight);
        window.removeEventListener("touchstart",cancelFlight);
        window.removeEventListener("resize", preserveView);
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
      onDragStart={(event) => event.preventDefault()}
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
      <Details active={activeStop}/>
      <header>
        <a className="logo" aria-label="Anirudh Janjirala, home" href="#top">
          <img src="./aj.svg" width="55" height="40" alt="AJ" />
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
            className={activeStop >= 5 && activeStop <= 7 ? "is-active" : undefined}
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
          <span className="travelling-dot" aria-hidden="true" />
          <svg className="signature-curve" aria-hidden="true"><path /><path /></svg>
          <canvas className="service-motion" hidden aria-hidden="true" />
          <canvas className="mail-transition" hidden aria-hidden="true" />
          <div className="portrait-transition" hidden aria-hidden="true">
            <canvas hidden />
            <img className="photo-face" src="./anirudh-portrait.jpg" alt="" />
          </div>
          <section className="frame hero">
            <div className="intro">
              <small className="status">Available for freelance</small>
              <h1>Anirudh <em className="autograph">Janjirala</em></h1>
              <p>AI & full-stack engineer building voice agents, web apps and forecasting tools.</p>
              <div className="hero-actions">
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
            </div>
            <div className="cover">
              <div className="sun" />
              <img className="portrait"
              alt="Anirudh Janjirala"
              src="./anirudh-human.webp"
              fetchPriority="high" />
              <small>Hyderabad, India</small>
            </div>
          </section>
          <div className="gate" aria-hidden="true">
            <b>W</b><b>RK</b>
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
              <Signature/>
              <figcaption>Hyderabad, India</figcaption>
            </figure>
            <div className="notes">
              <small>About me</small>
              <h2>
                Behind the <em>work<span className="period">.</span></em>
              </h2>
              <p>
                I’m Anirudh, an independent engineer in Hyderabad. I design interfaces and build the systems behind them, from multilingual phone bookings to trading simulators.
              </p>
              <div className="proof">
                <small>Open source · 4 merged contributions</small>
                <a
                  href="https://github.com/openvinotoolkit/openvino.genai/pull/5081"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="proof-title">
                    OpenVINO GenAI
                  </span>
                  <span>1 PR ↗</span>
                </a>
                <a
                  href="https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="proof-title">
                    Red Hat AAP demo
                  </span>
                  <span>3 PRs ↗</span>
                </a>
              </div>
            </div>
          </section>
          {services.map(([name], service) => (
          <section key={name} className="frame studio" aria-label={name}>
            <div className="chooser">
              <small>Services &nbsp; / &nbsp; 0{service + 1} of 03</small>
              <div>
                {services.map(([name], i) => (
                  <button
                    key={name}
                    aria-pressed={service === i}
                    onClick={() => goService(i)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="service-page">
            <div className="offer" key={service} aria-live="polite">
              {service === 0 ? (
                <div className="showcase"><ServiceVisual index={service} /></div>
              ) : (
                <div className="showcase">
                  <ServiceVisual index={service} />
                  <button className="preview-study" onClick={()=>setOpenStudy(service)}>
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
            </div>
            <div className="switcher">
              <button
                aria-label="Previous service"
                onClick={() => goService((service + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Next service"
                onClick={() => goService((service + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </div>
          </section>
          ))}
          <footer className="frame contact">
            <a className="envelope" aria-label="Email Anirudh" href={"mailto:"+email}>
              <svg viewBox="0 0 360 292" aria-hidden="true">
                <path fill="#b53316" d="M20 114 180 6l160 108v168H20Z"/>
                <g className="letter">
                  <rect x="55" y="52" width="250" height="166" fill="#fffdf8" stroke="#d3cbb9"/>
                  <path d="M72 71h67m-67 9h42" stroke="#28251d" strokeWidth="2"/>
                  <text x="180" y="152" textAnchor="middle" fontSize="36" fontFamily="Instrument Serif" fontStyle="italic">Hi Anirudh!</text>
                  <circle cx="276" cy="82" r="15" fill="none" stroke="currentColor" strokeDasharray="2 2"/>
                  <path d="m269 89 14-14m-12 0h12v12" stroke="currentColor" strokeWidth="2" fill="none"/>
                </g>
                <path d="M20 114 183 208 340 114V282H20Z" fill="currentColor"/>
                <path d="M20 282 165 183Q180 173 195 183L340 282" fill="#ff6943" stroke="#d24323"/>
              </svg>
            </a>
            <div className="title">
              <small className="status">Available for freelance</small>
              <h2>Let’s <em>talk.</em></h2>
            </div>
            <div className="connect">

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
      <small className="folio" aria-hidden="true">
        0{activeStop+1} <b/> {["Intro","Agam","Sravani","SETU","About","Forecasting","Voice agents","Web apps","Contact"][activeStop]}
      </small>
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
