import { useLayoutEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Pause,
  Play,
  Copy,
  Check,
  Asterisk,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Sculpture from "./Sculpture";
gsap.registerPlugin(ScrollTrigger);
const github = "https://github.com/anirudhjanjirala",
  email = "anirudhjanjirala@gmail.com";
const projects = [
  [
    "SETU",
    "Voice AI / SaaS",
    "A shared workspace for customer records, voice calls and billing. PostgreSQL policies keep each business’s data separate. External providers run in simulation until configured.",
    "FastAPI · Gemini Live · PostgreSQL",
    "SETU",
    "#ff692f",
  ],
  [
    "Sravani",
    "Multilingual AI",
    "An independent hospital booking demo. Callers can switch between Telugu, Hindi, Tamil and English with consent, then confirm an appointment by voice.",
    "Gemini Live · WebSockets · AudioWorklet",
    "sravani-voice-agent",
    "#c4afff",
  ],
  [
    "Agam",
    "Fintech / Web app",
    "A paper trading terminal for testing strategies across stocks, crypto and forex. Explore charts, simulate orders and inspect how fees change returns.",
    "Next.js · FastAPI · Polars",
    "Agam-Paper-Trading",
    "#e1f37b",
  ],
  [
    "Forecasts",
    "Machine learning",
    "How well can models predict grain prices one and four weeks ahead? I compared seven model families against simple baselines on a 26-week holdout.",
    "Python · Scikit-learn · Statsmodels",
    "food-commodity-price-forecasting",
    "#ffc065",
  ],
  [
    "Markets",
    "Data engineering",
    "A pipeline that converts commodity prices into consistent units and separates currency effects from price movements in an Excel dashboard.",
    "Python · SQLite · Excel",
    "food-commodity-market-analysis",
    "#ffa6b0",
  ],
];
function Artwork({ i }: { i: number }) {
  return (
    <svg viewBox="-150 -150 300 300" aria-hidden="true">
      {Array.from({ length: 34 }, (_, j) => (
        <rect
          key={j}
          x={-94 + j * 1.7}
          y={-94 + j * 1.7}
          width={188 - j * 3.4}
          height={188 - j * 3.4}
          rx={[26, 85, 4, 38, 12][i]}
          transform={`rotate(${j * (i + 2)}) translate(${Math.sin(j * 0.16) * i * 9} 0)`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
function Binder() {
  const [index, set] = useState(0),
    p = projects[index];
  const turn = (n: number) => set((n + projects.length) % projects.length);
  return (
    <section id="work">
      <small>01 / Portfolio binder</small>
      <h2>Selected work</h2>
      <div className="tabs">
        {projects.map(([name], i) => (
          <button key={name} aria-pressed={index === i} onClick={() => turn(i)}>
            {name}
          </button>
        ))}
      </div>
      <div
        className="book"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(index + 1);
          if (e.key === "ArrowLeft") turn(index - 1);
        }}
      >
        <button
          key={index}
          className="cover"
          aria-label="Flip to next project"
          onClick={() => turn(index + 1)}
          style={{ background: p[5] }}
        >
          <Artwork i={index} />
          <small>Fig. 0{index + 1} / Click to flip ↗</small>
        </button>
        <article aria-live="polite">
          <small>{p[1]}</small>
          <h3>{p[0]}</h3>
          <p>{p[2]}</p>
          <small>{p[3]}</small>
          <a href={github + "/" + p[4]}>
            View on GitHub <ArrowUpRight />
          </a>
        </article>
      </div>
      <div className="controls">
        <button aria-label="Previous project" onClick={() => turn(index - 1)}>
          <ArrowLeft />
        </button>
        0{index + 1} / 05
        <button aria-label="Next project" onClick={() => turn(index + 1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
export default function App() {
  const [paused, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [copied, copy] = useState(false);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (paused) return;
      gsap
        .timeline()
        .to(".loader", {
          yPercent: -101,
          duration: 0.55,
          delay: 0.28,
          ease: "power3.inOut",
        })
        .from(
          "h1 span",
          { yPercent: 110, stagger: 0.09, ease: "power4.out", duration: 0.86 },
          "-=0.22",
        )
        .from(
          ".object",
          {
            scale: 0.52,
            rotate: -45,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
          },
          "<",
        );
      const scroll = (trigger: string | HTMLElement) => ({
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      });
      gsap.to(".object", {
        scale: 2.35,
        yPercent: 48,
        rotation: 85,
        xPercent: -18,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".intro", {
        yPercent: -22,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".ribbon div", {
        xPercent: -38,
        scrollTrigger: scroll(".ribbon"),
      });
      gsap.utils
        .toArray<HTMLElement>("h2")
        .forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 100% 0 0)",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 62%",
              scrub: true,
            },
          }),
        );
      gsap.utils
        .toArray<HTMLElement>(".card")
        .forEach((el, i) =>
          gsap.fromTo(
            el,
            { y: 80 + i * 32, rotate: -8 + i * 9, rotateX: 36 },
            {
              y: -35,
              rotate: i * 3 - 3,
              rotateX: 0,
              scrollTrigger: scroll(el),
            },
          ),
        );
      gsap.from(".stroke", {
        strokeDashoffset: 1,
        scrollTrigger: {
          trigger: "footer",
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        },
      });
    });
    const move = (e: PointerEvent) => {
      if (!paused && e.pointerType === "mouse")
        gsap.to(".cursor", {
          x: e.clientX,
          y: e.clientY,
          opacity: 1,
          duration: 0.24,
          overwrite: true,
        });
    };
    window.addEventListener("pointermove", move);
    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", move);
    };
  }, [paused]);
  return (
    <main className={paused ? "paused" : ""}>
      {!paused && (
        <>
          <div className="loader" aria-hidden="true">
            AJ✳
          </div>
          <div className="cursor" />
        </>
      )}
      <header id="top">
        <a className="brand" href="#top">
          <Asterisk size={40} strokeWidth={3} /> Anirudh Janjirala
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <a className="pill" href="#contact">
          Let’s talk <ArrowUpRight size={19} />
        </a>
      </header>
      <div className="hero">
        <div className="intro">
          <small>
            <i /> Available for freelance work
          </small>
          <h1>
            <b>
              <span>Anirudh</span>
            </b>{" "}
            <b>
              <span>Janjirala</span>
            </b>
          </h1>
          <p>
            AI & full-stack engineer based in Hyderabad.
            <br />I build voice agents, web apps and data tools.
          </p>
          <a className="pill orange" href="#work">
            Explore work <ArrowDown size={20} />
          </a>
        </div>
        <div className="object">
          <Sculpture paused={paused} />
          <Artwork i={0} />
        </div>
        <div className="caption">
          <small>Fig. 01 &nbsp; / &nbsp; Drag to rotate</small>
          <button
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
      <div className="ribbon">
        <div>
          {"Voice AI ✳ Full-stack development ✳ Data engineering ✳ ".repeat(4)}
        </div>
      </div>
      <Binder />
      <section id="services">
        <small>02 / Services</small>
        <h2>What I build</h2>
        <div className="gallery">
          {[
            [
              "Voice agents",
              "Give customers a way to book appointments, switch languages and confirm details in a call.",
            ],
            [
              "Web apps",
              "Turn a workflow into a web product with dashboards, user permissions and API integrations.",
            ],
            [
              "Data tools",
              "Bring scattered data into one pipeline with quality checks, forecasts and reports your team can use.",
            ],
          ].map(([name, desc], i) => (
            <div className="card" key={name}>
              <a
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent(name + " project")
                }
              >
                <ArrowUpRight />
                <Artwork i={i + 1} />
                <h3>{name}</h3>
                <p>{desc}</p>
              </a>
            </div>
          ))}
        </div>
      </section>
      <section id="about">
        <img
          loading="lazy"
          src="./anirudh-portrait.jpg"
          alt="Anirudh Janjirala"
        />
        <div>
          <small>03 / About me</small>
          <h2>Hi, I’m Anirudh.</h2>
          <p>
            I’m an independent AI and full-stack engineer in Hyderabad, India. I
            graduated in computer science from Vaagdevi College of Engineering
            in 2025.
          </p>
          <p>
            I also contribute to open source. My merged fixes cover single-token
            prompts in{" "}
            <a href="https://github.com/openvinotoolkit/openvino.genai/pull/5081">
              OpenVINO GenAI
            </a>{" "}
            and configuration and diagnostics in{" "}
            <a href="https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged">
              Red Hat’s AAP demo
            </a>
            .
          </p>
        </div>
      </section>
      <footer id="contact">
        <small>04 / Start a project</small>
        <h2>
          <a href={"mailto:" + email}>Let’s talk ↗</a>
        </h2>
        <svg viewBox="0 0 800 50">
          <path
            className="stroke"
            d="M4 44 Q300 -15 790 24 Q500 9 160 44"
            stroke="currentColor"
            fill="none"
            strokeWidth="6"
            pathLength="1"
            strokeDasharray="1"
          />
        </svg>
        <p>Tell me what you’re building, your timeline and your budget.</p>
        <div className="mail">
          <a href={"mailto:" + email}>{email}</a>
          <button
            aria-label={copied ? "Copied" : "Copy email"}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
                copy(true);
                setTimeout(() => copy(false), 2000);
              } catch {
                location.href = "mailto:" + email;
              }
            }}
          >
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="links">
          <a href={github}>GitHub ↗</a>
          <a href="https://www.linkedin.com/in/janjirala-anirudh/">
            LinkedIn ↗
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
