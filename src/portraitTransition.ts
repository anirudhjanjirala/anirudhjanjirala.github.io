export function waveHeight(i: number) {
  const u=(i-19)/19;
  return 8 + 126*Math.exp(-3.6*u*u)*(.65 + .35*Math.cos(15*u));
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function phase(t: number, start: number, end: number) {
  const x = Math.max(0, Math.min(1, (t-start)/(end-start)));
  return x*x*(3-2*x);
}

export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const figure = photo.closest("figure")!;
  const layer = scene.querySelector<HTMLElement>(".portrait-transition")!;
  const face = layer.querySelector<HTMLImageElement>(".photo-face")!;

  const canvas = layer.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  function hideWave() {
    if (canvas.hidden) return;
    figure.style.removeProperty("clip-path");
    figure.style.removeProperty("--caption-ink");
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
    face.hidden = false;
    scene.classList.remove("drawing-wave");
  }

  function drawWave(ctx: CanvasRenderingContext2D, bounds: DOMRect, portrait: DOMRect, wave: DOMRect, t: number) {
    const target = {x:portrait.left-bounds.left, y:portrait.top-bounds.top, w:portrait.width, h:portrait.height};
    const other = {x:wave.left-bounds.left, y:wave.top-bounds.top, w:wave.width, h:wave.height};
    const ratio = Math.min(devicePixelRatio,2);
    const width = Math.round(bounds.width * ratio);
    const height = Math.round(bounds.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (canvas.hidden) {
      for (const path of figure.querySelectorAll(".ink-name path")) {
        for (const animation of path.getAnimations()) animation.finish();
      }
    }
    canvas.hidden = false;
    face.hidden = true;
    layer.style.cssText = "";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, bounds.width, bounds.height);
    ctx.save();
    // The last bar arrives at .771. Hand off once, with no blended duplicate.
    scene.classList.toggle("drawing-wave", t < .78);
    if (t >= .78) {
      ctx.restore();
      return;
    }
    // Clip the original figure so the signature and caption keep their exact
    // type, placement and handwriting while the portrait turns into bars.
    const ink = phase(t, .19, .54);
    const strips:string[]=[];
    const extra = Math.max(0,figure.getBoundingClientRect().height-target.h);
    const shape = new Path2D();
    // SVG viewBox uses meet alignment, including on short landscape screens.
    const unit = Math.min(other.w / 420, other.h / 320);
    const cx = other.x + other.w / 2;
    const cy = other.y + other.h / 2;
    const step = target.w / 39;
    for (let i = 0; i < 39; i++) {
      const p = phase(t, .06 + i * .0045, .6 + i * .0045);
      const x = mix(target.x + (i + .5) * step, cx + (i - 19) * 10 * unit, p);
      const y = mix(target.y + target.h / 2, cy, p);
      const w = mix(step + .6, 7 * unit, p);
      const h = mix(target.h, (2 * waveHeight(i) + 7) * unit, p);
      if (ink < 1) {
        const left=x-w/2-target.x, top=y-h/2-target.y;
        strips.push(`M${left} ${top}h${w}v${h}h${-w}Z`);
      }
      shape.roundRect(x - w / 2, y - h / 2, w, h, p * w / 2);
    }
    // Wide layouts place the caption below the image. Keep that line intact.
    if (extra>1) strips.push(`M0 ${target.h}h${target.w}v${extra}h${-target.w}Z`);
    figure.style.clipPath=ink<1 ? `path("${strips.join("")}")` : "inset(50%)";
    figure.style.setProperty("--caption-ink",String(extra>1 ? 1-ink : 1));
    ctx.clip(shape);
    if (ink) {
      ctx.fillStyle = getComputedStyle(scene).getPropertyValue("--accent").trim();
      ctx.globalAlpha = ink;
      ctx.fillRect(0, 0, bounds.width, bounds.height);
    }
    ctx.restore();
  }

  function reset() {
    hideWave();
    if (layer.hidden) return;
    layer.hidden = true;
    scene.classList.remove("sharing-portrait", "opening-service");
    scene.style.removeProperty("--unfold");
  }

  function render(source: Element | null, t: number, services: boolean) {
    if (!source || !face.naturalWidth || t <= 0 || t >= 1) {
      reset();
      return;
    }
    const bounds = scene.getBoundingClientRect();
    const target = photo.getBoundingClientRect();
    const start = source.getBoundingClientRect();

    layer.hidden = false;
    scene.classList.add("sharing-portrait");
    const toWave = services && source.classList.contains("mark") && !!ctx;
    scene.classList.toggle("opening-service",services && !toWave);
    if (toWave && ctx) {
      drawWave(ctx,bounds,target,start,t);
      return;
    }
    hideWave();
    face.style.objectPosition = getComputedStyle(photo).objectPosition;
    const style = layer.style;

    face.style.transform = "none";
    if (services) {
      // Keep the image undistorted inside a shrinking, rounded aperture.
      const close = phase(t,.075,.385);
      const move = phase(t,.115,.55);
      const stretch = phase(t,.375,.565);
      const unfold = phase(t,.5,.83);
      const size = Math.min(66, target.width*.19);
      const width = mix(target.width,size,close) + (Math.min(start.width,target.width)-size)*stretch;
      const height = mix(target.height,size,close) + (3-size)*stretch;
      const x = mix(target.left+target.width/2,start.left+start.width/2,move);
      const y = mix(target.top+target.height/2,start.top+start.height/2,move);
      style.width = target.width+"px";
      style.height = target.height+"px";
      style.transform = `translate3d(${x-bounds.left-target.width/2}px,${y-bounds.top-target.height/2}px,0)`;
      const insetX = (target.width-width)/2;
      const insetY = (target.height-height)/2;
      style.clipPath = `inset(${insetY}px ${insetX}px round ${close*size/2}px)`;
      style.opacity = String(1-phase(t,.54,.69));
      face.style.transform = `scale(${1-.55*close})`;
      face.style.opacity = String(1-phase(t,.165,.35));
      scene.style.setProperty("--unfold",String(unfold));
      return;
    }

    const move = phase(t,.14,.855);
    const w = mix(start.width,target.width,move);
    const h = mix(start.height,target.height,move);
    const x = mix(start.left,target.left,move)-bounds.left;
    const y = mix(start.top,target.top,move)-bounds.top;
    style.width = w+"px";
    style.height = h+"px";
    style.opacity = "1";
    face.style.opacity = "1";
    const reveal = phase(t,.07,.29);
    style.transform = `translate3d(${x}px,${y}px,0)`;
    style.clipPath = `inset(0 ${(1-reveal)*100}% 0 0)`;
  }
  return { render, reset };
}
