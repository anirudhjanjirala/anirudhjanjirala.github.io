import { useEffect, useRef } from "react";

// Draw a twisted ribbon as individual strands. Only the visible scene runs.
export function Silk({ night = false }: { night?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const frame = canvas.closest<HTMLElement>(".frame")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, visible = false, target = 0, offset = 0;
    let w = 0, h = 0;
    function draw(time: number) {
      const c = ctx!;
      const t = reduced.matches ? 0 : time * .00048;
      offset += ((reduced.matches ? 0 : target) - offset) * .085;
      c.clearRect(0, 0, w, h);
      const mobile = w < h;
      const count = mobile ? 62 : 98;
      c.globalCompositeOperation = night ? "lighter" : "source-over";
      c.lineWidth = mobile ? .76 : .98;
      for (let i = 0; i < count; i++) {
        const u = i / count;
        const phase = t + u * 3.5;
        const a = Math.sin(phase);
        const b = Math.cos(phase * .83);
        c.strokeStyle = night
          ? `hsla(${213 + 38*u},100%,65%,${.28 + .42*u})`
          : `hsla(${226 + 11*u},100%,55%,${.14 + .42*u})`;
        c.beginPath();
        c.moveTo(-.06*w, h*(.42 + .36*u + .09*a));
        c.bezierCurveTo(w*.20, h*(.22 + .15*b + offset),
          w*(.23 + .12*u), h*(1.04 + .23*a), w*.51, h*(.49 + .07*b));
        c.bezierCurveTo(w*(.72 - .12*u), h*(-.17 + .24*a - offset),
          w*.80, h*(1.22 - .36*u), w*1.06, h*(.32 + .23*b + .16*u));
        c.stroke();
      }
    }
    function tick(time: number) {
      if (time-last >= 32) { draw(time); last = time; }
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden || getComputedStyle(frame).visibility === "hidden") return;
      draw(performance.now());
      if (!reduced.matches) raf = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(() => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.6);
      canvas.width = w*ratio;
      canvas.height = h*ratio;
      ctx.setTransform(ratio,0,0,ratio,0,0);
      sync();
    });
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    let previous = frame.style.visibility;
    const changes = new MutationObserver(() => {
      if (previous === frame.style.visibility) return;
      previous = frame.style.visibility;
      sync();
    });
    changes.observe(frame, { attributes:true, attributeFilter:["style"] });
    resize.observe(canvas);
    view.observe(canvas);
    const move = (e: PointerEvent) => { target = (e.clientY/innerHeight-.5)*.6; };
    window.addEventListener("pointermove",move);
    reduced.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return () => {
      resize.disconnect(); view.disconnect(); changes.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove",move);
      reduced.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
    };
  }, [night]);
  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
