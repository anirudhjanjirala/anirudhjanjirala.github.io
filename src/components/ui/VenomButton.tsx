import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/* With the system pointer there is no hand, so the strands gather round the hotspot. */
const NATIVE_GRIPS: [number, number][] = [
  [0, 0],
  [5, 7],
  [-4, 6],
  [8, 13],
  [-2, 12],
  [3, 3],
  [6, 18],
  [0, 16],
];

const MS = 7;
const NP = 12;
const MSPK = 8;
const MDROP = 6;
const HALO = 170;
const IDLE_PAD = 26;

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
    float ds = dist(p - vec2(2.0, 9.0));
    sh = (1.0 - smoothstep(-4.0, 16.0, ds)) * 0.2;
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
    vec3 acidLacquer = vec3(0.875, 1.0, 0.0) * (0.44 + 0.50 * max(n.z, 0.0)) + min(env(R) * fres, 0.78) * vec3(1.0, 1.0, 0.92) + (glint1 + glint2) * 0.9;
    col = mix(darkLacquer, acidLacquer, uAcidMode);
  }
  float alpha = aa + (1.0 - aa) * sh;
  gl_FragColor = vec4(col * aa, alpha);
}`;

/*
 * Single shared offscreen WebGL rasterizer for idle pills so every VenomButton displays the exact
 * glossy 3D jelly/lacquer pill from frame 1 (even before the cursor approaches) while holding
 * only one shared static GL context across the entire app.
 */
type StaticGLState = {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  uRes: WebGLUniformLocation | null;
  uDpr: WebGLUniformLocation | null;
  uPill: WebGLUniformLocation | null;
  uAcidMode: WebGLUniformLocation | null;
};

let sharedStaticGL: StaticGLState | null = null;
let sharedStaticDisabled = false;
const staticPillCache = new Map<string, HTMLCanvasElement>();

function getSharedStaticGL(): StaticGLState | null {
  if (sharedStaticDisabled || typeof document === 'undefined') return null;
  if (sharedStaticGL) {
    if (sharedStaticGL.gl.isContextLost()) {
      sharedStaticGL = null;
      staticPillCache.clear();
    } else {
      return sharedStaticGL;
    }
  }

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) {
    sharedStaticDisabled = true;
    return null;
  }

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (prog) gl.deleteProgram(prog);
    sharedStaticDisabled = true;
    return null;
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    sharedStaticDisabled = true;
    return null;
  }

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

  // Zero out dynamic uniforms once; static pills have uCount = 0 and no mound/spikes/drops.
  gl.uniform4fv(gl.getUniformLocation(prog, 'uPts'), new Float32Array(MS * NP * 4));
  gl.uniform1f(gl.getUniformLocation(prog, 'uCount'), 0);
  gl.uniform4fv(gl.getUniformLocation(prog, 'uSpk'), new Float32Array(MSPK * 4));
  gl.uniform4fv(gl.getUniformLocation(prog, 'uSpkR'), new Float32Array(MSPK * 4));
  gl.uniform4fv(gl.getUniformLocation(prog, 'uDrop'), new Float32Array(MDROP * 4));
  gl.uniform4f(gl.getUniformLocation(prog, 'uMound'), 0, 0, 0, 0);
  gl.uniform2f(gl.getUniformLocation(prog, 'uMoundR'), 0, 0);
  gl.uniform1f(gl.getUniformLocation(prog, 'uLean'), 0);

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sharedStaticGL = null;
  });

  sharedStaticGL = {
    canvas,
    gl,
    uRes: gl.getUniformLocation(prog, 'uRes'),
    uDpr: gl.getUniformLocation(prog, 'uDpr'),
    uPill: gl.getUniformLocation(prog, 'uPill'),
    uAcidMode: gl.getUniformLocation(prog, 'uAcidMode'),
  };
  return sharedStaticGL;
}

function paintStaticLacquerPill(
  target: HTMLCanvasElement,
  pillW: number,
  pillH: number,
  onDark: boolean,
): boolean {
  if (pillW <= 2 || pillH <= 2) return false;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const totalW = pillW + IDLE_PAD * 2;
  const totalH = pillH + IDLE_PAD * 2;
  const cw = Math.max(1, Math.round(totalW * dpr));
  const ch = Math.max(1, Math.round(totalH * dpr));
  const key = `${Math.round(pillW * 2)}_${Math.round(pillH * 2)}_${dpr.toFixed(2)}_${onDark ? 1 : 0}`;

  let snap = staticPillCache.get(key);
  if (!snap) {
    const state = getSharedStaticGL();
    if (!state) return false;
    const { canvas, gl, uRes, uDpr, uPill, uAcidMode } = state;

    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    gl.viewport(0, 0, cw, ch);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, cw, ch);
    gl.uniform1f(uDpr, dpr);
    gl.uniform4f(uPill, IDLE_PAD, IDLE_PAD, pillW, pillH);
    gl.uniform1f(uAcidMode, onDark ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    snap = document.createElement('canvas');
    snap.width = cw;
    snap.height = ch;
    const sctx = snap.getContext('2d');
    if (!sctx) return false;
    sctx.drawImage(canvas, 0, 0);

    if (staticPillCache.size >= 48) {
      const oldestKey = staticPillCache.keys().next().value;
      if (oldestKey !== undefined) staticPillCache.delete(oldestKey);
    }
    staticPillCache.set(key, snap);
  }

  if (target.width !== cw || target.height !== ch) {
    target.width = cw;
    target.height = ch;
  }
  const tctx = target.getContext('2d');
  if (!tctx) return false;
  tctx.clearRect(0, 0, cw, ch);
  tctx.drawImage(snap, 0, 0);
  return true;
}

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
  onDark?: boolean;
  strands?: number;
  sense?: number;
  reach?: number;
  release?: number;
  enableWebGL?: boolean;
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
  strands = 7,
  sense = 155,
  reach = 78,
  release = 135,
  enableWebGL = true,
  className = '',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLElement>(null);
  const idleRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const onDarkRef = useRef(onDark);
  onDarkRef.current = onDark;
  const lastPtrRef = useRef<{ x: number; y: number; isTouch: boolean; down: boolean; at: number }>({
    x: -999,
    y: -999,
    isTouch: false,
    down: false,
    at: 0,
  });
  const reduced = !!useReducedMotion();
  const [nearPtr, setNearPtr] = useState(false);
  const [glFailed, setGlFailed] = useState(false);
  const [idlePainted, setIdlePainted] = useState(false);

  const webglActive = enableWebGL && !disabled && !reduced && nearPtr && !glFailed;
  const fallback = !webglActive && !idlePainted;

  // Render exact WebGL lacquer idle snapshot whenever layout size, text, or theme polarity changes.
  useEffect(() => {
    if (!enableWebGL || reduced || typeof window === 'undefined') {
      setIdlePainted(false);
      return;
    }
    const btn = btnRef.current;
    const idleCanvas = idleRef.current;
    if (!btn || !idleCanvas) return;

    const repaint = () => {
      const w = btn.offsetWidth || btn.getBoundingClientRect().width;
      const h = btn.offsetHeight || btn.getBoundingClientRect().height;
      const ok = paintStaticLacquerPill(idleCanvas, w, h, onDark);
      setIdlePainted(ok);
    };

    repaint();
    const ro = new ResizeObserver(repaint);
    ro.observe(btn);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) repaint();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [enableWebGL, reduced, onDark, size, children]);

  // Proximity + touch listener: mounts live interactive WebGL tendrils when cursor/finger approaches,
  // keeping total active WebGL contexts well under browser limits across desktop, tablet, and mobile.
  useEffect(() => {
    if (!enableWebGL || disabled || reduced || typeof window === 'undefined') {
      setNearPtr(false);
      return;
    }

    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const activateDist = isTouchDevice ? Math.min(110, sense) : Math.min(HALO - 4, sense + 12);
    const deactivateDist = isTouchDevice ? Math.min(150, sense + 40) : Math.min(HALO + 35, sense + 45);
    let mounted = false;
    let idleTimer = 0;

    const checkPoint = (x: number, y: number, isTouch: boolean) => {
      const el = btnRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const cx = Math.max(r.left, Math.min(x, r.right));
      const cy = Math.max(r.top, Math.min(y, r.bottom));
      const d = Math.hypot(x - cx, y - cy);

      if (!mounted && d <= activateDist) {
        window.clearTimeout(idleTimer);
        lastPtrRef.current = { x, y, isTouch, down: isTouch, at: performance.now() };
        mounted = true;
        setGlFailed(false);
        setNearPtr(true);
      } else if (mounted) {
        lastPtrRef.current = { x, y, isTouch, down: isTouch, at: performance.now() };
        if (d > deactivateDist && !isTouch) {
          mounted = false;
          setNearPtr(false);
        }
      }
    };

    const onGlobalMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      checkPoint(e.clientX, e.clientY, false);
    };

    const onGlobalDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !e.isPrimary) return;
      window.clearTimeout(idleTimer);
      checkPoint(e.clientX, e.clientY, true);
    };

    const onGlobalUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !e.isPrimary || !mounted) return;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        mounted = false;
        setNearPtr(false);
      }, 1650);
    };

    const onGlobalCancel = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !mounted) return;
      window.clearTimeout(idleTimer);
      mounted = false;
      setNearPtr(false);
    };

    window.addEventListener('pointermove', onGlobalMove, { passive: true });
    window.addEventListener('pointerdown', onGlobalDown, { passive: true });
    window.addEventListener('pointerup', onGlobalUp, { passive: true });
    window.addEventListener('pointercancel', onGlobalCancel, { passive: true });
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onGlobalMove);
      window.removeEventListener('pointerdown', onGlobalDown);
      window.removeEventListener('pointerup', onGlobalUp);
      window.removeEventListener('pointercancel', onGlobalCancel);
    };
  }, [enableWebGL, disabled, reduced, sense]);

  useEffect(() => {
    if (!webglActive) return;

    const stage = stageRef.current;
    const btn = btnRef.current;
    const glc = glRef.current;
    const fxc = fxRef.current;
    if (!stage || !btn || !glc || !fxc) return;

    const fx = fxc.getContext('2d');
    const gl = glc.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    const shaders: WebGLShader[] = [];
    let prog: WebGLProgram | null = null;
    let quad: WebGLBuffer | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};

    const disposeGL = () => {
      if (!gl) return;
      if (quad) gl.deleteBuffer(quad);
      if (prog) gl.deleteProgram(prog);
      for (const s of shaders) gl.deleteShader(s);
      quad = null;
      prog = null;
      shaders.length = 0;
    };

    if (gl) {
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
      if (p) {
        if (vs && fs) {
          gl.attachShader(p, vs);
          gl.attachShader(p, fs);
          gl.linkProgram(p);
        }
        if (vs && fs && gl.getProgramParameter(p, gl.LINK_STATUS)) prog = p;
        else gl.deleteProgram(p);
      }
    }

    if (!gl || !prog || !fx) {
      disposeGL();
      setGlFailed(true);
      return;
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setGlFailed(true);
    };
    glc.addEventListener('webglcontextlost', onContextLost);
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

    const pill = { x: HALO, y: HALO, w: 0, h: 0, r: 0, ls: 0, P: 1 };
    const measure = () => {
      const a = glc.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      const k = w && a.width ? a.width / w : 1;
      pill.x = (b.left - a.left) / k;
      pill.y = (b.top - a.top) / k;
      pill.w = b.width / k;
      pill.h = b.height / k;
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

    const nearest = (qx: number, qy: number) => {
      const { x, w: W, r, ls } = pill;
      const cy = pill.y + r;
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

    const fit = () => {
      const r = stage.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = (stage.offsetWidth || r.width) + HALO * 2;
      h = (stage.offsetHeight || r.height) + HALO * 2;
      for (const c of [glc, fxc]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, glc.width, glc.height);
      measure();
    };

    const LINGER = 1100;
    const ptr = { x: -999, y: -999, inside: false, touch: false, down: false, upAt: 0 };
    const placePoint = (clientX: number, clientY: number) => {
      const a = glc.getBoundingClientRect();
      const k = w && a.width ? a.width / w : 1;
      ptr.x = (clientX - a.left) / k;
      ptr.y = (clientY - a.top) / k;
      ptr.inside = ptr.x >= 0 && ptr.y >= 0 && ptr.x <= w && ptr.y <= h;
    };
    const place = (e: PointerEvent) => placePoint(e.clientX, e.clientY);
    if (lastPtrRef.current.x > -500) {
      ptr.touch = lastPtrRef.current.isTouch;
      ptr.down = lastPtrRef.current.down;
      ptr.upAt = lastPtrRef.current.at;
      placePoint(lastPtrRef.current.x, lastPtrRef.current.y);
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (!ptr.down || !e.isPrimary) return;
        ptr.touch = true;
      } else {
        ptr.touch = false;
      }
      place(e);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !e.isPrimary) return;
      ptr.touch = true;
      ptr.down = true;
      place(e);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !e.isPrimary || !ptr.down) return;
      ptr.down = false;
      ptr.upAt = performance.now();
      if (e.type === 'pointercancel') {
        ptr.inside = false;
      }
    };
    const onLeaveWindow = () => {
      if (!ptr.touch) ptr.inside = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);

    let mode: 'idle' | 'seek' | 'grow' | 'hold' | 'snap' = 'idle';
    let violentSnap = false;
    let grow = 0;
    let seekF = 0;
    let list: Strand[] = [];
    let webs: [number, number, number, number, number][] = [];
    const spikes: Spike[] = [];
    const drops: Drop[] = [];
    let near = { s: 0, dist: 999 };
    let hand = { x: -999, y: -999 };
    let stretch = 0;
    let mound = 0;
    let moundV = 0;
    let moundS = 0;
    let moundDir = { x: 0, y: 1 };
    let lean = 0;

    const gripAt = (g: [number, number]) => ({ x: hand.x + g[0], y: hand.y + g[1] });

    const spawn = () => {
      list = [];
      const main = Math.max(2, Math.min(MS, Math.round(strands)));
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
          slack: 1.02 + Math.random() * (hair ? 0.2 : 0.12),
          width: hair ? 0.5 : 0.8 + Math.random() * 0.45,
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
        const count = 1 + Math.floor(Math.random() * 2);
        for (let c = 0; c < count; c++) {
          const i = 3 + Math.floor(Math.random() * (NP - 5));
          const j = Math.max(2, Math.min(NP - 2, i + Math.round((Math.random() - 0.5) * 3)));
          webs.push([k, k + 1, i, j, (Math.random() - 0.5) * 5]);
        }
      }
      grow = 0;
      mode = 'seek';
    };

    const snap = (violent: boolean) => {
      if (mode === 'idle' || mode === 'snap') return;
      mode = 'snap';
      violentSnap = violent;
      if (!violent) return;
      moundV -= 90;
      const seen = new Set<number>();
      for (const st of list) {
        if (st.hair) continue;
        const key = Math.round(st.s / 8);
        if (seen.has(key) || spikes.length >= MSPK) continue;
        seen.add(key);
        spikes.push({
          s: st.s,
          tilt: (Math.random() - 0.5) * 0.8,
          len: 10 + Math.random() * 16,
          age: 0,
          life: 1.1 + Math.random() * 0.6,
        });
        if (Math.random() < 0.6 && drops.length < MDROP) {
          const i = 4 + Math.floor(Math.random() * 4);
          const root = at(st.s);
          drops.push({
            x: st.x[i],
            y: st.y[i],
            vx: (root.x - st.x[i]) * 2,
            vy: (root.y - st.y[i]) * 2 - 40,
            r: 2 + Math.random() * 2.2,
            age: 0,
          });
        }
      }
    };

    let raf = 0;
    let visible = true;
    let prev = performance.now();
    const t0 = prev;

    const draw = (now: number) => {
      const dt = Math.max(1 / 240, Math.min(0.033, (now - prev) / 1000));
      prev = now;
      if (!w || !h) return;
      measure();
      const time = (now - t0) / 1000;

      if (ptr.touch && !ptr.down && ptr.inside && now - ptr.upAt > LINGER) {
        ptr.inside = false;
      }
      const live = ptr.inside;
      hand = { x: ptr.x, y: ptr.touch ? ptr.y - 26 : ptr.y };
      near = nearest(hand.x, hand.y);
      const D = Math.max(0, near.dist);
      const dk = ptr.touch ? Math.max(0.55, Math.min(1, window.innerWidth / 560)) : 1;
      const sn = sense * dk;
      const rc = reach * dk;
      const rl = release * dk;
      const cx = pill.x + pill.w / 2;
      lean +=
        ((live ? Math.max(-1, Math.min(1, (hand.x - cx) / (pill.w * 1.5))) : 0) - lean) *
        Math.min(1, dt * 4);

      if (mode === 'idle' && live && D < sn) spawn();
      else if (mode === 'snap' && !violentSnap && live && D < sn) mode = 'seek';
      else if (mode === 'seek' && (!live || D > sn + 25)) snap(false);
      else if (mode === 'seek' && D < rc) {
        mode = 'grow';
        grow = 0;
      } else if ((mode === 'grow' || mode === 'hold') && (!live || D > rl)) snap(true);

      const holding = mode === 'hold' || mode === 'grow';
      const seeking = mode === 'seek';
      const fT = seeking
        ? Math.max(0, Math.min(1, (sn - D) / Math.max(1, sn - rc)))
        : holding
          ? 1
          : 0;
      seekF += (fT - seekF) * Math.min(1, dt * 5);
      stretch = holding ? Math.min(1, D / Math.max(1, rl)) : 0;
      if (mode === 'grow') {
        grow = Math.min(1, grow + dt / 0.3);
        if (grow >= 1) mode = 'hold';
      }

      const spreadPx =
        Math.max(14, Math.min(pill.w * 0.3, D * 0.4 + 14)) * (seeking ? 0.65 : 1);
      let alive = 0;

      for (const st of list) {
        const target = near.s + st.spread * spreadPx;
        st.s += loopDiff(st.s, target) * Math.min(1, dt * (mode === 'snap' ? 1.5 : 6));
        const root = at(st.s);
        const rx = root.x - root.nx * 3;
        const ry = root.y - root.ny * 3;
        let pinTip = false;
        const gp = gripAt(st.grip);
        if (seeking) {
          const vx = gp.x - rx;
          const vy = gp.y - ry;
          const vl = Math.hypot(vx, vy) || 1;
          const ease = seekF * seekF * (3 - 2 * seekF);
          const dart = Math.pow(Math.max(0, Math.sin(time * 1.9 + st.phase * 3.1)), 10) * 0.28;
          const len = Math.max(3, vl * st.reachK * 0.85 * ease * (1 + dart));
          const sway =
            Math.sin(time * 2.7 + st.phase) * (3 + 9 * ease) +
            Math.sin(time * 5.3 + st.phase * 2) * 2 * ease;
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
            const coil = Math.pow(1 - grow, 1.6) * (st.hair ? 7 : 13);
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
          st.seg *= Math.exp(-dt * 5.5);
          if (st.seg * (NP - 1) > 1.5) alive++;
        }

        const damp = mode === 'snap' ? 0.86 : 0.92;
        for (let i = 1; i < NP; i++) {
          const vx = (st.x[i] - st.px[i]) * damp;
          const vy = (st.y[i] - st.py[i]) * damp;
          st.px[i] = st.x[i];
          st.py[i] = st.y[i];
          const mid = Math.sin((i / (NP - 1)) * Math.PI);
          const wx = Math.sin(time * 1.6 + st.phase + i * 0.55) * 14 * mid;
          const wy = Math.cos(time * 1.3 + st.phase * 1.3 + i * 0.45) * 14 * mid;
          st.x[i] += vx + wx * dt * dt;
          st.y[i] += vy + (260 + wy) * dt * dt;
        }
        st.x[0] = st.px[0] = rx;
        st.y[0] = st.py[0] = ry;
        if (pinTip) {
          st.x[NP - 1] = st.ex;
          st.y[NP - 1] = st.ey;
        }
        const len = Math.max(0.01, st.seg);
        for (let it = 0; it < 14; it++) {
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

      if (mode === 'snap' && alive === 0) {
        mode = 'idle';
        list = [];
        webs = [];
      }

      const moundTarget = holding ? 5 + 16 * stretch : seeking ? 3 + 9 * seekF : 0;
      moundV += ((moundTarget - mound) * 150 - moundV * 9) * dt;
      mound += moundV * dt;
      if (holding || seeking) {
        moundS += loopDiff(moundS, near.s) * Math.min(1, dt * 6);
        const e = at(moundS);
        const tx = hand.x - e.x;
        const ty = hand.y - e.y;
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
        d.vy += 520 * dt;
        d.vx *= Math.exp(-dt * 2);
        d.vy *= Math.exp(-dt * 1);
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.r *= Math.exp(-dt * 1.5);
        if (d.age > 0.9 || nearest(d.x, d.y).dist < -d.r) drops.splice(k, 1);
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
          let r = st.width * (3.0 - 1.9 * f) * thin * grow2;
          if (holding) r *= 1 + 0.24 * Math.sin(f * 9 - time * 6 + st.phase) * Math.sin(f * Math.PI);
          if (mode === 'snap') r *= 1.15;
          const o = (si * NP + i) * 4;
          pts[o] = st.x[i];
          pts[o + 1] = st.y[i];
          pts[o + 2] = Math.max(0.55, r);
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
        spkR[k * 4] = 2.6 * Math.min(1, up + 0.2);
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
      const mr = Math.max(0, mound) > 0.3 ? (9 + spreadPx * 0.32) * Math.min(1, mound / 6) : 0;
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
      gl.uniform4f(U.uMound, me.x - me.nx * 6, me.y - me.ny * 6, mtx, mty);
      gl.uniform2f(U.uMoundR, mr, mr * 0.45);
      gl.uniform1f(U.uLean, lean);
      gl.uniform1f(U.uAcidMode, onDarkRef.current ? 1.0 : 0.0);

      const pad = 34;
      const x0 = Math.max(0, minX - pad);
      const x1 = Math.min(w, maxX + pad);
      const y0 = Math.max(0, minY - pad);
      const y1 = Math.min(h, maxY + pad + 10);
      const X = (v: number) => (v / w) * 2 - 1;
      const Y = (v: number) => 1 - (v / h) * 2;
      quadData.set([X(x0), Y(y0), X(x1), Y(y0), X(x0), Y(y1), X(x1), Y(y1)]);
      gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      const isDarkBg = onDarkRef.current;
      fx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.clearRect(0, 0, w, h);
      fx.lineCap = 'round';
      fx.lineJoin = 'round';
      if (list.length && (holding || mode === 'snap')) {
        fx.strokeStyle = isDarkBg ? 'rgba(223,255,0,0.9)' : 'rgba(6,6,8,0.9)';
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
          fx.strokeStyle = isDarkBg ? 'rgba(223,255,0,0.55)' : 'rgba(10,10,12,0.6)';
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

    const frame = (now: number) => {
      raf = visible ? requestAnimationFrame(frame) : 0;
      if (visible) draw(now);
    };
    const ro = new ResizeObserver(() => fit());
    ro.observe(stage);
    fit();
    draw(performance.now());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(stage);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      glc.removeEventListener('webglcontextlost', onContextLost);
      disposeGL();
    };
  }, [webglActive, strands, sense, reach, release]);

  const sizeClass =
    size === 'xs'
      ? 'px-3 py-1.5 text-[10px]'
      : size === 'md'
        ? 'px-5 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs'
        : 'px-3.5 py-2 text-[10px] sm:text-[11px]';

  const textColor = onDark ? 'text-[#080908]' : 'text-[#DFFF00]';
  const sharedClasses = `relative z-20 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-mono font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] ${textColor} outline-none select-none cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-[#DFFF00] ${sizeClass} ${className}`;

  const pillStyle: React.CSSProperties = {
    background: fallback
      ? onDark
        ? 'linear-gradient(180deg, #E8FF33 0%, #DFFF00 50%, #B8D900 100%)'
        : 'linear-gradient(180deg, #1c1c1e 0%, #0a0a0a 45%, #020202 100%)'
      : 'transparent',
    boxShadow: fallback
      ? onDark
        ? 'inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1.5px 0 rgba(0,0,0,0.22), 0 10px 20px -10px rgba(223,255,0,0.35)'
        : 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1.5px 0 rgba(255,255,255,0.22), 0 12px 22px -10px rgba(0,0,0,0.55)'
      : 'none',
    textShadow: onDark ? 'none' : '0 1px 1px rgba(0,0,0,0.85)',
  };

  return (
    <div
      ref={stageRef}
      style={{ touchAction: 'pan-y' }}
      className="relative inline-flex items-center justify-center"
    >
      {enableWebGL && !reduced && (
        <canvas
          ref={idleRef}
          aria-hidden="true"
          style={{
            left: -IDLE_PAD,
            top: -IDLE_PAD,
            width: `calc(100% + ${IDLE_PAD * 2}px)`,
            height: `calc(100% + ${IDLE_PAD * 2}px)`,
          }}
          className={`pointer-events-none absolute z-[9] ${
            webglActive || !idlePainted ? 'opacity-0' : disabled ? 'opacity-45' : 'opacity-100'
          }`}
        />
      )}

      {webglActive && (
        <>
          <canvas
            ref={glRef}
            aria-hidden="true"
            style={{
              left: -HALO,
              top: -HALO,
              width: `calc(100% + ${HALO * 2}px)`,
              height: `calc(100% + ${HALO * 2}px)`,
            }}
            className="pointer-events-none absolute z-10"
          />
          <canvas
            ref={fxRef}
            aria-hidden="true"
            style={{
              left: -HALO,
              top: -HALO,
              width: `calc(100% + ${HALO * 2}px)`,
              height: `calc(100% + ${HALO * 2}px)`,
            }}
            className="pointer-events-none absolute z-[25]"
          />
        </>
      )}

      {href ? (
        <motion.a
          ref={btnRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          className={sharedClasses}
          style={pillStyle}
        >
          {children}
        </motion.a>
      ) : (
        <motion.button
          ref={btnRef as React.RefObject<HTMLButtonElement>}
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-expanded={ariaExpanded}
          onClick={onClick}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          className={sharedClasses}
          style={pillStyle}
        >
          {children}
        </motion.button>
      )}
    </div>
  );
};
