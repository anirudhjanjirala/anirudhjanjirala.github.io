import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  BustRenderMode,
  ExperienceAct,
  MIND_NODES,
  MindNodeId,
  PARTICLE_STORIES,
  ProjectedNode,
} from '../types/mind';

interface KeragoSceneProps {
  act: ExperienceAct;
  introBeat: number; // 0 = face of light, 1 = dissolving to brain, 2 = sparks connecting
  storyIndex: number;
  bustMode: BustRenderMode;
  bustYawTargetDeg: number | null; // external angle preset (0, 60, 120, 180, 240, 300)
  autoSpin360: boolean;
  bustZoomClose: boolean; // false = full-body 360, true = upper portrait zoom
  activeNode: MindNodeId | null;
  onSelectNode: (id: MindNodeId) => void;
  onProjectNodes: (nodes: ProjectedNode[]) => void;
  onMeshLoaded: () => void;
  onWebGLUnsupported: () => void;
}

function createSoftGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(96,165,250,0.45)') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.24, mid);
    grad.addColorStop(0.6, 'rgba(59,130,246,0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createRayTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(128, 128);
    for (let i = 0; i < 24; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 24 + (i % 3) * 0.08);
      const grad = ctx.createLinearGradient(0, 0, 126, 0);
      grad.addColorStop(0, 'rgba(220,235,255,0.16)');
      grad.addColorStop(0.55, 'rgba(147,197,253,0.04)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(126, -14);
      ctx.lineTo(126, 14);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildStoryParticleCloud(kind: 'architecture' | 'metric' | 'opensource'): THREE.Points {
  const w = 520;
  const h = 280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  if (kind === 'architecture') {
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 48, 168, 176);
    ctx.fillStyle = '#93C5FD';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Next.js 16', 54, 34);
    ctx.strokeStyle = '#E4E4E7';
    ctx.strokeRect(58, 108, 124, 52);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '18px monospace';
    ctx.fillText('<UI />', 90, 140);

    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(204, 134);
    ctx.lineTo(316, 134);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#F4F4F5';
    ctx.lineWidth = 3;
    ctx.strokeRect(316, 48, 168, 176);
    ctx.fillStyle = '#F4F4F5';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('FastAPI', 332, 34);
    ctx.strokeStyle = '#60A5FA';
    ctx.strokeRect(334, 108, 132, 52);
    ctx.fillStyle = '#93C5FD';
    ctx.font = '16px monospace';
    ctx.fillText('Polars · SQL', 344, 140);
  } else if (kind === 'metric') {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F4F4F5';
    ctx.font = 'bold 112px sans-serif';
    ctx.fillText('40,800+', w / 2, 135);
    ctx.fillStyle = '#60A5FA';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('equities, crypto & FX live', w / 2, 198);
  } else {
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(38, 60, 136, 110);
    ctx.strokeStyle = '#F4F4F5';
    ctx.strokeRect(192, 60, 136, 110);
    ctx.strokeStyle = '#93C5FD';
    ctx.strokeRect(346, 60, 136, 110);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('RedHat', 106, 108);
    ctx.fillText('OpenVINO', 260, 108);
    ctx.fillText('Keras', 414, 108);

    ctx.fillStyle = '#60A5FA';
    ctx.font = '16px monospace';
    ctx.fillText('#390·391', 106, 142);
    ctx.fillText('#5081', 260, 142);
    ctx.fillText('#24409', 414, 142);
  }

  const pixels = ctx.getImageData(0, 0, w, h).data;
  const positions: number[] = [];
  const colors: number[] = [];
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const idx = (y * w + x) * 4;
      if (pixels[idx + 3] > 75) {
        positions.push(
          ((x / w) - 0.5) * 4.4 + (Math.random() - 0.5) * 0.025,
          -((y / h) - 0.5) * 2.35 + (Math.random() - 0.5) * 0.025,
          (Math.random() - 0.5) * 0.16,
        );
        colors.push(pixels[idx] / 255, pixels[idx + 1] / 255, pixels[idx + 2] / 255);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size: 0.044,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
}

export const KeragoScene: React.FC<KeragoSceneProps> = ({
  act,
  introBeat,
  storyIndex,
  bustMode,
  bustYawTargetDeg,
  autoSpin360,
  bustZoomClose,
  activeNode,
  onSelectNode,
  onProjectNodes,
  onMeshLoaded,
  onWebGLUnsupported,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const actRef = useRef(act);
  const beatRef = useRef(introBeat);
  const storyRef = useRef(storyIndex);
  const modeRef = useRef(bustMode);
  const autoSpinRef = useRef(autoSpin360);
  const zoomCloseRef = useRef(bustZoomClose);
  const nodeRef = useRef(activeNode);
  const onSelectRef = useRef(onSelectNode);
  const onProjectRef = useRef(onProjectNodes);
  const onLoadedRef = useRef(onMeshLoaded);
  const onUnsupportedRef = useRef(onWebGLUnsupported);
  const yawOverrideRef = useRef<{ deg: number; seq: number } | null>(null);
  const overrideSeqRef = useRef(0);

  actRef.current = act;
  beatRef.current = introBeat;
  storyRef.current = storyIndex;
  modeRef.current = bustMode;
  autoSpinRef.current = autoSpin360;
  zoomCloseRef.current = bustZoomClose;
  nodeRef.current = activeNode;
  onSelectRef.current = onSelectNode;
  onProjectRef.current = onProjectNodes;
  onLoadedRef.current = onMeshLoaded;
  onUnsupportedRef.current = onWebGLUnsupported;

  useEffect(() => {
    if (bustYawTargetDeg !== null) {
      overrideSeqRef.current += 1;
      yawOverrideRef.current = { deg: bustYawTargetDeg, seq: overrideSeqRef.current };
    }
  }, [bustYawTargetDeg]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onUnsupportedRef.current();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 4.8);

    const glowTex = createSoftGlowTexture('rgba(255,255,255,1)', 'rgba(147,197,253,0.45)');
    const blueCoreTex = createSoftGlowTexture('rgba(255,255,255,1)', 'rgba(59,130,246,0.75)');
    const rayTex = createRayTexture();

    // -----------------------------------------------------------------------
    // 1. Deep Starfield Background
    // -----------------------------------------------------------------------
    const starCount = 1500;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 9 + Math.random() * 28;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      starPos[i * 3 + 2] = r * Math.cos(p) - 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.068,
        map: glowTex,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xe4e4e7,
      }),
    );
    scene.add(starPoints);

    // -----------------------------------------------------------------------
    // 2. Act 0: Swirling Nebula Gate
    // -----------------------------------------------------------------------
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0.65, 0);
    scene.add(gateGroup);

    const nebCount = 1800;
    const nebPos = new Float32Array(nebCount * 3);
    const nebCol = new Float32Array(nebCount * 3);
    for (let i = 0; i < nebCount; i++) {
      const u = Math.pow(Math.random(), 0.72);
      const rad = 0.04 + u * 2.1;
      const arm = i % 3;
      const ang = rad * 2.5 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 1.1;
      nebPos[i * 3] = Math.cos(ang) * rad;
      nebPos[i * 3 + 1] = Math.sin(ang) * rad * 0.62 + (Math.random() - 0.5) * 0.35;
      nebPos[i * 3 + 2] = (Math.random() - 0.5) * 0.85;
      const isBlue = Math.random() < 0.38;
      nebCol[i * 3] = isBlue ? 0.38 : 0.96;
      nebCol[i * 3 + 1] = isBlue ? 0.66 : 0.96;
      nebCol[i * 3 + 2] = 1.0;
    }
    const nebGeo = new THREE.BufferGeometry();
    nebGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
    nebGeo.setAttribute('color', new THREE.BufferAttribute(nebCol, 3));
    const nebMat = new THREE.PointsMaterial({
      size: 0.06,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    gateGroup.add(new THREE.Points(nebGeo, nebMat));

    const gateCore = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: blueCoreTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    gateCore.scale.setScalar(0.95);
    gateGroup.add(gateCore);

    // -----------------------------------------------------------------------
    // 3. Full-Body 360-Degree Anirudh 3D Model (90,000 pts + 3,763 vectors)
    // -----------------------------------------------------------------------
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.02, 0);
    bodyGroup.scale.setScalar(1.36);
    scene.add(bodyGroup);

    // Diagonal volumetric god-rays behind full figure
    const raySprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: rayTex,
        color: 0xbfdbfe,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    raySprite.position.set(0, 0.55, -0.4);
    raySprite.scale.set(3.2, 3.2, 1);
    bodyGroup.add(raySprite);

    // Subtle cool-blue illuminated neural brain inside upper cranium (full-body head center y=+0.76)
    const brainPointsCount = 1400;
    const brainPos = new Float32Array(brainPointsCount * 3);
    for (let i = 0; i < brainPointsCount; i++) {
      const side = i % 2 === 0 ? -0.024 : 0.024;
      const r = Math.pow(Math.random(), 0.5) * 0.056;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      brainPos[i * 3] = side + r * Math.sin(ph) * Math.cos(th) * 0.9;
      brainPos[i * 3 + 1] = 0.77 + r * Math.sin(ph) * Math.sin(th) * 0.65;
      brainPos[i * 3 + 2] = 0.01 + r * Math.cos(ph) * 0.85;
    }
    const brainGeo = new THREE.BufferGeometry();
    brainGeo.setAttribute('position', new THREE.BufferAttribute(brainPos, 3));
    const brainMat = new THREE.PointsMaterial({
      size: 0.018,
      map: blueCoreTex,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    bodyGroup.add(new THREE.Points(brainGeo, brainMat));

    // Precision 360-degree Turntable Floor Calibration Ring beneath shoes (y = -0.90)
    const turntableRingMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ttPts: number[] = [];
    for (let i = 0; i < 64; i++) {
      const a0 = (i / 64) * Math.PI * 2;
      const a1 = ((i + 1) / 64) * Math.PI * 2;
      ttPts.push(Math.cos(a0) * 0.44, -0.9, Math.sin(a0) * 0.44);
      ttPts.push(Math.cos(a1) * 0.44, -0.9, Math.sin(a1) * 0.44);
      if (i % 8 === 0) {
        ttPts.push(Math.cos(a0) * 0.36, -0.9, Math.sin(a0) * 0.36);
        ttPts.push(Math.cos(a0) * 0.5, -0.9, Math.sin(a0) * 0.5);
      }
    }
    const ttGeo = new THREE.BufferGeometry();
    ttGeo.setAttribute('position', new THREE.Float32BufferAttribute(ttPts, 3));
    bodyGroup.add(new THREE.LineSegments(ttGeo, turntableRingMat));

    // Solo Animated 3D Brain for Intro Beat 2
    const soloBrainGroup = new THREE.Group();
    soloBrainGroup.position.set(0, 0.2, 0);
    scene.add(soloBrainGroup);
    const soloBrainCount = 3200;
    const soloPos = new Float32Array(soloBrainCount * 3);
    for (let i = 0; i < soloBrainCount; i++) {
      const side = i % 2 === 0 ? -0.22 : 0.22;
      const r = Math.pow(Math.random(), 0.45) * 0.56;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      const gyrus = 1 + Math.sin(th * 6) * Math.cos(ph * 5) * 0.08;
      soloPos[i * 3] = side + r * gyrus * Math.sin(ph) * Math.cos(th) * 0.85;
      soloPos[i * 3 + 1] = r * gyrus * Math.sin(ph) * Math.sin(th) * 0.72;
      soloPos[i * 3 + 2] = r * gyrus * Math.cos(ph) * 1.08;
    }
    const soloGeo = new THREE.BufferGeometry();
    soloGeo.setAttribute('position', new THREE.BufferAttribute(soloPos, 3));
    const soloMat = new THREE.PointsMaterial({
      size: 0.036,
      map: blueCoreTex,
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    soloBrainGroup.add(new THREE.Points(soloGeo, soloMat));

    let bodyShaderMat: THREE.ShaderMaterial | null = null;
    let vectorShaderMat: THREE.ShaderMaterial | null = null;
    const pointerNDC = new THREE.Vector2(0, 0);
    const abortCtrl = new AbortController();

    Promise.all([
      fetch('./avatar-face.bin', { signal: abortCtrl.signal }).then((r) => r.arrayBuffer()),
      fetch('./avatar-vectors.bin', { signal: abortCtrl.signal }).then((r) => r.arrayBuffer()),
    ])
      .then(([faceBuf, vecBuf]) => {
        if (abortCtrl.signal.aborted) return;

        // Unpack 90,000 points × 7 floats: [x, y, z, luma, nx, ny, nz]
        const raw = new Float32Array(faceBuf);
        const stride = 7;
        const count = Math.floor(raw.length / stride);
        const posArr = new Float32Array(count * 3);
        const normArr = new Float32Array(count * 3);
        const lumArr = new Float32Array(count);
        const seedArr = new Float32Array(count);

        for (let i = 0; i < count; i++) {
          const b = i * stride;
          posArr[i * 3] = raw[b];
          posArr[i * 3 + 1] = raw[b + 1];
          posArr[i * 3 + 2] = raw[b + 2];
          lumArr[i] = raw[b + 3];
          normArr[i * 3] = raw[b + 4];
          normArr[i * 3 + 1] = raw[b + 5];
          normArr[i * 3 + 2] = raw[b + 6];
          seedArr[i] = Math.random() * 6.283;
        }

        const bodyGeo = new THREE.BufferGeometry();
        bodyGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
        bodyGeo.setAttribute('aNormal', new THREE.BufferAttribute(normArr, 3));
        bodyGeo.setAttribute('aLum', new THREE.BufferAttribute(lumArr, 1));
        bodyGeo.setAttribute('aSeed', new THREE.BufferAttribute(seedArr, 1));

        bodyShaderMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uOpacity: { value: 0 },
            uScatter: { value: 0 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
          },
          vertexShader: /* glsl */ `
            attribute vec3 aNormal;
            attribute float aLum;
            attribute float aSeed;
            uniform float uTime;
            uniform float uScatter;
            uniform float uPixelRatio;
            varying float vLum;
            varying float vFacing;

            void main() {
              vLum = aLum;
              vec3 pos = position;

              pos.x += sin(uTime * 0.9 + aSeed) * 0.0014;
              pos.y += cos(uTime * 0.8 + aSeed) * 0.0014;

              // Beat 2 scatter upward
              pos.y += uScatter * (0.45 + fract(aSeed) * 1.4);
              pos.x += uScatter * sin(aSeed * 3.0) * 0.45;
              pos.z += uScatter * cos(aSeed * 2.0) * 0.45;

              // Compute view-space Z normal cleanly across all 360 deg yaw!
              vec3 vNorm = normalize(normalMatrix * aNormal);
              vFacing = vNorm.z;

              vec4 mv = modelViewMatrix * vec4(pos, 1.0);
              gl_Position = projectionMatrix * mv;

              gl_PointSize = (1.65 + aLum * 1.35) * uPixelRatio * (3.4 / max(0.8, -mv.z));
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uOpacity;
            varying float vLum;
            varying float vFacing;

            void main() {
              vec2 cxy = 2.0 * gl_PointCoord - 1.0;
              float r = dot(cxy, cxy);
              if (r > 1.0) discard;

              // Smooth backface fade prevents front-face seeing through 180 deg back!
              float vis = smoothstep(-0.12, 0.25, vFacing);
              if (vis < 0.01) discard;

              float disc = pow(1.0 - r, 1.85);
              vec3 col = mix(vec3(0.62, 0.76, 0.96), vec3(0.95, 0.96, 0.98), clamp(vLum * 1.1, 0.0, 1.0));
              gl_FragColor = vec4(col, disc * pow(vLum, 1.1) * vis * uOpacity);
            }
          `,
        });

        bodyGroup.add(new THREE.Points(bodyGeo, bodyShaderMat));

        // Unpack 3,763 360-degree vector contour segments × 12 floats: [x1,y1,z1, nx1,ny1,nz1, x2,y2,z2, nx2,ny2,nz2]
        const vRaw = new Float32Array(vecBuf);
        const vCount = Math.floor(vRaw.length / 6); // 2 vertices per segment, 6 floats per vertex
        const vPos = new Float32Array(vCount * 3);
        const vNorm = new Float32Array(vCount * 3);
        for (let i = 0; i < vCount; i++) {
          const b = i * 6;
          vPos[i * 3] = vRaw[b];
          vPos[i * 3 + 1] = vRaw[b + 1];
          vPos[i * 3 + 2] = vRaw[b + 2];
          vNorm[i * 3] = vRaw[b + 3];
          vNorm[i * 3 + 1] = vRaw[b + 4];
          vNorm[i * 3 + 2] = vRaw[b + 5];
        }
        const vecGeo = new THREE.BufferGeometry();
        vecGeo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
        vecGeo.setAttribute('aNormal', new THREE.BufferAttribute(vNorm, 3));

        vectorShaderMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uOpacity: { value: 0 },
          },
          vertexShader: /* glsl */ `
            attribute vec3 aNormal;
            varying float vFacing;
            void main() {
              vec3 vn = normalize(normalMatrix * aNormal);
              vFacing = vn.z;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uOpacity;
            varying float vFacing;
            void main() {
              // Front vectors glow sharp white; back-facing vectors gently recede to wireframe depth
              float vis = mix(0.10, 1.0, smoothstep(-0.15, 0.25, vFacing));
              gl_FragColor = vec4(vec3(0.94, 0.96, 1.0), vis * uOpacity);
            }
          `,
        });
        bodyGroup.add(new THREE.LineSegments(vecGeo, vectorShaderMat));

        onLoadedRef.current();
      })
      .catch(() => {
        // Silent abort
      });

    // -----------------------------------------------------------------------
    // 4. Mind Constellation Group
    // -----------------------------------------------------------------------
    const mindGroup = new THREE.Group();
    scene.add(mindGroup);

    const nodeVisuals: {
      id: MindNodeId;
      group: THREE.Group;
      ring1: THREE.Mesh;
      ring2: THREE.Mesh;
      cage: THREE.LineSegments;
      hit: THREE.Mesh;
    }[] = [];

    MIND_NODES.forEach((meta, idx) => {
      const ng = new THREE.Group();
      ng.position.set(...meta.position);
      mindGroup.add(ng);

      const isCenter = meta.id === 'portrait';
      const starCore = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: blueCoreTex,
          color: 0xffffff,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      starCore.scale.setScalar(isCenter ? 1.05 : 0.65);
      ng.add(starCore);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(isCenter ? 0.55 : 0.42, 0.0035, 8, 64),
        new THREE.MeshBasicMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
        }),
      );
      ring1.rotation.set(Math.PI * 0.36 + idx * 0.35, idx * 0.45, 0.2);
      ng.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(isCenter ? 0.78 : 0.56, 0.0025, 8, 64),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0.28,
          blending: THREE.AdditiveBlending,
        }),
      );
      ring2.rotation.set(-Math.PI * 0.28 + idx * 0.25, idx * 0.6, 0.5);
      ng.add(ring2);

      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(isCenter ? 0.34 : 0.26, 0)),
        new THREE.LineBasicMaterial({
          color: 0xe4e4e7,
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
        }),
      );
      ng.add(cage);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.58, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hit.userData.nodeId = meta.id;
      ng.add(hit);

      nodeVisuals.push({ id: meta.id, group: ng, ring1, ring2, cage, hit });
    });

    const youPos = new THREE.Vector3(-1.45, -1.35, 0.95);
    const youStar = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: blueCoreTex,
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    youStar.position.copy(youPos);
    youStar.scale.setScalar(0.68);
    mindGroup.add(youStar);

    const arcPts: number[] = [];
    const addArc = (a: THREE.Vector3, b: THREE.Vector3, curveUp: number, beads: number) => {
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y += curveUp;
      mid.z += 0.25;
      new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(beads).forEach((p) => {
        arcPts.push(p.x, p.y, p.z);
      });
    };
    const centerV = new THREE.Vector3(...MIND_NODES[0].position);
    addArc(youPos, centerV, -0.32, 42);
    MIND_NODES.slice(1).forEach((m, i) => {
      addArc(centerV, new THREE.Vector3(...m.position), (i % 2 === 0 ? 1 : -1) * 0.45, 48);
    });
    addArc(new THREE.Vector3(...MIND_NODES[1].position), new THREE.Vector3(...MIND_NODES[2].position), 0.7, 54);
    addArc(new THREE.Vector3(...MIND_NODES[3].position), new THREE.Vector3(...MIND_NODES[4].position), -0.65, 54);

    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcPts, 3));
    const arcMat = new THREE.PointsMaterial({
      size: 0.055,
      map: blueCoreTex,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    mindGroup.add(new THREE.Points(arcGeo, arcMat));

    // -----------------------------------------------------------------------
    // 5. Particle Stories
    // -----------------------------------------------------------------------
    const storyGroup = new THREE.Group();
    scene.add(storyGroup);
    const storyClouds = {
      architecture: buildStoryParticleCloud('architecture'),
      metric: buildStoryParticleCloud('metric'),
      opensource: buildStoryParticleCloud('opensource'),
    };
    storyClouds.architecture.visible = false;
    storyClouds.metric.visible = false;
    storyClouds.opensource.visible = false;
    storyGroup.add(storyClouds.architecture, storyClouds.metric, storyClouds.opensource);

    // -----------------------------------------------------------------------
    // 6. Unlocked Continuous 360-Degree Drag Orbit + Click Raycasting
    // -----------------------------------------------------------------------
    let isDown = false;
    let dragDist = 0;
    let lastX = 0;
    let lastY = 0;
    let yaw = 0;
    let pitch = 0;
    let targetYaw = 0.25; // Start at flattering subtle angle showing real 3D form
    let targetPitch = 0;
    let lastAppliedOverrideSeq = 0;

    const raycaster = new THREE.Raycaster();
    const clickTargets = nodeVisuals.map((n) => n.hit);

    const onDown = (e: PointerEvent) => {
      isDown = true;
      dragDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setDragging(true);
    };

    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1),
      );
      if (isDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragDist += Math.hypot(dx, dy);
        lastX = e.clientX;
        lastY = e.clientY;

        // Completely UNLOCKED full 360° yaw rotation!
        targetYaw += dx * 0.0085;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -0.35, 0.35);
      }
    };

    const onUp = (e: PointerEvent) => {
      isDown = false;
      setDragging(false);
      if (dragDist < 6 && actRef.current === 'mind') {
        const rect = renderer.domElement.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const hits = raycaster.intersectObjects(clickTargets, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as MindNodeId | undefined;
          if (hitId) onSelectRef.current(hitId);
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // -----------------------------------------------------------------------
    // 7. 60fps Render Loop
    // -----------------------------------------------------------------------
    const clock = new THREE.Clock();
    const camPosTgt = new THREE.Vector3(0, 0.25, 4.8);
    const camLookCur = new THREE.Vector3(0, 0.2, 0);
    const camLookTgt = new THREE.Vector3(0, 0.2, 0);
    const projVec = new THREE.Vector3();

    let gateAlpha = 1;
    let bodyAlpha = 0;
    let scatterAmt = 0;
    let soloBrainAlpha = 0;
    let mindAlpha = 0;
    let lastProjTime = 0;
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const curAct = actRef.current;
      const curBeat = beatRef.current;
      const curStory = storyRef.current;
      const curMode = modeRef.current;
      const curNode = nodeRef.current;
      const isNarrow = camera.aspect < 0.85;

      // Apply preset 360 degree jump cleanly via shortest angular path!
      if (yawOverrideRef.current && yawOverrideRef.current.seq !== lastAppliedOverrideSeq) {
        lastAppliedOverrideSeq = yawOverrideRef.current.seq;
        // Turnaround sheet angles: 0=Front, 60=turn -48, 120=-90, 180=pi, 240=+90, 300=+48
        const deg = yawOverrideRef.current.deg;
        const mapDegToRad =
          deg === 0
            ? 0
            : deg === 60
            ? (48 * Math.PI) / 180
            : deg === 120
            ? (90 * Math.PI) / 180
            : deg === 180
            ? Math.PI
            : deg === 240
            ? (-90 * Math.PI) / 180
            : (-48 * Math.PI) / 180;
        // Keep angle contiguous relative to current targetYaw
        const twoPi = Math.PI * 2;
        const delta = ((((mapDegToRad - targetYaw) % twoPi) + Math.PI * 3) % twoPi) - Math.PI;
        targetYaw += delta;
      }

      const wantGate = curAct === 'gate' ? 1 : 0;
      const showFullBody =
        (curAct === 'intro' && curBeat === 0) ||
        (curAct === 'mind' && curNode === 'portrait') ||
        (curAct === 'story' && PARTICLE_STORIES[curStory]?.kind === 'vectors');
      const wantBody = showFullBody ? 1 : 0;
      const wantScatter = curAct === 'intro' && curBeat === 1 ? 1 : 0;
      const wantSoloBrain = curAct === 'intro' && curBeat === 1 ? 1 : 0;
      const wantMind = curAct === 'mind' || (curAct === 'intro' && curBeat === 2) ? 1 : 0;

      gateAlpha += (wantGate - gateAlpha) * Math.min(1, dt * 4.5);
      bodyAlpha += (wantBody - bodyAlpha) * Math.min(1, dt * 3.8);
      scatterAmt += (wantScatter - scatterAmt) * Math.min(1, dt * 3.2);
      soloBrainAlpha += (wantSoloBrain - soloBrainAlpha) * Math.min(1, dt * 3.5);
      mindAlpha += (wantMind - mindAlpha) * Math.min(1, dt * 3.2);

      // Gate Nebula
      gateGroup.visible = gateAlpha > 0.01;
      nebMat.opacity = gateAlpha * 0.92;
      (gateCore.material as THREE.SpriteMaterial).opacity = gateAlpha * 0.95;
      gateGroup.rotation.z = elapsed * 0.14;
      gateGroup.rotation.y = pointerNDC.x * 0.14;
      gateGroup.rotation.x = pointerNDC.y * 0.08;

      // Camera Choreography
      if (curAct === 'gate') {
        camPosTgt.set(pointerNDC.x * 0.16, 0.25 + pointerNDC.y * 0.1, isNarrow ? 5.6 : 4.7);
        camLookTgt.set(0, 0.28, 0);
      } else if (curAct === 'intro' && curBeat === 0) {
        camPosTgt.set(pointerNDC.x * 0.2, 0.05 + pointerNDC.y * 0.08, isNarrow ? 4.8 : 3.75);
        camLookTgt.set(0, 0.0, 0);
      } else if (curAct === 'intro' && curBeat === 1) {
        camPosTgt.set(pointerNDC.x * 0.25, 0.2 + pointerNDC.y * 0.15, isNarrow ? 4.4 : 3.25);
        camLookTgt.set(0, 0.2, 0);
      } else if (curAct === 'story') {
        const sk = PARTICLE_STORIES[curStory]?.kind;
        if (sk === 'vectors') {
          camPosTgt.set(pointerNDC.x * 0.22, 0.02, isNarrow ? 4.8 : 3.75);
          camLookTgt.set(0, 0.0, 0);
        } else {
          camPosTgt.set(pointerNDC.x * 0.25, 0.05 + pointerNDC.y * 0.12, isNarrow ? 6.8 : 4.8);
          camLookTgt.set(0, 0, 0);
        }
      } else if (curAct === 'mind' && curNode) {
        const meta = MIND_NODES.find((n) => n.id === curNode);
        if (meta) {
          if (curNode === 'portrait' && zoomCloseRef.current) {
            // Optional close-up upper chest & head inspection zoom!
            if (isNarrow) {
              camPosTgt.set(pointerNDC.x * 0.15, 0.56, 2.35);
              camLookTgt.set(0, 0.45, 0);
            } else {
              camPosTgt.set(0.45 + pointerNDC.x * 0.15, 0.72, 1.85);
              camLookTgt.set(0.32, 0.65, 0);
            }
          } else if (isNarrow) {
            camPosTgt.set(
              meta.position[0] + pointerNDC.x * 0.15,
              meta.position[1] - (curNode === 'portrait' ? 0.52 : 0.55),
              curNode === 'portrait' ? 4.65 : 3.85,
            );
            camLookTgt.set(meta.position[0], meta.position[1] - 0.55, meta.position[2]);
          } else {
            camPosTgt.set(
              meta.focusCameraPos[0] + pointerNDC.x * 0.18,
              meta.focusCameraPos[1] + pointerNDC.y * 0.1,
              meta.focusCameraPos[2],
            );
            camLookTgt.set(...meta.focusLookAt);
          }
        }
      } else {
        camPosTgt.set(pointerNDC.x * 0.45, 0.12 + pointerNDC.y * 0.22, isNarrow ? 8.0 : 5.75);
        camLookTgt.set(0, -0.05, -0.2);
      }

      camera.position.lerp(camPosTgt, Math.min(1, dt * 3.4));
      camLookCur.lerp(camLookTgt, Math.min(1, dt * 3.6));
      camera.lookAt(camLookCur);

      // Continuous 360-deg Turntable Spin (in intro Beat 0, Story 0, or when Auto 360 is toggled on!)
      const shouldAutoSpin =
        !isDown &&
        ((curAct === 'intro' && curBeat === 0) ||
          (curAct === 'story' && PARTICLE_STORIES[curStory]?.kind === 'vectors') ||
          (curAct === 'mind' && curNode === 'portrait' && autoSpinRef.current));
      if (shouldAutoSpin) {
        targetYaw += dt * (curAct === 'intro' ? 0.48 : 0.62);
      }

      yaw += (targetYaw - yaw) * Math.min(1, dt * 7);
      pitch += (targetPitch - pitch) * Math.min(1, dt * 6);

      bodyGroup.rotation.y = yaw + pointerNDC.x * 0.06;
      bodyGroup.rotation.x = pitch - pointerNDC.y * 0.03;
      bodyGroup.visible = bodyAlpha > 0.01 || scatterAmt > 0.01;

      const isVectorView =
        (curAct === 'story' && PARTICLE_STORIES[curStory]?.kind === 'vectors') ||
        (curAct === 'mind' && curNode === 'portrait' && curMode === 'vector');
      const isHybridView = curAct === 'mind' && curNode === 'portrait' && curMode === 'hybrid';

      if (bodyShaderMat) {
        bodyShaderMat.uniforms.uTime.value = elapsed;
        bodyShaderMat.uniforms.uScatter.value = scatterAmt;
        const targetP = isVectorView ? 0.22 : isHybridView ? 0.56 : 0.68;
        bodyShaderMat.uniforms.uOpacity.value = Math.max(bodyAlpha * targetP, scatterAmt * 0.35);
      }
      if (vectorShaderMat) {
        vectorShaderMat.uniforms.uOpacity.value =
          bodyAlpha * (isVectorView ? 0.9 : isHybridView ? 0.44 : 0.03);
      }

      brainMat.opacity = bodyAlpha * (isVectorView ? 0.3 : 0.62);
      turntableRingMat.opacity = bodyAlpha * (isVectorView ? 0.42 : 0.28);
      (raySprite.material as THREE.SpriteMaterial).opacity = bodyAlpha * 0.52;
      raySprite.rotation.z = elapsed * 0.05;

      // Solo Brain
      soloBrainGroup.visible = soloBrainAlpha > 0.01;
      soloMat.opacity = soloBrainAlpha * 0.85;
      soloBrainGroup.rotation.y = elapsed * 0.32 + pointerNDC.x * 0.2;

      // Mind Constellation
      mindGroup.visible = mindAlpha > 0.01;
      mindGroup.rotation.y = curNode === 'portrait' ? 0 : yaw * 0.35;
      mindGroup.rotation.x = pitch * 0.2;
      arcMat.opacity = mindAlpha * 0.82;

      nodeVisuals.forEach((nv, idx) => {
        const hideCenterStar = nv.id === 'portrait' && bodyAlpha > 0.4;
        const opacityMul = hideCenterStar ? 0.1 : 1.0;
        nv.ring1.rotation.z = elapsed * 0.25 + idx;
        nv.ring2.rotation.z = -elapsed * 0.32 + idx;
        nv.cage.rotation.y = elapsed * 0.3 + idx;
        nv.cage.rotation.x = elapsed * 0.18 + idx;
        (nv.ring1.material as THREE.MeshBasicMaterial).opacity = mindAlpha * 0.48 * opacityMul;
        (nv.ring2.material as THREE.MeshBasicMaterial).opacity = mindAlpha * 0.3 * opacityMul;
        (nv.cage.material as THREE.LineBasicMaterial).opacity = mindAlpha * 0.4 * opacityMul;
      });

      const sk = curAct === 'story' ? PARTICLE_STORIES[curStory]?.kind : null;
      storyClouds.architecture.visible = sk === 'architecture';
      storyClouds.metric.visible = sk === 'metric';
      storyClouds.opensource.visible = sk === 'opensource';
      storyGroup.rotation.y = pointerNDC.x * 0.14;
      storyGroup.rotation.x = -pointerNDC.y * 0.08;

      starPoints.rotation.y = elapsed * 0.01;
      renderer.render(scene, camera);

      if (curAct === 'mind' && elapsed - lastProjTime > 0.032) {
        lastProjTime = elapsed;
        const w = renderer.domElement.clientWidth;
        const h = renderer.domElement.clientHeight;
        const list: ProjectedNode[] = MIND_NODES.map((m) => {
          const wp = new THREE.Vector3(...m.position).applyMatrix4(mindGroup.matrixWorld);
          projVec.copy(wp).project(camera);
          return {
            id: m.id,
            label: m.label,
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            visible: projVec.z < 1 && projVec.z > -1,
          };
        });
        const yw = youPos.clone().applyMatrix4(mindGroup.matrixWorld);
        projVec.copy(yw).project(camera);
        list.push({
          id: 'you',
          label: 'You',
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          visible: projVec.z < 1 && projVec.z > -1,
        });
        onProjectRef.current(list);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(raf);
      abortCtrl.abort();
      domEl.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 360-Degree Full-Body 3D WebGL Canvas"
      className={`fixed inset-0 z-0 select-none touch-none ${
        dragging ? 'cursor-grabbing' : act !== 'gate' ? 'cursor-grab' : 'cursor-default'
      }`}
    />
  );
};
