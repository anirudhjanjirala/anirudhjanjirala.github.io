type Box = { x: number; y: number; w: number; h: number };

export function waveHeight(i: number) {
  return 10 + Math.sin(i * Math.PI / 38) ** 2 * (40 + 88 * Math.cos(i * .54) ** 2);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// A single surface carries the same portrait through both scroll intervals.
export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const canvas = scene.querySelector<HTMLCanvasElement>(".portrait-transition")!;
  const ctx = canvas.getContext("2d");
  function reset() {
    if (canvas.hidden) return;
    canvas.hidden = true;
    scene.classList.remove("sharing-portrait");
    scene.style.removeProperty("--wave-opacity");
  }

  function render(source: Element | null, t: number, services: boolean) {
    if (!ctx || !source || !photo.naturalWidth || t <= 0 || t >= 1) {
      reset();
      return;
    }
    const bounds = scene.getBoundingClientRect();
    function measure(el: Element): Box {
      const r = el.getBoundingClientRect();
      return { x: r.x - bounds.x, y: r.y - bounds.y, w: r.width, h: r.height };
    }
    const toWave = services && source.classList.contains("mark");
    const target = measure(photo);
    const other = measure(source);
    const ratio = Math.min(devicePixelRatio, 2);
    const width = Math.round(bounds.width * ratio);
    const height = Math.round(bounds.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    canvas.hidden = false;
    scene.classList.add("sharing-portrait");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, bounds.width, bounds.height);
    ctx.save();
    let box = target;
    const live = toWave ? ease((t - .78) / .17) : 0;
    scene.style.setProperty("--wave-opacity", String(live));
    const shape = new Path2D();
    if (!toWave) {
      const p = services ? 1 - ease((t - .15) / .51) : ease((t - .28) / .53);
      box = {
        x: mix(other.x, target.x, p), y: mix(other.y, target.y, p),
        w: mix(other.w, target.w, p), h: mix(other.h, target.h, p),
      };
      const reveal = services ? 1 - ease((t - .46) / .31) : ease((t - .04) / .27);
      shape.roundRect(box.x + (services ? box.w * (1 - reveal) : 0), box.y, box.w * reveal, box.h, 3);
    } else {
      // SVG viewBox uses meet alignment, including on short landscape screens.
      const unit = Math.min(other.w / 420, other.h / 320);
      const cx = other.x + other.w / 2;
      const cy = other.y + other.h / 2;
      const step = target.w / 39;
      for (let i = 0; i < 39; i++) {
        const p = ease((t - .06 - i * .0045) / .54);
        const x = mix(target.x + (i + .5) * step, cx + (i - 19) * 10 * unit, p);
        const y = mix(target.y + target.h / 2, cy, p);
        const w = mix(step + .6, 7 * unit, p);
        const h = mix(target.h, (2 * waveHeight(i) + 7) * unit, p);
        shape.roundRect(x - w / 2, y - h / 2, w, h, p * w / 2);
      }
    }
    ctx.clip(shape);
    const ink = toWave ? ease((t - .19) / .35) : 0;
    if (ink < 1) {
      const scale = Math.max(box.w / photo.naturalWidth, box.h / photo.naturalHeight);
      const w = photo.naturalWidth * scale, h = photo.naturalHeight * scale;
      const focus = parseFloat(getComputedStyle(photo).objectPosition.split(" ")[1]) / 100;
      ctx.filter = "grayscale(1)";
      ctx.drawImage(photo, box.x + (box.w - w) / 2, box.y + (box.h - h) * focus, w, h);
      ctx.filter = "none";
    }
    if (ink) {
      ctx.fillStyle = "#e3421b";
      ctx.globalAlpha = ink * (1 - live);
      ctx.fillRect(0, 0, bounds.width, bounds.height);
    }
    ctx.restore();
  }
  return { render, reset };
}
