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
function Project({ i }: { i: number }) {
  const [name, type, desc, stack, repo] = projects[i];
  return (
    <section
      className={(i ? "frame chapter" : "frame") + " project item" + i}
      id={["work", "sravani", "setu"][i]}
    >
      <div className="title">
        <h2>{name.toUpperCase()}</h2>
        <em>{["Trading", "Voice AI", "CRM"][i]}</em>
      </div>
      <div className={"device " + (i === 1 ? "mobile" : "laptop")}>
        <img
          src={["./agam.png", "./voice.png", "./setu.png"][i]}
          alt={name + (i === 2 ? " dashboard with sample data" : " interface")}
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
  );
}
function jump(dir: number) {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#top,#entry,#sravani,#setu,#about,#services,#contact",
    ),
  );
  const ordered = dir > 0 ? nodes : [...nodes].reverse();
  const dest =
    ordered.find((el) => dir * el.getBoundingClientRect().top > 12) ??
    ordered[0];
  dest.scrollIntoView({ behavior: "smooth" });
}
export default function App() {
  const [open, set] = useState(-1),
    [copied, copy] = useState(false);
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
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h1", { clipPath: "inset(0 0 100% 0)", duration: 0.78 });
      gsap.from(".autograph", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.8,
        delay: 0.45,
      });
      const frames = gsap.utils.toArray<HTMLElement>(".scene .frame");
      const gate = document.querySelector(".gate")!;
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
          gsap.set(el, {
            z,
            opacity: a,
            rotationX: -9 * Math.sin(t * Math.PI * 0.78) * Math.sign(d),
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
      // Only the opening zoom is pinned. The remaining sections scroll natively.
      const trigger = ScrollTrigger.create({
        trigger: ".runway",
        start: "top top",
        end: () => "+=" + document.getElementById("entry")!.offsetTop,
        onUpdate: (self) => draw(self.progress),
        onRefresh: (self) => draw(self.progress),
      });
      draw(trigger.progress);
      gsap.utils.toArray<HTMLElement>(".chapter").forEach((section, index) => {
        const subject = section.querySelector(
          ".device, .portrait, .offers, .connect",
        );
        if (!subject) return;
        const side = index % 2 === 0 ? 1 : -1;
        const angle = index < 2 ? 14 : 6;
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.18,
          },
        });
        // Keep the device's CSS centering and base rotation separate from the camera.
        const camera = { yaw: angle * side, pitch: 7, scale: 0.82, lift: 7 };
        function updateCamera() {
          (subject as HTMLElement).style.transform =
            `perspective(1200px) translateY(${camera.lift}%) rotateY(${camera.yaw}deg) rotateX(${camera.pitch}deg) scale(${camera.scale})`;
        }
        updateCamera();
        timeline
          .to(
            camera,
            {
              yaw: 0,
              pitch: 0,
              scale: 1,
              lift: 0,
              duration: 0.4,
              onUpdate: updateCamera,
            },
            0,
          )
          .to(
            camera,
            {
              yaw: -angle * 0.65 * side,
              pitch: -4,
              scale: 1.05,
              lift: -4,
              duration: 0.35,
              onUpdate: updateCamera,
            },
            0.65,
          )
          .fromTo(
            section.querySelector(".title"),
            { scale: 0.88, yPercent: 10 },
            { scale: 1, yPercent: 0, duration: 0.35 },
            0,
          );
      });
      return () => {
        document
          .querySelectorAll<HTMLElement>(
            ".chapter .device,.chapter .portrait,.chapter .offers,.chapter .connect",
          )
          .forEach((el) => el.style.removeProperty("transform"));
        frames.forEach((el) => {
          el.inert = false;
          el.removeAttribute("style");
        });
      };
    });
    return () => {
      mm.revert();
      viewport?.removeEventListener("resize", scheduleHeight);
      window.removeEventListener("resize", scheduleHeight);
      cancelAnimationFrame(pending);
      root.style.removeProperty("--screen-height");
    };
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
      <header>
        <a className="logo" href="#top">
          AJ<span>.</span>
        </a>
        <nav>
          <a href="#entry">Work</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
        </nav>
        <a className="cta" href="#contact">
          Get in touch <ArrowUpRight size={18} />
        </a>
      </header>
      <div className="runway">
        <div id="entry" />
        <div className="scene">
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
              <a className="explore" href="#entry">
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

          <Project i={0} />
        </div>
      </div>
      <Project i={1} />
      <Project i={2} />
      <section id="about" className="frame chapter profile">
        <div className="title">
          <h2>ABOUT</h2>
          <em>me</em>
        </div>
        <img className="portrait" src="./anirudh-human.webp" alt="Anirudh" />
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
      <section id="services" className="frame chapter services">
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
      <footer id="contact" className="frame chapter contact">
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
          href="#entry"
          onClick={(e) => {
            e.preventDefault();
            jump(1);
          }}
        >
          <ArrowDown size={17} />
        </a>
      </div>
    </main>
  );
}
