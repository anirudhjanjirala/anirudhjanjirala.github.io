import { useLayoutEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Plus,
  Minus,
  Copy,
  Check,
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
const services = [
  [
    "AI voice agents",
    "Multilingual appointment booking and handoffs to your team.",
  ],
  [
    "Full-stack development",
    "Web apps, dashboards, access controls and API integrations.",
  ],
  ["Data & forecasting", "Automated data pipelines and forecasting reports."],
];
function jump(dir: number) {
  const ids = [
    "top",
    "work",
    "sravani",
    "setu",
    "about",
    "services",
    "contact",
  ];
  const step = document.getElementById("work")!.offsetTop;
  const index = Math.round(scrollY / step);
  document
    .getElementById(ids[(index + dir + 7) % 7])
    ?.scrollIntoView({ behavior: "smooth" });
}
export default function App() {
  const [open, set] = useState(-1),
    [copied, copy] = useState(false);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      const markers = Array.from(
        document.querySelectorAll<HTMLElement>(".marker"),
      );
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(".frame"),
      );
      markers.forEach((el, i) => {
        sections[i].id = el.id;
        el.removeAttribute("id");
      });
      return () =>
        markers.forEach((el, i) => {
          el.id = sections[i].id;
          sections[i].removeAttribute("id");
        });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h1", { clipPath: "inset(0 0 100% 0)", duration: 0.78 });
      gsap.from(".autograph", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.8,
        delay: 0.45,
      });
      const frames = gsap.utils.toArray<HTMLElement>(".frame");
      const gate = document.querySelector(".gate")!;
      // Camera yaw, pitch and roll for each gap between scenes.
      const angles = [
        [0, -9, 0],
        [23, 5, -4],
        [-22, -7, 4],
        [0, 17, -3],
        [17, -8, 3],
        [-14, 10, 0],
      ];
      let prior = -1;
      function draw(pos: number) {
        const active = Math.round(pos);
        frames.forEach((el, i) => {
          const d = i - pos,
            t = Math.min(1, Math.max(0, (Math.abs(d) - 0.17) / 0.65));
          const a = 1 - gsap.utils.clamp(0, 1, (t - 0.27) / 0.42);
          if (prior !== active) el.inert = i !== active;
          if (!a) {
            el.style.visibility = "hidden";
            return;
          }
          el.style.visibility = "visible";
          const z = d > 0 ? -5400 * t * t : 1180 * t;
          const [yaw, pitch, roll] = angles[d > 0 ? i - 1 : i] ?? [0, 0, 0];
          const bend =
            Math.sin(t * Math.PI * 0.78) *
            Math.sign(d) *
            Math.min(1, innerWidth / 900 + 0.35);

          gsap.set(el, {
            z,
            rotationY: yaw * bend,
            rotationX: pitch * bend,
            rotation: roll * bend,
            xPercent: yaw * bend * 0.32,
            yPercent: -pitch * bend * 0.22,
            opacity: a,
            transformOrigin: "50% 50%",
          });
        });
        const k = gsap.utils.clamp(0, 1, (pos - 0.18) / 0.63);
        gsap.set(gate, {
          scale: Math.pow(48, k) * 0.26,
          opacity: Math.min(1, k * 4, (1 - k) * 5),
          visibility: k > 0 && k < 1 ? "visible" : "hidden",
        });
        prior = active;
      }
      const trigger = ScrollTrigger.create({
        trigger: ".runway",
        start: "top top",
        end: () => "+=" + document.getElementById("contact")!.offsetTop,
        onUpdate: (self) => draw(self.progress * 6),
        onRefresh: (self) => draw(self.progress * 6),
        snap: {
          // Treat fractional mobile pixel offsets as a settled frame.
          snapTo: (progress: number, self?: ScrollTrigger) => {
            const page = progress * 6;
            const nearest = Math.round(page);
              if (Math.abs(page - nearest) < 0.003) return progress;
            if (!self || Math.abs(page - nearest) < 0.055) return nearest / 6;
            return (
              (self.direction > 0 ? Math.ceil(page) : Math.floor(page)) / 6
            );
          },
          duration: { min: 0.24, max: 0.72 },
          delay: 0.16,
          inertia: false,
          directional: false,
        },
      });
      draw(trigger.progress * 6);
      return () => {
        frames.forEach((el) => {
          el.inert = false;
          el.removeAttribute("style");
        });
      };
    });
    return () => mm.revert();
  }, []);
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
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        e.preventDefault();
        document
          .querySelector(target.hash)
          ?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <div className="runway">
        <div className="scene">
          <header>
            <a className="logo" href="#top">
              AJ<span>.</span>
            </a>
            <nav>
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
            </nav>
            <a className="cta" href="#contact">
              Get in touch <ArrowUpRight size={18} />
            </a>
          </header>
          <section className="frame hero">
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
              <a className="explore" href="#work">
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
            />
          </section>
          <div className="gate" aria-hidden="true">
            W<span>O</span>RK
          </div>

          {projects.map(([name, type, desc, stack, repo], i) => (
            <section className={"frame project item" + i} key={name}>
              <div className="title">
                <h2>{name.toUpperCase()}</h2>
                <em>{["Trading", "Voice AI", "CRM"][i]}</em>
              </div>
              <div className={"device " + (i === 1 ? "mobile" : "laptop")}>
                <img
                  src={["./agam.png", "./voice.png", "./setu.png"][i]}
                  alt={
                    name +
                    (i === 2 ? " dashboard with sample data" : " interface")
                  }
                />
              </div>
              <div className="summary">
                <small>Selected work &nbsp; 0{i + 1} / 03</small>
                <h3>
                  {type}
                  <span>.</span>
                </h3>
                <a href={git + "/" + repo}>
                  View code <ArrowUpRight size={18} />
                </a>
              </div>
              <div className="story">
                <p>{desc}</p>
                <small>{stack}</small>
              </div>
            </section>
          ))}
          <section className="frame profile">
            <div className="title">
              <h2>ABOUT</h2>
              <em>me</em>
            </div>
            <img
              className="portrait"
              src="./anirudh-human.webp"
              alt="Anirudh"
            />
            <div className="summary">
              <small>Hyderabad, India</small>
              <h3>
                Anirudh <br />
                Janjirala<span>.</span>
              </h3>
              <a href={git}>GitHub ↗</a>
            </div>
            <div className="story">
              <p>
                I build voice agents and full-stack products. My four merged
                open-source fixes span{" "}
                <a href="https://github.com/openvinotoolkit/openvino.genai/pull/5081">
                  OpenVINO GenAI
                </a>{" "}
                and{" "}
                <a href="https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged">
                  Red Hat’s AAP demo
                </a>
                .
              </p>
            </div>
          </section>
          <section className="frame services">
            <div className="title">
              <h2>SERVICES</h2>
              <em>for hire</em>
            </div>
            <div className="offers">
              {services.map(([label, desc], i) => (
                <div key={label}>
                  <button
                    aria-expanded={open === i}
                    onClick={() => set(open === i ? -1 : i)}
                  >
                    {label}
                    {open === i ? <Minus /> : <Plus />}
                  </button>
                  {open === i && (
                    <p>
                      {desc}{" "}
                      <a
                        href={
                          "mailto:" +
                          email +
                          "?subject=" +
                          encodeURIComponent(label)
                        }
                      >
                        Enquire ↗
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
          <footer className="frame contact">
            <div className="title">
              <h2>LET’S TALK</h2>
              <em>Get in touch</em>
            </div>
            <div className="connect">
              <small>Available for freelance projects</small>
              <div>
                <a href={"mailto:" + email}>{email}</a>
                <button
                  aria-label="Copy email"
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
                </button>
              </div>
              <nav>
                <a href={git}>GitHub ↗</a>
                <a href="https://www.linkedin.com/in/janjirala-anirudh/">
                  LinkedIn ↗
                </a>
                <a href="#top">
                  Top <ArrowUp size={16} />
                </a>
              </nav>
            </div>
          </footer>
          <div className="jump">
            <a
              aria-label="Previous section"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                jump(-1);
              }}
            >
              <ArrowUp size={17} />
            </a>
            <a
              aria-label="Next section"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                jump(1);
              }}
            >
              <ArrowDown size={17} />
            </a>
          </div>
        </div>
        {[
          "topStart",
          "work",
          "sravani",
          "setu",
          "about",
          "services",
          "contact",
        ].map((id, i) => (
          <div
            className="marker"
            key={id}
            id={id}
            style={{ top: i * 135 + "svh" }}
          />
        ))}
      </div>
    </main>
  );
}
