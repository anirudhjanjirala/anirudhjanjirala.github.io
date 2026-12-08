import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SymbioteCanvasProps {
  activeSectionIndex: number;
  scrollVelocityRef: React.MutableRefObject<number>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const VERT_SHADER = /* glsl */ `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseSpeed;
  uniform float uScroll;
  uniform float uScrollVel;
  uniform float uSection;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 st = (vUv - 0.5) * aspect;
    vec2 mouse = (uMouse - 0.5) * aspect;

    // Stretch coordinate field dynamically along vertical scroll velocity
    float stretch = clamp(uScrollVel * 0.16, -0.35, 0.35);
    st.y *= 1.0 - abs(stretch) * 0.45;
    st.y += uScroll * 0.35;

    // Cursor gravitational tendril pull
    vec2 toMouse = mouse - st;
    float mDist = length(toMouse);
    float pull = smoothstep(0.65, 0.0, mDist) * (0.24 + clamp(uMouseSpeed * 0.35, 0.0, 0.35));
    vec2 warpedSt = st + toMouse * pull;

    // Biomorphic domain warping driven by active section DNA
    float t = uTime * (0.14 + uSection * 0.012);
    vec2 q = vec2(
      fbm(warpedSt * 1.45 + vec2(t * 0.8, -t * 0.4)),
      fbm(warpedSt * 1.45 + vec2(-t * 0.5, t * 0.9) + 4.2)
    );

    float flowScale = mix(1.85, 2.55, sin(uSection * 0.9) * 0.5 + 0.5);
    vec2 r = vec2(
      fbm(warpedSt * flowScale + 2.4 * q + vec2(t * 0.45, stretch)),
      fbm(warpedSt * flowScale + 2.2 * q - vec2(t * 0.35, -t * 0.6))
    );

    float field = fbm(warpedSt * 1.65 + r * 2.1);

    // Hero awakening & Exit singularity cohesive central organism core
    float distCenter = length(st - vec2(0.0, sin(uTime * 0.4) * 0.04));
    float centerMass = smoothstep(0.62, 0.08, distCenter);
    float singularityMask = mix(centerMass, 0.42, clamp(abs(uSection - 0.5) * 0.35, 0.0, 1.0));
    if (uSection > 5.2) {
      singularityMask = smoothstep(0.58, 0.05, distCenter) * 1.1;
    }

    float organism = clamp(field * 0.78 + singularityMask * 0.45 + smoothstep(0.28, 0.0, mDist) * 0.28, 0.0, 1.0);

    // Liquid ink specular surface derivative for crisp metallic charcoal tendrils
    float edgeBand = smoothstep(0.42, 0.56, organism) - smoothstep(0.56, 0.74, organism);
    float ridge = smoothstep(0.52, 0.78, field * organism);

    vec3 abyss = vec3(0.0196, 0.0196, 0.0275); // #050507
    vec3 charcoal = vec3(0.055, 0.058, 0.075);
    vec3 silver = vec3(0.45, 0.47, 0.52);
    vec3 violet = vec3(0.545, 0.361, 0.965);   // #8B5CF6

    vec3 col = abyss;
    col = mix(col, charcoal, smoothstep(0.35, 0.68, organism));
    col += silver * ridge * 0.22;
    col += violet * edgeBand * (0.28 + pull * 0.45);

    // Subtle organic grain to prevent gradient banding
    float grain = (hash(vUv * uResolution + fract(uTime)) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SymbioteCanvas: React.FC<SymbioteCanvasProps> = ({
  activeSectionIndex,
  scrollVelocityRef,
  scrollProgressRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(activeSectionIndex);
  sectionRef.current = activeSectionIndex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPosition');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uResolution');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uMouseSpeed = gl.getUniformLocation(prog, 'uMouseSpeed');
    const uScroll = gl.getUniformLocation(prog, 'uScroll');
    const uScrollVel = gl.getUniformLocation(prog, 'uScrollVel');
    const uSection = gl.getUniformLocation(prog, 'uSection');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = 0.5;
    let my = 0.5;
    let targetMx = 0.5;
    let targetMy = 0.5;
    let mouseSpeed = 0;
    let smoothSection = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - e.clientY / Math.max(1, window.innerHeight);
      mouseSpeed = Math.min(1.0, Math.hypot(nx - targetMx, ny - targetMy) * 14.0);
      targetMx = nx;
      targetMy = ny;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const t = (now - startTime) * 0.001;
      mx += (targetMx - mx) * 0.075;
      my += (targetMy - my) * 0.075;
      mouseSpeed *= 0.92;
      smoothSection += (sectionRef.current - smoothSection) * 0.04;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uMouseSpeed, mouseSpeed);
      gl.uniform1f(uScroll, scrollProgressRef.current);
      gl.uniform1f(uScrollVel, scrollVelocityRef.current);
      gl.uniform1f(uSection, smoothSection);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion, scrollProgressRef, scrollVelocityRef]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.12),#050507_65%)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
};
