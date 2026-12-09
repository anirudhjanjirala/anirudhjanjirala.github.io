import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/* With the system pointer, strands gather tightly at the cursor tip (no downward droop). */
const NATIVE_GRIPS: [number, number][] = [
  [0, 0],
  [3, 2],
  [-3, 2],
  [4, -2],
  [-4, -2],
  [2, 4],
  [-2, 4],
  [0, -3],
];

const MS = 7;
const NP = 12;
const MSPK = 8;
const MDROP = 6;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform vec4 uPill;
uniform vec4 uPts[${MS * NP}];
uniform float uCount;
uniform vec4 uSpk[${MSPK}];
uniform vec4 uSpkR[${MSPK}];
uniform vec4 uDrop[${MDROP}];
uniform vec4 uMound;
uniform vec2 uMoundR;
uniform float uLean;
uniform float uAcidMode;

vec2 smin(vec2 a, vec2 b, float k){
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  return vec2(mix(b.x, a.x, h) - k * h * (1.0 - h), mix(b.y, a.y, h));
}
float cone(vec2 p, vec2 a, vec2 b, float ra, float rb, out float r){
  vec2 pb = b - a;
  p -= a;
  float h = dot(pb, pb);
  float t = clamp(dot(p, pb) / (h + 1e-4), 0.0, 1.0);
  r = mix(ra, rb, t);
  float bb = ra - rb;
  if (h <= bb * bb + 1e-3) {
    return ra > rb ? length(p) - ra : length(p - pb) - rb;
  }
  vec2 q = vec2(dot(p, vec2(pb.y, -pb.x)), dot(p, pb)) / h;
  q.x = abs(q.x);
  vec2 c = vec2(sqrt(h - bb * bb), bb);
  float k = c.x * q.y - c.y * q.x;
  float m = dot(c, q);
  float n = dot(q, q);
  if (k < 0.0) return sqrt(h * n) - ra;
  if (k > c.x) return sqrt(h * (n + 1.0 - 2.0 * q.y)) - rb;
  return m - ra;
}
vec2 field(vec2 p){
  float rr = uPill.w * 0.5;
  vec2 c = vec2(uPill.x + uPill.z * 0.5, uPill.y + rr);
  float a = max(0.0, uPill.z * 0.5 - rr);
  vec2 q = p - c;
  vec2 body = vec2(length(q - vec2(clamp(q.x, -a, a), 0.0)) - rr, rr);
  float r;
  if (uMoundR.x > 0.01) {
    float dm = cone(p, uMound.xy, uMound.zw, uMoundR.x, uMoundR.y, r);
    body = smin(body, vec2(dm, rr), 14.0);
  }
  vec2 st = vec2(1e5, 2.0);
  for (int s = 0; s < ${MS}; s++) {
    if (float(s) >= uCount) break;
    vec2 one = vec2(1e5, 2.0);
    for (int i = 0; i < ${NP - 1}; i++) {
      vec4 A = uPts[s * ${NP} + i];
      vec4 B = uPts[s * ${NP} + i + 1];
      float d = cone(p, A.xy, B.xy, A.z, B.z, r);
      if (d < one.x) one = vec2(d, r + 0.3);
    }
    st = smin(st, one, 3.5);
  }
  for (int k = 0; k < ${MSPK}; k++) {
    if (uSpkR[k].y < 0.5) continue;
    float d = cone(p, uSpk[k].xy, uSpk[k].zw, uSpkR[k].x, 0.35, r);
    st = smin(st, vec2(d, r + 1.0), 3.0);
  }
  for (int k = 0; k < ${MDROP}; k++) {
    if (uDrop[k].w < 0.5) continue;
    st = smin(st, vec2(length(p - uDrop[k].xy) - uDrop[k].z, uDrop[k].z), 5.0);
  }
  vec2 res = smin(body, st, 11.0);
  res.y = max(res.y, body.y * clamp(-body.x / 6.0, 0.0, 1.0));
  return res;
}
float dist(vec2 p){ return field(p).x; }

float env(vec3 R){
  R.x += uLean * 0.18;
  float up = -R.y;
  float e = 0.015;
  e += smoothstep(0.3, 0.5, up) * smoothstep(0.75, 0.55, up) * smoothstep(0.8, 0.5, abs(R.x)) * 2.6;
  e += smoothstep(0.8, 0.95, up) * 0.6;
  e += smoothstep(-0.5, -0.7, R.x) * smoothstep(0.5, 0.25, abs(R.y)) * 1.1;
  e += smoothstep(0.6, 0.85, R.x) * smoothstep(0.6, 0.2, abs(R.y)) * 0.5;
  e += smoothstep(0.25, 0.7, R.y) * 1.25;
  return e;
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 f = field(p);
  float d = f.x;
  float aa = clamp(0.5 - d * uDpr, 0.0, 1.0);

  float sh = 0.0;
  if (aa < 1.0) {
    float ds = dist(p - vec2(2.0, 7.0));
    sh = (1.0 - smoothstep(-3.0, 13.0, ds)) * 0.22;
  }

  vec3 col = vec3(0.0);
  if (aa > 0.0) {
    float B = max(f.y, 0.8);
    float s = clamp(-d, 0.0, B);
    float z = sqrt(max(1e-3, s * (2.0 * B - s)));
    float slope = min((B - s) / z, 6.0);
    float e = 0.5;
    vec2 g = vec2(dist(p + vec2(e, 0.0)) - d, dist(p + vec2(0.0, e)) - d);
    g = length(g) > 1e-6 ? normalize(g) : vec2(0.0);
    vec3 n = normalize(vec3(g * slope, 1.0));
    vec3 R = reflect(vec3(0.0, 0.0, -1.0), n);
    float fres = 0.05 + 0.95 * pow(1.0 - max(n.z, 0.0), 3.0);
    float glint1 = pow(max(dot(R, normalize(vec3(-0.35, -0.75, 0.56))), 0.0), 70.0) * 1.2;
    float glint2 = pow(max(dot(R, normalize(vec3(0.55, -0.35, 0.76))), 0.0), 140.0) * 0.55;
    vec3 darkLacquer = vec3(0.008, 0.008, 0.01) + min(env(R) * fres, 1.0) * vec3(0.93, 0.94, 0.97) + glint1 + glint2;
    vec3 acidLacquer = vec3(0.875, 1.0, 0.0) * (0.64 + 0.36 * max(n.z, 0.0)) + min(env(R) * fres, 0.55) * vec3(1.0, 1.0, 0.88) + (glint1 + glint2) * 0.65;
    col = mix(darkLacquer, acidLacquer, uAcidMode);
  }
  float alpha = aa + (1.0 - aa) * sh;
  gl_FragColor = vec4(col * aa, alpha);
}`;

type Strand = {
  x: Float32Array;
  y: Float32Array;
  px: Float32Array;
  py: Float32Array;
  spread: number;
  s: number;
  slack: number;
  width: number;
  grip: [number, number];
  reachK: number;
  ex: number;
  ey: number;
  follow: number;
  seg: number;
  phase: number;
  hair: boolean;
};
type Spike = { s: number; tilt: number; len: number; age: number; life: number };
type Drop = { x: number; y: number; vx: number; vy: number; r: number; age: number };

interface RegisteredTarget {
  el: HTMLElement;
  onDark: boolean;
  disabled: boolean;
  strands: number;
  sense: number;
  reach: number;
  release: number;
  sizeClass: string;
  children: React.ReactNode;
  setWebglActive: (active: boolean) => void;
}

const REGISTRY = new Set<RegisteredTarget>();

/**
 * Single Shared Full-Screen WebGL SDF Venom Stage:
 * Mount once at the root of the app (`App.tsx`). Uses ONLY 1 WebGL context for the entire site,
 * activating smoothly for whichever VenomButton is currently hovered/approached by the cursor.
 */
export const VenomWebGLStage: React.FC = () => {
  const glRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [overlayTarget, setOverlayTarget] = useState<RegisteredTarget | null>(null);
  const reduced = !!useReducedMotion();

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const glc = glRef.current;
    const fxc = fxRef.current;
    if (!glc || !fxc) return;

    const fx = fxc.getContext('2d');
    const gl = glc.getContext('webgl', {
      premultipliedAlpha: true,
      antialias: false,
      alpha: true,
    });
    if (!fx || !gl) return;

    const shaders: WebGLShader[] = [];
    let prog: WebGLProgram | null = null;
    let quad: WebGLBuffer | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};

    const disposeGL = () => {
      if (quad) gl.deleteBuffer(quad);
      if (prog) gl.deleteProgram(prog);
      for (const s of shaders) gl.deleteShader(s);
      quad = null;
      prog = null;
      shaders.length = 0;
    };

    const sh = (t: number, src: string) => {
      const s = gl.createShader(t);
      if (!s) return null;
      shaders.push(s);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = sh(gl.VERTEX_SHADER, VERT);
    const fs = sh(gl.FRAGMENT_SHADER, FRAG);
    const p = gl.createProgram();
    if (p && vs && fs) {
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.linkProgram(p);
      if (gl.getProgramParameter(p, gl.LINK_STATUS)) prog = p;
      else gl.deleteProgram(p);
    }

    if (!prog) {
      disposeGL();
      return;
    }

    gl.useProgram(prog);
    for (const n of [
      'uRes',
      'uDpr',
      'uPill',
      'uPts',
      'uCount',
      'uSpk',
      'uSpkR',
      'uDrop',
      'uMound',
      'uMoundR',
      'uLean',
      'uAcidMode',
    ]) {
      U[n] = gl.getUniformLocation(prog, n);
    }

    quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    const aLoc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

    const quadData = new Float32Array(8);
    const pts = new Float32Array(MS * NP * 4);
    const spk = new Float32Array(MSPK * 4);
    const spkR = new Float32Array(MSPK * 4);
    const drp = new Float32Array(MDROP * 4);

    let w = 0;
    let h = 0;
    let dpr = 1;

    const fit = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [glc, fxc]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, glc.width, glc.height);
    };
    fit();
    window.addEventListener('resize', fit);

    const pill = { x: 0, y: 0, w: 0, h: 0, r: 0, ls: 0, P: 1 };

    const measureTarget = (el: HTMLElement) => {
      const b = el.getBoundingClientRect();
      pill.x = b.left;
      pill.y = b.top;
      pill.w = b.width;
      pill.h = b.height;
      pill.r = pill.h / 2;
      pill.ls = Math.max(0, pill.w - pill.h);
      pill.P = 2 * pill.ls + 2 * Math.PI * pill.r || 1;
    };

    const at = (s: number) => {
      const { x, y, w: W, h: H, r, ls, P } = pill;
      s = ((s % P) + P) % P;
      if (s < ls) return { x: x + r + s, y, nx: 0, ny: -1 };
      s -= ls;
      if (s < Math.PI * r) {
        const a = -Math.PI / 2 + s / r;
        return {
          x: x + W - r + Math.cos(a) * r,
          y: y + r + Math.sin(a) * r,
          nx: Math.cos(a),
          ny: Math.sin(a),
        };
      }
      s -= Math.PI * r;
      if (s < ls) return { x: x + W - r - s, y: y + H, nx: 0, ny: 1 };
      s -= ls;
      const a = Math.PI / 2 + s / r;
      return {
        x: x + r + Math.cos(a) * r,
        y: y + r + Math.sin(a) * r,
        nx: Math.cos(a),
        ny: Math.sin(a),
      };
    };

    const nearestOfRect = (rRect: DOMRect, qx: number, qy: number) => {
      const x = rRect.left;
      const y = rRect.top;
      const W = rRect.width;
      const H = rRect.height;
      const r = H / 2;
      const ls = Math.max(0, W - H);
      const cy = y + r;
      const cx = Math.max(x + r, Math.min(x + W - r, qx));
      const dist = Math.hypot(qx - cx, qy - cy) - r;
      let s: number;
      if (qx > x + W - r) s = ls + (Math.atan2(qy - cy, qx - cx) + Math.PI / 2) * r;
      else if (qx < x + r) {
        let a = Math.atan2(qy - cy, qx - cx);
        if (a < -Math.PI / 2) a += Math.PI * 2;
        s = 2 * ls + Math.PI * r + (a - Math.PI / 2) * r;
      } else s = qy < cy ? qx - (x + r) : ls + Math.PI * r + (x + W - r - qx);
      return { s, dist };
    };

    const loopDiff = (a: number, b: number) => {
      const P = pill.P;
      let d = (b - a) % P;
      if (d > P / 2) d -= P;
      if (d < -P / 2) d += P;
      return d;
    };

    const ptr = { x: -999, y: -999, inside: false };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.inside = true;
    };
    const onLeave = () => {
      ptr.inside = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    let activeTarget: RegisteredTarget | null = null;
    let mode: 'idle' | 'seek' | 'grow' | 'hold' | 'snap' = 'idle';
    let violentSnap = false;
    let grow = 0;
    let seekF = 0;
    let list: Strand[] = [];
    let webs: [number, number, number, number, number][] = [];
    const spikes: Spike[] = [];
    const drops: Drop[] = [];
    let near = { s: 0, dist: 999 };
    let stretch = 0;
    let mound = 0;
    let moundV = 0;
    let moundS = 0;
    let moundDir = { x: 0, y: 1 };
    let lean = 0;

    const setActiveTarget = (next: RegisteredTarget | null) => {
      if (activeTarget && activeTarget !== next) {
        activeTarget.setWebglActive(false);
      }
      activeTarget = next;
      setOverlayTarget(next);
      if (activeTarget) {
        activeTarget.setWebglActive(mode !== 'idle');
      }
    };

    const spawn = (target: RegisteredTarget) => {
      list = [];
      const main = Math.max(2, Math.min(MS, Math.round(target.strands)));
      const total = main * 2 - 1;
      const root = at(near.s);
      for (let k = 0; k < total; k++) {
        const hair = k % 2 === 1;
        const mi = Math.floor(k / 2);
        const g: [number, number] = hair
          ? [
              (NATIVE_GRIPS[mi % NATIVE_GRIPS.length][0] +
                NATIVE_GRIPS[(mi + 1) % NATIVE_GRIPS.length][0]) /
                2,
              (NATIVE_GRIPS[mi % NATIVE_GRIPS.length][1] +
                NATIVE_GRIPS[(mi + 1) % NATIVE_GRIPS.length][1]) /
                2,
            ]
          : NATIVE_GRIPS[mi % NATIVE_GRIPS.length];

        list.push({
          x: new Float32Array(NP).fill(root.x),
          y: new Float32Array(NP).fill(root.y),
          px: new Float32Array(NP).fill(root.x),
          py: new Float32Array(NP).fill(root.y),
          spread: (k / (total - 1)) * 2 - 1 + (Math.random() - 0.5) * 0.15,
          s: near.s,
          slack: 1.02 + Math.random() * (hair ? 0.16 : 0.1),
          width: hair ? 0.45 : 0.72 + Math.random() * 0.35,
          grip: g,
          reachK: hair ? 0.35 : 0.55 + Math.random() * 0.4,
          ex: root.x,
          ey: root.y,
          follow: 9 + Math.random() * 8,
          seg: 0,
          phase: Math.random() * 10,
          hair,
        });
      }
      webs = [];
      for (let k = 0; k < list.length - 1; k++) {
        const i = 3 + Math.floor(Math.random() * (NP - 5));
        const j = Math.max(2, Math.min(NP - 2, i + Math.round((Math.random() - 0.5) * 3)));
        webs.push([k, k + 1, i, j, (Math.random() - 0.5) * 5]);
      }
      grow = 0;
      mode = 'seek';
    };

    const snap = (violent: boolean) => {
      if (mode === 'idle' || mode === 'snap') return;
      mode = 'snap';
      violentSnap = violent;
      if (!violent) return;
      moundV -= 95;
      const seen = new Set<number>();
      for (const st of list) {
        if (st.hair) continue;
        const key = Math.round(st.s / 8);
        if (seen.has(key) || spikes.length >= MSPK) continue;
        seen.add(key);
        spikes.push({
          s: st.s,
          tilt: (Math.random() - 0.5) * 0.7,
          len: 5 + Math.random() * 8,
          age: 0,
          life: 0.45 + Math.random() * 0.25,
        });
        if (Math.random() < 0.45 && drops.length < MDROP) {
          const i = 4 + Math.floor(Math.random() * 4);
          const root = at(st.s);
          drops.push({
            x: st.x[i],
            y: st.y[i],
            vx: (root.x - st.x[i]) * 2.5,
            vy: (root.y - st.y[i]) * 2.5 - 25,
            r: 1.4 + Math.random() * 1.4,
            age: 0,
          });
        }
      }
    };

    let raf = 0;
    let prev = performance.now();
    const t0 = prev;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.max(1 / 240, Math.min(0.033, (now - prev) / 1000));
      prev = now;
      if (!w || !h) return;
      const time = (now - t0) / 1000;

      // Find closest candidate target when idle or seeking
      if (mode === 'idle') {
        let best: RegisteredTarget | null = null;
        let bestDist = 9999;

        if (ptr.inside) {
          REGISTRY.forEach((item) => {
            if (item.disabled || !item.el.isConnected) return;
            const r = item.el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return;
            const d = Math.max(0, nearestOfRect(r, ptr.x, ptr.y).dist);
            if (d < item.sense && d < bestDist) {
              bestDist = d;
              best = item;
            }
          });
        }

        if (best) {
          setActiveTarget(best);
          measureTarget((best as RegisteredTarget).el);
          near = nearestOfRect((best as RegisteredTarget).el.getBoundingClientRect(), ptr.x, ptr.y);
          spawn(best);
        } else {
          if (activeTarget) setActiveTarget(null);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          fx.setTransform(dpr, 0, 0, dpr, 0, 0);
          fx.clearRect(0, 0, w, h);
          return;
        }
      }

      if (!activeTarget || !activeTarget.el.isConnected || activeTarget.disabled) {
        mode = 'idle';
        list = [];
        webs = [];
        spikes.length = 0;
        drops.length = 0;
        setActiveTarget(null);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        fx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fx.clearRect(0, 0, w, h);
        return;
      }

      const rect = activeTarget.el.getBoundingClientRect();
      measureTarget(activeTarget.el);
      if (labelRef.current) {
        labelRef.current.style.left = `${rect.left}px`;
        labelRef.current.style.top = `${rect.top}px`;
        labelRef.current.style.width = `${rect.width}px`;
        labelRef.current.style.height = `${rect.height}px`;
      }
      near = nearestOfRect(rect, ptr.x, ptr.y);
      const D = Math.max(0, near.dist);
      const live = ptr.inside;

      const { sense, reach, release, onDark } = activeTarget;
      const cx = pill.x + pill.w / 2;
      lean +=
        ((live ? Math.max(-1, Math.min(1, (ptr.x - cx) / (pill.w * 1.5))) : 0) - lean) *
        Math.min(1, dt * 4);

      if (mode === 'snap' && !violentSnap && live && D < sense) mode = 'seek';
      else if (mode === 'seek' && (!live || D > sense + 12)) snap(false);
      else if (mode === 'seek' && D < reach) {
        mode = 'grow';
        grow = 0;
      } else if ((mode === 'grow' || mode === 'hold') && (!live || D > release)) {
        snap(true);
      }

      activeTarget.setWebglActive(mode !== 'idle');

      const holding = mode === 'hold' || mode === 'grow';
      const seeking = mode === 'seek';
      const fT = seeking
        ? Math.max(0, Math.min(1, (sense - D) / Math.max(1, sense - reach)))
        : holding
          ? 1
          : 0;
      seekF += (fT - seekF) * Math.min(1, dt * 5);
      stretch = holding ? Math.min(1, D / release) : 0;
      if (mode === 'grow') {
        grow = Math.min(1, grow + dt / 0.28);
        if (grow >= 1) mode = 'hold';
      }

      const spreadPx =
        Math.max(10, Math.min(pill.w * 0.28, D * 0.36 + 10)) * (seeking ? 0.65 : 1);
      let alive = 0;

      for (const st of list) {
        const target = near.s + st.spread * spreadPx;
        st.s += loopDiff(st.s, target) * Math.min(1, dt * (mode === 'snap' ? 1.5 : 6));
        const root = at(st.s);
        const rx = root.x - root.nx * 3;
        const ry = root.y - root.ny * 3;
        let pinTip = false;
        const gp = { x: ptr.x + st.grip[0], y: ptr.y + st.grip[1] };

        if (seeking) {
          const vx = gp.x - rx;
          const vy = gp.y - ry;
          const vl = Math.hypot(vx, vy) || 1;
          const ease = seekF * seekF * (3 - 2 * seekF);
          const dart = Math.pow(Math.max(0, Math.sin(time * 1.9 + st.phase * 3.1)), 10) * 0.28;
          const len = Math.max(2, vl * st.reachK * 0.85 * ease * (1 + dart));
          const sway =
            Math.sin(time * 2.7 + st.phase) * (2.5 + 7 * ease) +
            Math.sin(time * 5.3 + st.phase * 2) * 1.6 * ease;
          const tx = rx + (vx / vl) * len - (vy / vl) * sway;
          const ty = ry + (vy / vl) * len + (vx / vl) * sway;
          const k = 1 - Math.exp(-dt * 6);
          st.ex += (tx - st.ex) * k;
          st.ey += (ty - st.ey) * k;
          pinTip = true;
          st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * (st.slack + 0.06)) / (NP - 1);
        } else if (holding) {
          let gx = gp.x;
          let gy = gp.y;
          if (mode === 'grow') {
            const coil = Math.pow(1 - grow, 1.6) * (st.hair ? 6 : 10);
            const a = st.phase + grow * Math.PI * 2.6;
            gx += Math.cos(a) * coil;
            gy += Math.sin(a) * coil * 0.8;
          }
          const k = 1 - Math.exp(-dt * (mode === 'grow' ? 20 + st.follow : st.follow * 1.4));
          st.ex += (gx - st.ex) * k;
          st.ey += (gy - st.ey) * k;
          pinTip = true;
          st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * st.slack) / (NP - 1);
        } else {
          st.seg *= Math.exp(-dt * 11.5);
          if (st.seg * (NP - 1) > 1.0) alive++;
        }

        const damp = mode === 'snap' ? 0.78 : 0.9;
        for (let i = 1; i < NP; i++) {
          const vx = (st.x[i] - st.px[i]) * damp;
          const vy = (st.y[i] - st.py[i]) * damp;
          st.px[i] = st.x[i];
          st.py[i] = st.y[i];
          const mid = Math.sin((i / (NP - 1)) * Math.PI);
          const wx = Math.sin(time * 1.6 + st.phase + i * 0.55) * 10 * mid;
          const wy = Math.cos(time * 1.3 + st.phase * 1.3 + i * 0.45) * 10 * mid;
          st.x[i] += vx + wx * dt * dt;
          st.y[i] += vy + wy * dt * dt;
        }
        st.x[0] = st.px[0] = rx;
        st.y[0] = st.py[0] = ry;
        if (pinTip) {
          st.x[NP - 1] = st.ex;
          st.y[NP - 1] = st.ey;
        }

        const len = Math.max(0.01, st.seg);
        for (let it = 0; it < 10; it++) {
          for (let i = 0; i < NP - 1; i++) {
            const dx = st.x[i + 1] - st.x[i];
            const dy = st.y[i + 1] - st.y[i];
            const d = Math.hypot(dx, dy) || 0.0001;
            const diff = (d - len) / d;
            const a = i === 0 ? 0 : 0.5;
            const b = pinTip && i + 1 === NP - 1 ? 0 : i === 0 ? 1 : 0.5;
            const m = a + b || 1;
            st.x[i] += dx * diff * (a / m);
            st.y[i] += dy * diff * (a / m);
            st.x[i + 1] -= dx * diff * (b / m);
            st.y[i + 1] -= dy * diff * (b / m);
          }
        }
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 1; i < NP - 1; i++) {
            if (pinTip && i === NP - 1) continue;
            st.x[i] += ((st.x[i - 1] + st.x[i + 1]) / 2 - st.x[i]) * 0.22;
            st.y[i] += ((st.y[i - 1] + st.y[i + 1]) / 2 - st.y[i]) * 0.22;
          }
        }
        if (!Number.isFinite(st.x[NP - 1])) {
          st.x.fill(rx);
          st.y.fill(ry);
          st.px.fill(rx);
          st.py.fill(ry);
        }
      }

      if (mode === 'snap' && alive === 0 && spikes.length === 0 && drops.length === 0) {
        mode = 'idle';
        list = [];
        webs = [];
        mound = 0;
        moundV = 0;
        setActiveTarget(null);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        fx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fx.clearRect(0, 0, w, h);
        return;
      }

      // Only swell outward when pulling outside the button edge (D > 2); when inside, stay a crisp pill!
      const moundTarget =
        holding && D > 2 ? 3 + 11 * stretch : seeking && D > 2 ? 1.5 + 6 * seekF : 0;
      moundV += ((moundTarget - mound) * 260 - moundV * 18) * dt;
      mound += moundV * dt;
      if (Math.abs(mound) < 0.15 && moundTarget === 0) mound = 0;
      if (holding || seeking) {
        moundS += loopDiff(moundS, near.s) * Math.min(1, dt * 6);
        const e = at(moundS);
        const tx = ptr.x - e.x;
        const ty = ptr.y - e.y;
        const tl = Math.hypot(tx, ty) || 1;
        moundDir = { x: e.nx * 0.55 + (tx / tl) * 0.45, y: e.ny * 0.55 + (ty / tl) * 0.45 };
      }

      for (let k = spikes.length - 1; k >= 0; k--) {
        spikes[k].age += dt;
        if (spikes[k].age > spikes[k].life) spikes.splice(k, 1);
      }
      for (let k = drops.length - 1; k >= 0; k--) {
        const d = drops[k];
        d.age += dt;
        d.vy += 480 * dt;
        d.vx *= Math.exp(-dt * 2);
        d.vy *= Math.exp(-dt * 1);
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.r *= Math.exp(-dt * 1.5);
        if (d.age > 0.85 || nearestOfRect(rect, d.x, d.y).dist < -d.r) drops.splice(k, 1);
      }

      const thin = 1 - 0.5 * stretch;
      const mains = list.filter((s) => !s.hair).slice(0, MS);
      let minX = pill.x;
      let minY = pill.y;
      let maxX = pill.x + pill.w;
      let maxY = pill.y + pill.h;
      const grow2 = seeking ? 0.55 + 0.45 * seekF : 1;

      mains.forEach((st, si) => {
        for (let i = 0; i < NP; i++) {
          const f = i / (NP - 1);
          let r = st.width * (2.6 - 1.7 * f) * thin * grow2;
          if (holding) r *= 1 + 0.22 * Math.sin(f * 9 - time * 6 + st.phase) * Math.sin(f * Math.PI);
          if (mode === 'snap') r *= 1.12;
          const o = (si * NP + i) * 4;
          pts[o] = st.x[i];
          pts[o + 1] = st.y[i];
          pts[o + 2] = Math.max(0.5, r);
          pts[o + 3] = 1;
          minX = Math.min(minX, st.x[i]);
          maxX = Math.max(maxX, st.x[i]);
          minY = Math.min(minY, st.y[i]);
          maxY = Math.max(maxY, st.y[i]);
        }
      });

      spk.fill(0);
      spkR.fill(0);
      spikes.forEach((sp, k) => {
        const p = sp.age / sp.life;
        const up =
          p < 0.15
            ? 1 - Math.pow(1 - p / 0.15, 3)
            : p > 0.45
              ? Math.max(0, 1 - (p - 0.45) / 0.55)
              : 1;
        const len = sp.len * (p > 0.45 ? up * up * (3 - 2 * up) : up);
        const b = at(sp.s);
        const sway = Math.sin(sp.age * 14) * Math.exp(-sp.age * 3) * 0.35;
        const ang = Math.atan2(b.ny, b.nx) + sp.tilt + sway;
        const tx = b.x + Math.cos(ang) * len;
        const ty = b.y + Math.sin(ang) * len;
        spk[k * 4] = b.x - b.nx * 2;
        spk[k * 4 + 1] = b.y - b.ny * 2;
        spk[k * 4 + 2] = tx;
        spk[k * 4 + 3] = ty;
        spkR[k * 4] = 2.2 * Math.min(1, up + 0.2);
        spkR[k * 4 + 1] = len > 0.6 ? 1 : 0;
        minX = Math.min(minX, tx);
        maxX = Math.max(maxX, tx);
        minY = Math.min(minY, ty);
        maxY = Math.max(maxY, ty);
      });

      drp.fill(0);
      drops.forEach((d, k) => {
        drp[k * 4] = d.x;
        drp[k * 4 + 1] = d.y;
        drp[k * 4 + 2] = d.r;
        drp[k * 4 + 3] = 1;
        minX = Math.min(minX, d.x);
        maxX = Math.max(maxX, d.x);
        minY = Math.min(minY, d.y);
        maxY = Math.max(maxY, d.y);
      });

      const me = at(moundS);
      const mlen = Math.max(0, mound);
      const mr = Math.max(0, mound) > 0.3 ? (7 + spreadPx * 0.28) * Math.min(1, mound / 5) : 0;
      const mtx = me.x + moundDir.x * mlen;
      const mty = me.y + moundDir.y * mlen;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uRes, glc.width, glc.height);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform4f(U.uPill, pill.x, pill.y, pill.w, pill.h);
      gl.uniform4fv(U.uPts, pts);
      gl.uniform1f(U.uCount, mains.length);
      gl.uniform4fv(U.uSpk, spk);
      gl.uniform4fv(U.uSpkR, spkR);
      gl.uniform4fv(U.uDrop, drp);
      gl.uniform4f(U.uMound, me.x - me.nx * 5, me.y - me.ny * 5, mtx, mty);
      gl.uniform2f(U.uMoundR, mr, mr * 0.45);
      gl.uniform1f(U.uLean, lean);
      gl.uniform1f(U.uAcidMode, onDark ? 1.0 : 0.0);

      const pad = 28;
      const x0 = Math.max(0, minX - pad);
      const x1 = Math.min(w, maxX + pad);
      const y0 = Math.max(0, minY - pad);
      const y1 = Math.min(h, maxY + pad + 8);
      const X = (v: number) => (v / w) * 2 - 1;
      const Y = (v: number) => 1 - (v / h) * 2;
      quadData.set([X(x0), Y(y0), X(x1), Y(y0), X(x0), Y(y1), X(x1), Y(y1)]);
      gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      fx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.clearRect(0, 0, w, h);
      fx.lineCap = 'round';
      fx.lineJoin = 'round';
      if (list.length && (holding || mode === 'snap')) {
        fx.strokeStyle = onDark ? 'rgba(223,255,0,0.88)' : 'rgba(6,6,8,0.9)';
        for (const st of list) {
          if (!st.hair) continue;
          fx.lineWidth = 0.7 * thin;
          fx.beginPath();
          fx.moveTo(st.x[0], st.y[0]);
          for (let i = 1; i < NP - 1; i++) {
            fx.quadraticCurveTo(
              st.x[i],
              st.y[i],
              (st.x[i] + st.x[i + 1]) / 2,
              (st.y[i] + st.y[i + 1]) / 2,
            );
          }
          fx.lineTo(st.x[NP - 1], st.y[NP - 1]);
          fx.stroke();
        }
        if (mode === 'hold') {
          fx.strokeStyle = onDark ? 'rgba(223,255,0,0.5)' : 'rgba(10,10,12,0.55)';
          fx.lineWidth = 0.5;
          for (const [a, b, i, j, kink] of webs) {
            const A = list[a];
            const Bs = list[b];
            if (!A || !Bs) continue;
            fx.beginPath();
            fx.moveTo(A.x[i], A.y[i]);
            fx.lineTo(
              (A.x[i] + Bs.x[j]) / 2 + kink,
              (A.y[i] + Bs.y[j]) / 2 - Math.abs(kink) * 0.4,
            );
            fx.lineTo(Bs.x[j], Bs.y[j]);
            fx.stroke();
          }
        }
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      setActiveTarget(null);
      disposeGL();
      try {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        // ignore
      }
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <canvas
        ref={glRef}
        aria-hidden="true"
        style={{ zIndex: 52 }}
        className="pointer-events-none fixed inset-0 w-full h-full"
      />
      <canvas
        ref={fxRef}
        aria-hidden="true"
        style={{ zIndex: 53 }}
        className="pointer-events-none fixed inset-0 w-full h-full"
      />
      {overlayTarget && (() => {
        const initRect = overlayTarget.el.getBoundingClientRect();
        return (
          <div
            ref={labelRef}
            aria-hidden="true"
            className={`pointer-events-none fixed inline-flex items-center justify-center gap-1.5 font-mono font-bold uppercase tracking-[0.14em] select-none ${
              overlayTarget.onDark ? 'text-[#080908]' : 'text-[#DFFF00]'
            } ${overlayTarget.sizeClass}`}
            style={{
              zIndex: 55,
              left: initRect.left,
              top: initRect.top,
              width: initRect.width,
              height: initRect.height,
              textShadow: overlayTarget.onDark ? 'none' : '0 1px 1px rgba(0,0,0,0.85)',
            }}
          >
            {overlayTarget.children}
          </div>
        );
      })()}
    </>
  );
};

export interface VenomButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  size?: 'xs' | 'sm' | 'md';
  /** Set true when button sits on dark #080908 panel -> Acid Yellow glossy lacquer with black text */
  onDark?: boolean;
  strands?: number;
  sense?: number;
  reach?: number;
  release?: number;
  className?: string;
}

export const VenomButton: React.FC<VenomButtonProps> = ({
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  ariaLabel,
  ariaExpanded,
  size = 'sm',
  onDark = false,
  strands = 6,
  sense = 72,
  reach = 36,
  release = 68,
  className = '',
}) => {
  const elRef = useRef<HTMLElement>(null);
  const [webglActive, setWebglActive] = useState(false);
  const reduced = !!useReducedMotion();

  const sizeClass =
    size === 'xs'
      ? 'px-3 py-1.5 text-[10px]'
      : size === 'md'
        ? 'px-5 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs'
        : 'px-3.5 py-2 text-[10px] sm:text-[11px]';

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const entry: RegisteredTarget = {
      el,
      onDark,
      disabled,
      strands,
      sense,
      reach,
      release,
      sizeClass,
      children,
      setWebglActive,
    };
    REGISTRY.add(entry);

    return () => {
      REGISTRY.delete(entry);
      setWebglActive(false);
    };
  }, [onDark, disabled, strands, sense, reach, release, sizeClass, children]);

  const textColor = onDark ? 'text-[#080908]' : 'text-[#DFFF00]';

  const restStyle: React.CSSProperties = webglActive
    ? {
        background: 'transparent',
        boxShadow: 'none',
        textShadow: onDark ? 'none' : '0 1px 1px rgba(0,0,0,0.85)',
      }
    : onDark
      ? {
          background: 'linear-gradient(180deg, #E8FF33 0%, #DFFF00 50%, #B8D900 100%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1.5px 0 rgba(0,0,0,0.22), 0 10px 20px -10px rgba(223,255,0,0.35)',
        }
      : {
          background: 'linear-gradient(180deg, #1c1c1e 0%, #0a0a0a 45%, #020202 100%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1.5px 0 rgba(255,255,255,0.22), 0 12px 22px -10px rgba(0,0,0,0.55)',
          textShadow: '0 1px 1px rgba(0,0,0,0.85)',
        };

  const sharedClasses = `relative z-[54] inline-flex items-center justify-center gap-1.5 rounded-full font-mono font-bold uppercase tracking-[0.14em] ${
    webglActive ? 'text-transparent' : textColor
  } outline-none select-none cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-[#DFFF00] ${sizeClass} ${className}`;

  if (href) {
    return (
      <motion.a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        whileTap={reduced ? undefined : { scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        className={sharedClasses}
        style={restStyle}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      onClick={onClick}
      whileTap={reduced ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={sharedClasses}
      style={restStyle}
    >
      {children}
    </motion.button>
  );
};
