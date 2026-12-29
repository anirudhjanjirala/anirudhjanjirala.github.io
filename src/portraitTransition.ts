type Box = { x: number; y: number; w: number; h: number };
type Point = { x: number; y: number };
type Texture = Box & { image: CanvasImageSource };

export function waveHeight(i: number) {
  return 10 + Math.sin(i * Math.PI / 38) ** 2 * (40 + 88 * Math.cos(i * .54) ** 2);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// Use normalized source coordinates so a fragment lands on the same pixel
// whether the portrait is tall on a desktop or wide on a phone.
function fragments(ctx: CanvasRenderingContext2D, start: Box, end: Box,
  front: Texture, back: Texture, t: number, tiled: boolean) {
  const rows = tiled ? 5 : 16;
  const cols = tiled ? 6 : 1;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const u = (col + .5) / cols, v = (row + .5) / rows;
      const delay = tiled ? .17 * (u + v) : .18 * v;
      const p = ease((t - (tiled ? .055 : .125) - delay) / (tiled ? .56 : .625));
      const bend = Math.sin(Math.PI * p);
      const x = mix(start.x + start.w * u, end.x + end.w * u, p);
      const y = mix(start.y + start.h * v, end.y + end.h * v, p);
      const w = mix(start.w, end.w, p) / cols;
      const h = mix(start.h, end.h, p) / rows;
      const turn = ease((p - .26) / .48);
      const face = Math.abs(Math.cos(Math.PI * turn));
      const texture = turn < .5 ? front : back;
      ctx.save();
      if (tiled) {
        ctx.translate(x + (u - .5) * w * 1.2 * bend, y + (v - .5) * h * bend);
        ctx.rotate((u - v) * .38 * bend);
        ctx.scale(face, 1 - .08 * bend);
      } else {
        ctx.translate(x + Math.sin(v * Math.PI * 2) * w * .13 * bend, y - .12 * start.h * bend);
        ctx.rotate((v - .5) * .26 * bend);
        ctx.scale(1 - .11 * bend, face);
      }
      const bleed = .55 * (1 - bend);
      ctx.drawImage(texture.image,
        texture.x + col * texture.w / cols, texture.y + row * texture.h / rows,
        texture.w / cols, texture.h / rows,
        -w / 2, -h / 2, w + bleed, h + bleed);
      ctx.fillStyle = `rgba(34,24,17,${.34 * (1 - face)})`;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }
}

// The real forecast and actual polylines fan out into the boundaries
// of photographic scan lines. Endpoints are sampled in viewport space.
function contours(ctx: CanvasRenderingContext2D, svg: SVGSVGElement, bounds: DOMRect,
  box: Box, photo: Texture, t: number) {
  const m = svg.getScreenCTM();
  if (!m) return;
  const series = Array.from(svg.querySelectorAll("polyline"), line =>
    Array.from(line.points, point => point.matrixTransform(m)));
  const bands = 24;
  const path = new Path2D();
  const strokes = new Path2D();
  function edge(row: number, sign: number): Point[] {
    const v = (row + .5) / bands;
    const group = row < bands / 2 ? 0 : 1;
    return series[group].map((start, i) => {
      const u = i / (series[group].length - 1);
      const p = ease((t - .065 - .15 * u - .08 * Math.abs(2*v-1)) / .62);
      const ripple = Math.sin(Math.PI * p);
      const mid = mix(start.y - bounds.top, box.y + box.h * v, p);
      return {
        x: mix(start.x - bounds.left, box.x + box.w * u, p),
        y: mid + ripple * box.h * (.24 * (v - .5) + .06 * Math.sin(8*u + 5*v))
          + sign * ease((p - .28) / .7) * (box.h / bands + .65) / 2,
      };
    });
  }
  for (let j = 0; j < bands; j++) {
    const a = edge(j, -1), b = edge(j, 1);
    strokes.moveTo(a[0].x, a[0].y);
    path.moveTo(a[0].x, a[0].y);
    a.forEach(({x,y})=>{ strokes.lineTo(x,y); path.lineTo(x,y); });
    b.reverse().forEach(({x,y})=>path.lineTo(x,y));
    path.closePath();
  }
  ctx.save();
  ctx.strokeStyle = "#e3421b";
  ctx.globalAlpha = ease(t/.19) * (1 - ease((t-.4)/.36));
  ctx.lineWidth = 1.35;
  ctx.stroke(strokes);
  ctx.restore();
  ctx.clip(path);
  ctx.drawImage(photo.image, photo.x, photo.y, photo.w, photo.h, box.x, box.y, box.w, box.h);
}

export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const canvas = scene.querySelector<HTMLCanvasElement>(".portrait-transition")!;
  const ctx = canvas.getContext("2d");
  const mono = document.createElement("canvas");
  mono.width = 0;
  function reset() {
    if (canvas.hidden) return;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
    scene.classList.remove("sharing-portrait");
    scene.style.removeProperty("--source-opacity");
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
    const box = measure(photo);
    const ratio = Math.min(devicePixelRatio, 2);
    const width = Math.round(bounds.width * ratio);
    const height = Math.round(bounds.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    // Cache the monochrome source once instead of filtering each tile.
    if (!mono.width) {
      mono.width = Math.min(photo.naturalWidth, 1440);
      mono.height = Math.round(mono.width * photo.naturalHeight / photo.naturalWidth);
      const buffer = mono.getContext("2d")!;
      buffer.filter = "grayscale(1)";
      buffer.drawImage(photo, 0, 0, mono.width, mono.height);

    }
    const scale = Math.max(box.w / mono.width, box.h / mono.height);
    const focus = parseFloat(getComputedStyle(photo).objectPosition.split(" ")[1]) / 100;
    const crop = {image:mono, x:(mono.width-box.w/scale)/2, y:(mono.height-box.h/scale)*focus,
      w:box.w/scale, h:box.h/scale};
    canvas.hidden = false;
    scene.classList.add("sharing-portrait");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, bounds.width, bounds.height);
    ctx.save();
    const p = services ? 1-t : t;
    const live = 1-ease((p-.07)/.175);
    scene.style.setProperty("--source-opacity", String(live));
    if (source instanceof SVGSVGElement && source.classList.contains("wheat")) {
      contours(ctx, source, bounds, box, crop, p);
    } else if (source.classList.contains("mark")) {
      const lines = Array.from(source.querySelectorAll("line"));
      const shape = new Path2D();
      const step = box.w / lines.length;
      const weight = 7 * (lines[0]?.getScreenCTM()?.a ?? 1);
      lines.forEach((line,i) => {
        const r = measure(line);

        const phase = ease((p - .055 - .22*Math.abs(2*i/(lines.length-1)-1))/.62);
        const x = mix(r.x+r.w/2,box.x+(i+.5)*step,phase);
        const y = mix(r.y+r.h/2,box.y+box.h/2,phase)
          + Math.sin(phase*Math.PI)*Math.sin(i*.31)*box.h*.13;
        const w = mix(weight,step+.6,phase);
        const h = mix(r.h+weight,box.h,phase);
        shape.roundRect(x-w/2,y-h/2,w,h,(1-phase)*w/2);
      });
      ctx.clip(shape);
      ctx.globalAlpha = 1-live;
      ctx.drawImage(mono,crop.x,crop.y,crop.w,crop.h,box.x,box.y,box.w,box.h);
      ctx.fillStyle = "#e3421b";
      ctx.globalAlpha = (1-live)*(1-ease((p-.38)/.32));
      ctx.fillRect(0,0,bounds.width,bounds.height);
    } else {
      const img = source instanceof HTMLImageElement ? source : source.querySelector("img");
      if (!img?.naturalWidth) { ctx.restore(); reset(); return; }
      const start = measure(img);
      const rect = measure(source);
      const s = services ? start.w/img.naturalWidth :
        Math.max(start.w/img.naturalWidth,start.h/img.naturalHeight);
      if (services) start.h = Math.min(start.h,rect.y+rect.h-start.y-1);
      const front = {image:img,x:Math.max(0,(img.naturalWidth-start.w/s)/2),y:0,
        w:start.w/s,h:start.h/s};
      fragments(ctx,start,box,front,crop,p,services);
    }
    ctx.restore();
  }
  return { render, reset };
}
