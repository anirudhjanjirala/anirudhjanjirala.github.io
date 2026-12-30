export function waveHeight(i: number) {
  return 10 + Math.sin(i * Math.PI / 38) ** 2 * (40 + 88 * Math.cos(i * .54) ** 2);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function phase(t: number, start: number, end: number) {
  const x = Math.max(0, Math.min(1, (t-start)/(end-start)));
  return x*x*(3-2*x);
}

export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const layer = scene.querySelector<HTMLElement>(".portrait-transition")!;
  const face = layer.querySelector<HTMLImageElement>(".photo-face")!;

  const canvas = layer.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  function hideWave() {
    if (canvas.hidden) return;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
    face.hidden = false;
    scene.style.removeProperty("--wave-opacity");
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
    canvas.hidden = false;
    face.hidden = true;
    layer.style.cssText = "";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, bounds.width, bounds.height);
    ctx.save();
    const live = phase(t,.78,.95);
    scene.style.setProperty("--wave-opacity", String(live));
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
      shape.roundRect(x - w / 2, y - h / 2, w, h, p * w / 2);
    }
    ctx.clip(shape);
    const ink = phase(t, .19, .54);
    if (ink < 1) {
      const scale = Math.max(target.w / photo.naturalWidth, target.h / photo.naturalHeight);
      const w = photo.naturalWidth * scale, h = photo.naturalHeight * scale;
      const focus = parseFloat(getComputedStyle(photo).objectPosition.split(" ")[1]) / 100;
      ctx.filter = "grayscale(1)";
      ctx.drawImage(photo, target.x + (target.w - w) / 2, target.y + (target.h - h) * focus, w, h);
      ctx.filter = "none";
    }
    if (ink) {
      ctx.fillStyle = getComputedStyle(scene).getPropertyValue("--accent").trim();
      ctx.globalAlpha = ink * (1 - live);
      ctx.fillRect(0, 0, bounds.width, bounds.height);
    }
    ctx.restore();
  }

  // Hold one crop on the dashboard, pull focus to the eyes, then widen
  // the same window to the final portrait. Both ends use live layout bounds.
  function focusShot(t: number, bounds: DOMRect, start: DOMRect, target: DOMRect) {
    const close = phase(t,.07,.39);
    const travel = phase(t,.245,.735);
    const open = phase(t,.585,.895);
    const focus = phase(t,.31,.485);
    const eye = target.width > target.height ? .32 : .255;
    const cropWidth = target.width * .84;
    const cropHeight = target.width * .265;
    const w = mix(mix(start.width,cropWidth,close),target.width,open);
    const h = mix(mix(start.height,cropHeight,close),target.height,open);
    const cx = mix(start.left+start.width/2,target.left+target.width/2,travel);
    const cy = mix(start.top+start.height/2,target.top+target.height*mix(eye,.5,open),travel);
    const style = layer.style;
    style.width = w+"px";
    style.height = h+"px";
    style.transform = `translate3d(${cx-w/2-bounds.left}px,${cy-h/2-bounds.top}px,0)`;
    const settled = phase(t,.895,.98);
    style.opacity = String(1-settled);
    scene.style.setProperty("--settled", String(settled));
    scene.style.setProperty("--ready", t >= .895 ? "1" : "0");
    style.clipPath = "none";
    const zoom = mix(2.45,1,open);
    style.setProperty("--ui-width", start.width*(1+.28*close)+"px");
    style.setProperty("--ui-height", start.height*(1+.28*close)+"px");
    style.setProperty("--focus", String(focus));
    style.setProperty("--marks", String(phase(t,.03,.17)*(1-phase(t,.79,.96))));
    style.setProperty("--photo-width", target.width*zoom+"px");
    style.setProperty("--photo-height", target.height*zoom+"px");
    style.setProperty("--photo-top", (mix(eye,.5,open)*-100)+"%");
    style.setProperty("--crop", getComputedStyle(photo).objectPosition);
  }

  function reset() {
    hideWave();
    if (layer.hidden) return;
    layer.hidden = true;
    scene.classList.remove("sharing-portrait", "opening-service", "focus-shot");
    scene.style.removeProperty("--unfold");
    scene.style.removeProperty("--settled");
    scene.style.removeProperty("--ready");
  }

  function render(source: Element | null, t: number, services: boolean) {
    if (!source || !face.naturalWidth || t <= 0 || t >= 1) {
      reset();
      return;
    }
    const bounds = scene.getBoundingClientRect();
    const target = photo.getBoundingClientRect();
    const start = source.getBoundingClientRect();
    const setu = !services && !!source.closest(".item2");
    layer.hidden = false;
    scene.classList.toggle("focus-shot",setu);
    scene.classList.add("sharing-portrait");
    const toWave = services && source.classList.contains("mark") && !!ctx;
    scene.classList.toggle("opening-service",services && !toWave);
    if (toWave && ctx) {
      drawWave(ctx,bounds,target,start,t);
      return;
    }
    hideWave();
    if (setu) {
      focusShot(t,bounds,start,target);
      return;
    }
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
