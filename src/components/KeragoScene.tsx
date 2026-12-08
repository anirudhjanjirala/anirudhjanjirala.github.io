import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  BustRenderMode,
  ExperienceAct,
  MIND_NODES,
  MindNodeId,
  ProjectedNode,
} from '../types/mind';

interface AvatarMeshPayload {
  meta: {
    sourceAspect: number;
    vectorSegments: number;
    wireSegments: number;
    particles: number;
  };
  vectorLines: number[];
  lineWeights: number[];
  wireLines: number[];
  particles: number[];
  particleLum: number[];
  particleKind: number[];
}

interface KeragoSceneProps {
  act: ExperienceAct;
  bustMode: BustRenderMode;
  activeNode: MindNodeId | null;
  onSelectNode: (id: MindNodeId) => void;
  onProjectNodes: (nodes: ProjectedNode[]) => void;
  onMeshLoaded: () => void;
  onWebGLUnsupported: () => void;
}

function createGlowTexture(innerColor = 'rgba(255,255,255,1)', midColor = 'rgba(147,197,253,0.42)') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.22, midColor);
    grad.addColorStop(0.6, 'rgba(96,165,250,0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const KeragoScene: React.FC<KeragoSceneProps> = ({
  act,
  bustMode,
  activeNode,
  onSelectNode,
  onProjectNodes,
  onMeshLoaded,
  onWebGLUnsupported,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  // Sync latest React props into mutable refs for the 60fps animation loop
  const actRef = useRef<ExperienceAct>(act);
  const modeRef = useRef<BustRenderMode>(bustMode);
  const activeNodeRef = useRef<MindNodeId | null>(activeNode);
  const onSelectRef = useRef(onSelectNode);
  const onProjectRef = useRef(onProjectNodes);
  const onLoadedRef = useRef(onMeshLoaded);
  const onUnsupportedRef = useRef(onWebGLUnsupported);

  actRef.current = act;
  modeRef.current = bustMode;
  activeNodeRef.current = activeNode;
  onSelectRef.current = onSelectNode;
  onProjectRef.current = onProjectNodes;
  onLoadedRef.current = onMeshLoaded;
  onUnsupportedRef.current = onWebGLUnsupported;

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
    scene.fog = new THREE.FogExp2(0x000000, 0.048);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.2);

    const glowTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(180,212,255,0.45)');
    const coreTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(96,165,250,0.62)');

    // -----------------------------------------------------------------------
    // 1. Deep Starfield Background
    // -----------------------------------------------------------------------
    const starCount = 1400;
    const starPos = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      const r = 8 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi) - 4;
      starSizes[i] = 0.03 + Math.random() * 0.08;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.075,
      map: glowTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xe4e4e7,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // -----------------------------------------------------------------------
    // 2. Gate Act Swirling Nebula (shown on Act 0: "Step inside my mind.")
    // -----------------------------------------------------------------------
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0.72, 0);
    scene.add(gateGroup);

    const nebulaCount = 1600;
    const nebPos = new Float32Array(nebulaCount * 3);
    const nebColor = new Float32Array(nebulaCount * 3);
    for (let i = 0; i < nebulaCount; i++) {
      const u = Math.pow(Math.random(), 0.72);
      const radius = 0.05 + u * 2.15;
      const arm = i % 3;
      const angle = radius * 2.45 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 1.1;
      const tilt = (Math.random() - 0.5) * 0.42 * (1 - u * 0.4);
      nebPos[i * 3] = Math.cos(angle) * radius;
      nebPos[i * 3 + 1] = Math.sin(angle) * radius * 0.62 + tilt;
      nebPos[i * 3 + 2] = (Math.random() - 0.5) * 0.9;

      const isBlue = Math.random() < 0.34;
      nebColor[i * 3] = isBlue ? 0.42 : 0.96;
      nebColor[i * 3 + 1] = isBlue ? 0.68 : 0.96;
      nebColor[i * 3 + 2] = isBlue ? 1.0 : 0.98;
    }
    const nebGeo = new THREE.BufferGeometry();
    nebGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
    nebGeo.setAttribute('color', new THREE.BufferAttribute(nebColor, 3));
    const nebMat = new THREE.PointsMaterial({
      size: 0.065,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nebPoints = new THREE.Points(nebGeo, nebMat);
    gateGroup.add(nebPoints);

    const gateCoreSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    gateCoreSprite.scale.set(0.95, 0.95, 1);
    gateGroup.add(gateCoreSprite);

    // -----------------------------------------------------------------------
    // 3. Anirudh 3D Vector + Light Bust Group (loaded from avatar-vector-mesh.json)
    // -----------------------------------------------------------------------
    const bustGroup = new THREE.Group();
    bustGroup.position.set(0, 0.05, 0);
    bustGroup.scale.setScalar(1.22);
    scene.add(bustGroup);

    // Inner Cranial Neural Brain Cluster (Kerago signature cool-blue brain inside head)
    const brainCount = 340;
    const brainPos = new Float32Array(brainCount * 3);
    for (let i = 0; i < brainCount; i++) {
      const r = Math.pow(Math.random(), 0.5) * 0.21;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      brainPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      brainPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.85 + 0.54;
      brainPos[i * 3 + 2] = r * Math.cos(p) * 0.88 + 0.14;
    }
    const brainGeo = new THREE.BufferGeometry();
    brainGeo.setAttribute('position', new THREE.BufferAttribute(brainPos, 3));
    const brainMat = new THREE.PointsMaterial({
      size: 0.048,
      map: coreTex,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const brainPoints = new THREE.Points(brainGeo, brainMat);
    bustGroup.add(brainPoints);

    const brainHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreTex,
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    brainHalo.position.set(0, 0.54, 0.12);
    brainHalo.scale.set(1.15, 1.15, 1);
    bustGroup.add(brainHalo);

    // Subtle volumetric head backlight ring
    const headRingGeo = new THREE.TorusGeometry(0.38, 0.0028, 8, 64);
    const headRingMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const headRing = new THREE.Mesh(headRingGeo, headRingMat);
    headRing.position.set(0, 0.54, 0.12);
    headRing.rotation.set(Math.PI * 0.36, 0.2, 0);
    bustGroup.add(headRing);

    let contourMat: THREE.LineBasicMaterial | null = null;
    let wireMat: THREE.LineBasicMaterial | null = null;
    let bustShaderMat: THREE.ShaderMaterial | null = null;

    const pointerNDC = new THREE.Vector2(0, 0);
    const abortController = new AbortController();

    fetch('./avatar-vector-mesh.json', { signal: abortController.signal })
      .then((res) => res.json())
      .then((data: AvatarMeshPayload) => {
        if (abortController.signal.aborted) return;

        // Layer A: Crisp Glowing Vector Contour Polylines
        const contourGeo = new THREE.BufferGeometry();
        contourGeo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(data.vectorLines, 3),
        );
        const contourColors = new Float32Array(data.lineWeights.length * 3);
        for (let i = 0; i < data.lineWeights.length; i++) {
          const w = data.lineWeights[i];
          // Bright zinc-white face lines; crisp cool-silver hoodie folds
          contourColors[i * 3] = w > 0.9 ? 0.98 : 0.78;
          contourColors[i * 3 + 1] = w > 0.9 ? 0.98 : 0.85;
          contourColors[i * 3 + 2] = w > 0.9 ? 1.0 : 0.96;
        }
        contourGeo.setAttribute('color', new THREE.BufferAttribute(contourColors, 3));
        contourMat = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.86,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const contourMesh = new THREE.LineSegments(contourGeo, contourMat);
        bustGroup.add(contourMesh);

        // Layer B: Low-Poly Delaunay Vector Wireframe
        const wireGeo = new THREE.BufferGeometry();
        wireGeo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(data.wireLines, 3),
        );
        wireMat = new THREE.LineBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
        bustGroup.add(wireMesh);

        // Layer C: Custom GLSL Stardust Particle Point Cloud
        const pCount = data.particles.length / 3;
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.Float32BufferAttribute(data.particles, 3));
        pGeo.setAttribute('aLum', new THREE.Float32BufferAttribute(data.particleLum, 1));
        pGeo.setAttribute('aKind', new THREE.Float32BufferAttribute(data.particleKind, 1));

        const seeds = new Float32Array(pCount);
        for (let i = 0; i < pCount; i++) seeds[i] = Math.random() * 6.283;
        pGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));

        bustShaderMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uOpacity: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
          },
          vertexShader: /* glsl */ `
            attribute float aLum;
            attribute float aKind;
            attribute float aSeed;
            uniform float uTime;
            uniform vec2 uMouse;
            uniform float uPixelRatio;
            varying float vLum;
            varying float vKind;

            void main() {
              vLum = aLum;
              vKind = aKind;
              vec3 pos = position;

              // Organic micro-breathing motion
              float breathe = sin(uTime * 1.4 + aSeed + pos.y * 2.6) * 0.006;
              pos.x += breathe;
              pos.z += cos(uTime * 1.1 + aSeed) * 0.008;

              // Interactive cursor ripple on frontal surface
              vec2 delta = pos.xy - uMouse * vec2(0.95, 1.15);
              float dist = length(delta);
              float influence = smoothstep(0.45, 0.0, dist);
              pos.xy += normalize(delta + vec2(0.0001)) * influence * 0.045;
              pos.z += influence * 0.09;

              vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
              gl_Position = projectionMatrix * mvPos;

              float baseSize = aKind > 1.5 ? 8.5 : (aKind > 0.5 ? 11.5 : 9.2);
              gl_PointSize = (baseSize + aLum * 5.0) * uPixelRatio / max(0.8, -mvPos.z);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uOpacity;
            varying float vLum;
            varying float vKind;

            void main() {
              vec2 cxy = 2.0 * gl_PointCoord - 1.0;
              float r = dot(cxy, cxy);
              if (r > 1.0) discard;

              float radial = pow(1.0 - r, 2.2);
              vec3 offWhite = vec3(0.96, 0.96, 0.97);
              vec3 coolBlue = vec3(0.42, 0.70, 1.0);
              vec3 tint = vKind > 1.5 ? coolBlue : mix(coolBlue * 0.85, offWhite, clamp(vLum * 1.15, 0.0, 1.0));
              float alpha = radial * vLum * uOpacity * (vKind > 1.5 ? 0.45 : 0.88);
              gl_FragColor = vec4(tint, alpha);
            }
          `,
        });

        const bustPoints = new THREE.Points(pGeo, bustShaderMat);
        bustGroup.add(bustPoints);
        onLoadedRef.current();
      })
      .catch(() => {
        // Silent abort on unmount
      });

    // -----------------------------------------------------------------------
    // 4. Mind Constellation Group (5 Geodesic Star-Nodes + Dotted Filaments)
    // -----------------------------------------------------------------------
    const mindGroup = new THREE.Group();
    scene.add(mindGroup);

    const nodeMeshes: {
      id: MindNodeId;
      group: THREE.Group;
      outer: THREE.LineSegments;
      inner: THREE.LineSegments;
      ring: THREE.Mesh;
      hitSphere: THREE.Mesh;
    }[] = [];

    MIND_NODES.forEach((meta, idx) => {
      const ng = new THREE.Group();
      ng.position.set(...meta.position);
      mindGroup.add(ng);

      // Node 01 overlaps Anirudh Bust softly at origin when zoomed out
      const isCenter = meta.id === 'portrait';
      const outerScale = isCenter ? 0.24 : 0.36;

      const outerGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(outerScale, 0));
      const outer = new THREE.LineSegments(
        outerGeo,
        new THREE.LineBasicMaterial({
          color: 0xf4f4f5,
          transparent: true,
          opacity: isCenter ? 0.28 : 0.58,
          blending: THREE.AdditiveBlending,
        }),
      );
      ng.add(outer);

      const innerGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(outerScale * 0.58, 0));
      const inner = new THREE.LineSegments(
        innerGeo,
        new THREE.LineBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: isCenter ? 0.32 : 0.72,
          blending: THREE.AdditiveBlending,
        }),
      );
      ng.add(inner);

      const coreSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: coreTex,
          color: 0xffffff,
          transparent: true,
          opacity: isCenter ? 0.28 : 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      coreSprite.scale.setScalar(isCenter ? 0.35 : 0.72);
      ng.add(coreSprite);

      const ringGeo = new THREE.TorusGeometry(outerScale * 1.48, 0.004, 8, 48);
      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: isCenter ? 0.14 : 0.34,
          blending: THREE.AdditiveBlending,
        }),
      );
      ring.rotation.set(Math.PI * 0.35 + idx * 0.4, idx * 0.5, 0);
      ng.add(ring);

      const hitSphere = new THREE.Mesh(
        new THREE.SphereGeometry(outerScale * 1.7, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitSphere.userData.nodeId = meta.id;
      ng.add(hitSphere);

      nodeMeshes.push({ id: meta.id, group: ng, outer, inner, ring, hitSphere });
    });

    // Curved dotted filaments connecting constellation nodes (matching Kerago screenshot)
    const connections: [number, number][] = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ];
    const filamentPts: number[] = [];
    connections.forEach(([aIdx, bIdx], cIdx) => {
      const a = new THREE.Vector3(...MIND_NODES[aIdx].position);
      const b = new THREE.Vector3(...MIND_NODES[bIdx].position);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y += (cIdx % 2 === 0 ? 1 : -1) * 0.42;
      mid.z -= 0.45;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const sampled = curve.getPoints(34);
      sampled.forEach((pt) => {
        filamentPts.push(pt.x, pt.y, pt.z);
      });
    });

    const filamentGeo = new THREE.BufferGeometry();
    filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentPts, 3));
    const filamentMat = new THREE.PointsMaterial({
      size: 0.052,
      map: glowTex,
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const filamentPoints = new THREE.Points(filamentGeo, filamentMat);
    mindGroup.add(filamentPoints);

    // -----------------------------------------------------------------------
    // 5. Pointer Orbit & Raycasting Interaction
    // -----------------------------------------------------------------------
    let isPointerDown = false;
    let movedDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;

    const raycaster = new THREE.Raycaster();
    const clickTargets = nodeMeshes.map((n) => n.hitSphere);

    const handlePointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      movedDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setDragging(true);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNDC.set(nx, ny);

      if (isPointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        movedDistance += Math.hypot(dx, dy);
        lastX = e.clientX;
        lastY = e.clientY;

        targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.0065, -1.08, 1.08);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0045, -0.45, 0.45);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      setDragging(false);
      // Treat tiny click as 3D node selection in Mind act
      if (movedDistance < 6 && actRef.current === 'mind') {
        const rect = renderer.domElement.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const hits = raycaster.intersectObjects(clickTargets, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as MindNodeId | undefined;
          if (hitId) {
            onSelectRef.current(hitId);
          }
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // -----------------------------------------------------------------------
    // 6. 60fps Animation Loop
    // -----------------------------------------------------------------------
    const clock = new THREE.Clock();
    const camPosTarget = new THREE.Vector3(0, 0.25, 5.2);
    const camLookCurrent = new THREE.Vector3(0, 0.2, 0);
    const camLookTarget = new THREE.Vector3(0, 0.2, 0);
    const projVec = new THREE.Vector3();

    let gateOpacity = 1;
    let bustAlpha = 0;
    let mindAlpha = 0;
    let lastProjectEmit = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const curAct = actRef.current;
      const curMode = modeRef.current;
      const curNode = activeNodeRef.current;
      const isNarrow = camera.aspect < 0.85;

      // Smooth fade weights per act
      const targetGate = curAct === 'gate' ? 1 : 0;
      const showBustFull = curAct === 'portrait' || (curAct === 'mind' && curNode === 'portrait');
      const showBustGhost = curAct === 'mind' && curNode !== 'portrait';
      const targetBust = showBustFull ? 1 : showBustGhost ? 0.34 : 0;
      const targetMind = curAct === 'mind' ? 1 : 0;

      gateOpacity += (targetGate - gateOpacity) * Math.min(1, dt * 4.2);
      bustAlpha += (targetBust - bustAlpha) * Math.min(1, dt * 4.0);
      mindAlpha += (targetMind - mindAlpha) * Math.min(1, dt * 3.5);

      // Update Gate Nebula
      gateGroup.visible = gateOpacity > 0.01;
      nebMat.opacity = gateOpacity * 0.92;
      (gateCoreSprite.material as THREE.SpriteMaterial).opacity = gateOpacity * 0.95;
      gateGroup.rotation.z = elapsed * 0.14;
      gateGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.08 + pointerNDC.y * 0.06;
      gateGroup.rotation.y = pointerNDC.x * 0.12;

      // Determine Camera Targets
      if (curAct === 'gate') {
        camPosTarget.set(pointerNDC.x * 0.18, 0.25 + pointerNDC.y * 0.12, isNarrow ? 5.6 : 4.8);
        camLookTarget.set(0, 0.25, 0);
      } else if (showBustFull) {
        // Offset slightly left on desktop when drawer is open on Portrait node
        const drawerShiftX = curAct === 'mind' && curNode === 'portrait' && !isNarrow ? 0.65 : 0;
        camPosTarget.set(
          pointerNDC.x * 0.24 + drawerShiftX,
          0.32 + pointerNDC.y * 0.12,
          isNarrow ? 4.35 : 3.28,
        );
        camLookTarget.set(drawerShiftX * 0.72, 0.24, 0.1);
      } else if (curNode) {
        const meta = MIND_NODES.find((m) => m.id === curNode);
        if (meta) {
          camPosTarget.set(
            meta.cameraPos[0] + pointerNDC.x * 0.25,
            meta.cameraPos[1] + pointerNDC.y * 0.15,
            isNarrow ? meta.cameraPos[2] + 1.3 : meta.cameraPos[2],
          );
          camLookTarget.set(...meta.cameraTarget);
        }
      } else {
        camPosTarget.set(
          pointerNDC.x * 0.42,
          0.08 + pointerNDC.y * 0.24,
          isNarrow ? 8.1 : 6.15,
        );
        camLookTarget.set(0, 0.05, -0.35);
      }

      camera.position.lerp(camPosTarget, Math.min(1, dt * 3.4));
      camLookCurrent.lerp(camLookTarget, Math.min(1, dt * 3.6));
      camera.lookAt(camLookCurrent);

      // Update Bust Orientation (orbit + gentle idle breathing sway)
      if (!isPointerDown && showBustFull) {
        targetYaw += (Math.sin(elapsed * 0.45) * 0.14 - targetYaw) * Math.min(1, dt * 0.45);
      }
      currentYaw += (targetYaw - currentYaw) * Math.min(1, dt * 6.0);
      currentPitch += (targetPitch - currentPitch) * Math.min(1, dt * 6.0);
      bustGroup.rotation.y = currentYaw + pointerNDC.x * 0.08;
      bustGroup.rotation.x = currentPitch - pointerNDC.y * 0.04;
      bustGroup.visible = bustAlpha > 0.01;

      // Update Bust Layer Opacities based on selected Render Mode
      const modeContourTarget =
        curMode === 'vector' ? 0.96 : curMode === 'hybrid' ? 0.86 : 0.16;
      const modeWireTarget =
        curMode === 'vector' ? 0.44 : curMode === 'hybrid' ? 0.18 : 0.02;
      const modeParticlesTarget =
        curMode === 'vector' ? 0.22 : curMode === 'hybrid' ? 0.92 : 1.08;

      if (contourMat) contourMat.opacity = bustAlpha * modeContourTarget;
      if (wireMat) wireMat.opacity = bustAlpha * modeWireTarget;
      if (bustShaderMat) {
        bustShaderMat.uniforms.uTime.value = elapsed;
        bustShaderMat.uniforms.uOpacity.value = bustAlpha * modeParticlesTarget;
        bustShaderMat.uniforms.uMouse.value.lerp(pointerNDC, Math.min(1, dt * 8.0));
      }

      brainPoints.rotation.y = elapsed * 0.35;
      brainMat.opacity = bustAlpha * 0.92;
      (brainHalo.material as THREE.SpriteMaterial).opacity =
        bustAlpha * (0.3 + Math.sin(elapsed * 2.2) * 0.07);
      headRingMat.opacity = bustAlpha * (curMode === 'vector' ? 0.38 : 0.2);
      headRing.rotation.z = elapsed * 0.25;

      // Update Mind Constellation Nodes
      mindGroup.visible = mindAlpha > 0.01;
      filamentMat.opacity = mindAlpha * 0.65;

      nodeMeshes.forEach((n, idx) => {
        const isSelected = curNode === n.id;
        n.outer.rotation.x = elapsed * 0.22 + idx;
        n.outer.rotation.y = elapsed * 0.31 + idx * 0.7;
        n.inner.rotation.y = -elapsed * 0.48 + idx;
        n.ring.rotation.z = elapsed * 0.3 + idx;

        const targetScale = isSelected ? 1.28 : 1.0;
        n.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, dt * 5));

        const baseOuterOp = n.id === 'portrait' ? 0.25 : isSelected ? 0.95 : 0.56;
        const baseInnerOp = n.id === 'portrait' ? 0.32 : isSelected ? 0.98 : 0.72;
        (n.outer.material as THREE.LineBasicMaterial).opacity = mindAlpha * baseOuterOp;
        (n.inner.material as THREE.LineBasicMaterial).opacity = mindAlpha * baseInnerOp;
      });

      starPoints.rotation.y = elapsed * 0.012;

      renderer.render(scene, camera);

      // Project constellation node positions to screen space (~30fps updates when in Mind act)
      if (curAct === 'mind' && elapsed - lastProjectEmit > 0.032) {
        lastProjectEmit = elapsed;
        const w = renderer.domElement.clientWidth;
        const h = renderer.domElement.clientHeight;
        const projected: ProjectedNode[] = MIND_NODES.map((meta) => {
          projVec.set(...meta.position);
          projVec.project(camera);
          const x = (projVec.x * 0.5 + 0.5) * w;
          const y = (-projVec.y * 0.5 + 0.5) * h;
          const visible = projVec.z < 1 && projVec.z > -1;
          return { id: meta.id, x, y, visible };
        });
        onProjectRef.current(projected);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      abortController.abort();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Mind & Vector Portrait Canvas"
      className={`fixed inset-0 z-0 select-none touch-none ${
        dragging ? 'cursor-grabbing' : act !== 'gate' ? 'cursor-grab' : 'cursor-default'
      }`}
    />
  );
};
