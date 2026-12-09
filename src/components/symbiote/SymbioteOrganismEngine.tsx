import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { symbioteScrollTelemetry } from '../../hooks/useSymbioteScroll';

/**
 * Generates an organic subsurface orange/yellow vein glow texture on a smooth canvas.
 */
function createSubsurfaceVeinTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 512, 512);

    const branches = 24;
    for (let i = 0; i < branches; i++) {
      let x = (i / branches) * 512;
      let y = i % 2 === 0 ? 40 : 472;
      const dirY = i % 2 === 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 14; s++) {
        x += Math.sin(i * 1.7 + s * 0.9) * 16;
        y += dirY * (26 + Math.cos(i + s) * 6);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(223, 255, 0, 0.28)' : 'rgba(255, 90, 31, 0.48)';
      ctx.lineWidth = i % 4 === 0 ? 2.0 : 1.1;
      ctx.shadowColor = '#FF5A1F';
      ctx.shadowBlur = 7;
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Smooth predatory symbiote cranium with swept crest, tapered jaw, and angular sockets.
 */
function createHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 80, 80);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    v.y *= 1.24;
    v.z *= 1.14;
    v.x *= 0.88;

    // Taper lower jawline forward into sleek alien chin
    if (v.y < 0.05) {
      const t = Math.min(1, (-v.y + 0.05) / 1.28);
      v.x *= 1 - t * 0.44;
      v.z += t * 0.36;
    }

    // Sweep upper cranium back like a predatory ridge
    if (v.y > 0.15) {
      const t = Math.min(1, (v.y - 0.15) / 1.1);
      v.z -= t * 0.44;
      v.x *= 1 - t * 0.12;
    }

    // Smooth cheek contours
    const cheekMask = Math.exp(-Math.pow((v.y - 0.08) * 3.0, 2)) * Math.max(0, v.z);
    v.x += Math.sign(v.x) * cheekMask * 0.11;

    const ridge = Math.sin(v.x * 4.8 + v.y * 2.8) * 0.015;
    v.addScaledVector(v.clone().normalize(), ridge);

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Muscular tapering neck & shoulders upper-body mass.
 */
function createTorsoGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    v.x *= 1.75;
    v.y *= 0.96;
    v.z *= 0.88;

    const chestCurve = Math.max(0, 1 - Math.abs(v.x) * 0.55);
    v.z += chestCurve * 0.24;
    v.y -= Math.pow(Math.abs(v.x) * 0.52, 1.8) * 0.34;

    const striation = Math.sin(v.x * 7.0 + v.z * 3.8) * 0.012;
    v.y += striation;

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Silky-smooth curved crescent-blade glowing symbiote eye geometry.
 */
function createEyeGeometry(side: -1 | 1): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.015);
  shape.bezierCurveTo(0.16 * side, -0.1, 0.38 * side, 0.05, 0.5 * side, 0.37);
  shape.bezierCurveTo(0.35 * side, 0.25, 0.16 * side, 0.15, 0, -0.015);

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.02,
    bevelSegments: 8,
    curveSegments: 48,
  });

  const pos = extrude.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bend = -Math.pow(Math.abs(x) * 1.15, 1.7) * 0.35 - Math.pow(Math.max(0, y), 1.6) * 0.2;
    pos.setXYZ(i, x, y, z + bend);
  }
  extrude.computeVertexNormals();
  return extrude;
}

/**
 * Builds a tapered tendril geometry centered cleanly at local origin (0,0,0) so pivoting
 * NEVER detaches its root from inside the head/shoulder socket.
 */
function createRootedTendril(
  anchor: THREE.Vector3,
  localOffsets: THREE.Vector3[],
  baseRadius = 0.105,
): { pivot: THREE.Group; mesh: THREE.Mesh; geo: THREE.BufferGeometry } {
  const pivot = new THREE.Group();
  pivot.position.copy(anchor);

  const pts = [new THREE.Vector3(0, 0, 0), ...localOffsets];
  const curve = new THREE.CatmullRomCurve3(pts);
  const segs = 44;
  const radSegs = 14;
  const geo = new THREE.TubeGeometry(curve, segs, baseRadius, radSegs, false);

  const pos = geo.attributes.position;
  const center = new THREE.Vector3();
  const vertex = new THREE.Vector3();
  const offset = new THREE.Vector3();

  const ringCount = segs + 1;
  const vertsPerRing = radSegs + 1;

  for (let r = 0; r < ringCount; r++) {
    const t = r / segs;
    curve.getPointAt(t, center);
    const taper = Math.pow(1 - t, 0.78) * (0.98 + 0.1 * Math.sin(t * Math.PI * 2.5));
    for (let j = 0; j < vertsPerRing; j++) {
      const idx = r * vertsPerRing + j;
      if (idx >= pos.count) continue;
      vertex.fromBufferAttribute(pos, idx);
      offset.subVectors(vertex, center).multiplyScalar(Math.max(0.03, taper));
      vertex.addVectors(center, offset);
      pos.setXYZ(idx, vertex.x, vertex.y, vertex.z);
    }
  }

  geo.computeVertexNormals();
  return { pivot, mesh: new THREE.Mesh(geo), geo };
}

export const SymbioteOrganismEngine: React.FC<{ activeSectionIndex: number }> = ({
  activeSectionIndex,
}) => {
  const glHostRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [useFallback2D, setUseFallback2D] = useState(false);
  const activeIdxRef = useRef(activeSectionIndex);

  useEffect(() => {
    activeIdxRef.current = activeSectionIndex;
  }, [activeSectionIndex]);

  // 1. Desktop Sculpted 3D Symbiote Creature
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const host = glHostRef.current;
    if (!host) return;

    if (window.innerWidth < 768) {
      setUseFallback2D(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback2D(true);
      return;
    }

    setUseFallback2D(false);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 40);
    camera.position.set(0, 0.12, 7.8);

    const ambient = new THREE.AmbientLight(0xdfff00, 0.25);
    const keyLight = new THREE.DirectionalLight(0xfff8e8, 3.4);
    keyLight.position.set(-3.6, 4.6, 5.4);

    const acidRimLight = new THREE.DirectionalLight(0xdfff00, 4.2);
    acidRimLight.position.set(4.5, 2.8, -3.5);

    const orangeUnderLight = new THREE.PointLight(0xff5a1f, 3.2, 11);
    orangeUnderLight.position.set(0.8, -2.0, 2.2);

    scene.add(ambient, keyLight, acidRimLight, orangeUnderLight);

    const veinTexture = createSubsurfaceVeinTexture();

    const skinMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x060706,
      roughness: 0.16,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.96,
      emissive: 0xff5a1f,
      emissiveMap: veinTexture,
      emissiveIntensity: 0.3,
    });

    const tendrilMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x070807,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 0.95,
      clearcoatRoughness: 0.09,
      emissive: 0xff5a1f,
      emissiveMap: veinTexture,
      emissiveIntensity: 0.14,
    });

    // toneMapped: false ensures glowing eyes blaze pure #DFFF00 instead of muted ochre
    const eyeMaterial = new THREE.MeshBasicMaterial({
      color: 0xdfff00,
      toneMapped: false,
    });

    const creatureRig = new THREE.Group();
    const torsoGroup = new THREE.Group();
    const headGroup = new THREE.Group();
    const tendrilsGroup = new THREE.Group();

    const headGeo = createHeadGeometry();
    const headMesh = new THREE.Mesh(headGeo, skinMaterial);
    headGroup.add(headMesh);

    const leftEyeGeo = createEyeGeometry(-1);
    const rightEyeGeo = createEyeGeometry(1);
    const leftEye = new THREE.Mesh(leftEyeGeo, eyeMaterial);
    const rightEye = new THREE.Mesh(rightEyeGeo, eyeMaterial);

    leftEye.position.set(-0.21, 0.12, 1.01);
    leftEye.rotation.set(-0.08, -0.22, -0.04);
    rightEye.position.set(0.21, 0.12, 1.01);
    rightEye.rotation.set(-0.08, 0.22, 0.04);

    headGroup.add(leftEye, rightEye);
    headGroup.position.set(0, 0.56, 0.22);

    const torsoGeo = createTorsoGeometry();
    const torsoMesh = new THREE.Mesh(torsoGeo, skinMaterial);
    torsoMesh.position.set(0, -1.26, -0.18);
    torsoGroup.add(torsoMesh);

    // ALL tendrils strictly rooted inside the skull & torso cores + swept upward/right/moderately left (never covering left hero column!)
    const tendrilSpecs: { anchor: THREE.Vector3; offsets: THREE.Vector3[]; radius: number; phase: number; speed: number }[] = [
      {
        // Upper-right cranial tendril
        anchor: new THREE.Vector3(0.18, 0.85, -0.12),
        offsets: [
          new THREE.Vector3(0.55, 0.82, -0.35),
          new THREE.Vector3(1.15, 1.45, -0.65),
          new THREE.Vector3(1.55, 2.05, -0.9),
        ],
        radius: 0.1,
        phase: 0.4,
        speed: 1.0,
      },
      {
        // Crown crest whip sweeping up-left gently (stays near center-right!)
        anchor: new THREE.Vector3(-0.12, 0.92, -0.18),
        offsets: [
          new THREE.Vector3(-0.42, 0.88, -0.45),
          new THREE.Vector3(-0.85, 1.52, -0.75),
          new THREE.Vector3(-1.12, 2.05, -1.0),
        ],
        radius: 0.095,
        phase: 1.7,
        speed: 1.15,
      },
      {
        // Right shoulder upper flare
        anchor: new THREE.Vector3(0.65, -0.88, -0.22),
        offsets: [
          new THREE.Vector3(0.75, 0.45, -0.35),
          new THREE.Vector3(1.45, 1.08, -0.6),
          new THREE.Vector3(1.85, 1.52, -0.85),
        ],
        radius: 0.12,
        phase: 2.3,
        speed: 0.9,
      },
      {
        // Left trapezius neck tendril (contained within creature silhouette, never crosses left Hero text)
        anchor: new THREE.Vector3(-0.52, -0.82, -0.22),
        offsets: [
          new THREE.Vector3(-0.62, 0.38, -0.3),
          new THREE.Vector3(-1.05, 0.88, -0.5),
          new THREE.Vector3(-1.3, 1.25, -0.75),
        ],
        radius: 0.11,
        phase: 3.1,
        speed: 1.08,
      },
      {
        // Right lower shoulder reach
        anchor: new THREE.Vector3(0.72, -1.18, -0.2),
        offsets: [
          new THREE.Vector3(0.82, -0.15, 0.1),
          new THREE.Vector3(1.48, 0.18, 0.25),
          new THREE.Vector3(1.92, -0.12, 0.05),
        ],
        radius: 0.11,
        phase: 4.0,
        speed: 1.2,
      },
      {
        // Mid-back spine plume
        anchor: new THREE.Vector3(0.0, 0.45, -0.35),
        offsets: [
          new THREE.Vector3(0.15, 1.15, -0.55),
          new THREE.Vector3(-0.18, 1.85, -0.8),
          new THREE.Vector3(0.22, 2.35, -1.05),
        ],
        radius: 0.088,
        phase: 5.0,
        speed: 0.92,
      },
    ];

    const tendrilRigs: { pivot: THREE.Group; geo: THREE.BufferGeometry; phase: number; speed: number }[] = [];
    for (const spec of tendrilSpecs) {
      const built = createRootedTendril(spec.anchor, spec.offsets, spec.radius);
      built.mesh.material = tendrilMaterial;
      built.pivot.add(built.mesh);
      tendrilsGroup.add(built.pivot);
      tendrilRigs.push({
        pivot: built.pivot,
        geo: built.geo,
        phase: spec.phase,
        speed: spec.speed,
      });
    }

    creatureRig.add(tendrilsGroup, torsoGroup, headGroup);
    scene.add(creatureRig);

    let targetMx = -0.15;
    let targetMy = 0.08;
    let smoothMx = targetMx;
    let smoothMy = targetMy;
    let hoverFocus = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMx = (e.clientX / window.innerWidth) * 2 - 1;
      targetMy = -((e.clientY / window.innerHeight) * 2 - 1);
      const el = e.target as HTMLElement | null;
      hoverFocus = el?.closest('a, button, [data-magnetic]') ? 1 : 0;
    };

    const onResize = () => {
      if (!renderer) return;
      if (window.innerWidth < 768) {
        setUseFallback2D(true);
        return;
      }
      setUseFallback2D(false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      setUseFallback2D(true);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onLost);

    const start = performance.now();
    let rafId = 0;
    let currentOpacity = 0.98;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!renderer) return;

      const t = (now - start) * 0.001;
      const awaken = Math.min(1, 0.22 + (t / 1.0) * 0.78);

      smoothMx += (targetMx - smoothMx) * 0.065;
      smoothMy += (targetMy - smoothMy) * 0.065;

      const idx = activeIdxRef.current;
      const scrollVel = Math.min(Math.abs(symbioteScrollTelemetry.velocity) * 0.014, 0.3);

      // Keep creature framed on the right half so text never gets covered
      let targetX = 2.08;
      let targetY = -0.05;
      let targetZ = 0.0;
      let targetScale = 1.06;
      let targetHeadYaw = -0.35;
      let wantOpacity = 1.0;

      if (idx === 0) {
        targetX = 2.08;
        targetY = -0.02;
        targetScale = 1.08;
        targetHeadYaw = -0.36;
        wantOpacity = 1.0;
      } else if (idx === 1) {
        targetX = 2.55;
        targetY = 0.35;
        targetZ = -1.8;
        targetScale = 0.68;
        targetHeadYaw = -0.42;
        wantOpacity = 0.42;
      } else if (idx === 2 || idx === 3 || idx === 4 || idx === 5) {
        targetX = 2.75;
        targetY = -0.4;
        targetZ = -2.4;
        targetScale = 0.6;
        targetHeadYaw = -0.3;
        wantOpacity = 0.22;
      } else if (idx === 6) {
        targetX = 2.18;
        targetY = 0.08;
        targetZ = -0.45;
        targetScale = 0.9;
        targetHeadYaw = -0.38;
        wantOpacity = 0.85;
      }

      currentOpacity += (wantOpacity - currentOpacity) * 0.07;
      renderer.domElement.style.opacity = String((currentOpacity * awaken).toFixed(3));

      creatureRig.position.x += (targetX - creatureRig.position.x) * 0.055;
      creatureRig.position.y += (targetY - creatureRig.position.y) * 0.055;
      creatureRig.position.z += (targetZ - creatureRig.position.z) * 0.055;

      const breath = Math.sin(t * 1.45) * 0.03;
      const s = targetScale * awaken;
      creatureRig.scale.set(s * (1 - breath * 0.3), s * (1 + breath), s);

      const desiredHeadY = targetHeadYaw + smoothMx * 0.3;
      const desiredHeadX = Math.sin(t * 0.9) * 0.04 - smoothMy * 0.18;
      const desiredHeadZ = Math.cos(t * 0.75) * 0.03 - smoothMx * 0.07;

      headGroup.rotation.y += (desiredHeadY - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (desiredHeadX - headGroup.rotation.x) * 0.08;
      headGroup.rotation.z += (desiredHeadZ - headGroup.rotation.z) * 0.08;

      torsoGroup.rotation.y += (desiredHeadY * 0.35 - torsoGroup.rotation.y) * 0.05;
      torsoGroup.scale.y = 1 + breath * 1.3;

      const eyePulse = 0.9 + 0.1 * Math.sin(t * 2.8) + hoverFocus * 0.15;
      eyeMaterial.color.setRGB(0.874 * eyePulse, 1.0 * eyePulse, 0.0);
      leftEye.scale.y = 1 + hoverFocus * 0.14;
      rightEye.scale.y = 1 + hoverFocus * 0.14;

      veinTexture.offset.y = -t * 0.07;
      skinMaterial.emissiveIntensity = 0.25 + Math.sin(t * 2.0) * 0.1 + scrollVel * 0.35;

      // Pivot rooted tendrils smoothly from inside shoulder/cranium sockets (zero detached bases!)
      for (const td of tendrilRigs) {
        const swayZ = Math.sin(t * td.speed + td.phase) * (0.09 + scrollVel * 0.2);
        const swayX = Math.cos(t * td.speed * 0.8 + td.phase) * 0.06;
        td.pivot.rotation.z = swayZ + smoothMx * 0.06;
        td.pivot.rotation.x = swayX + smoothMy * 0.06;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer?.domElement.removeEventListener('webglcontextlost', onLost);
      headGeo.dispose();
      torsoGeo.dispose();
      leftEyeGeo.dispose();
      rightEyeGeo.dispose();
      tendrilRigs.forEach((tm) => tm.geo.dispose());
      skinMaterial.dispose();
      tendrilMaterial.dispose();
      eyeMaterial.dispose();
      veinTexture.dispose();
      renderer?.dispose();
      if (renderer && renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  // 2. Sculpted Mobile / WebGL-Fallback Organic Symbiote Creature Silhouette
  useEffect(() => {
    if (reducedMotion || !useFallback2D) return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = window.innerWidth * 0.8;
    let my = window.innerHeight * 0.22;
    const onDown = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener('pointerdown', onDown, { passive: true });

    let raf = 0;
    const drawTaperedTendril = (
      ax: number,
      ay: number,
      cx: number,
      cy: number,
      tx: number,
      ty: number,
      baseW: number,
    ) => {
      const dx = tx - ax;
      const dy = ty - ay;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len;
      const ny = dx / len;

      ctx.beginPath();
      ctx.moveTo(ax + nx * baseW, ay + ny * baseW);
      ctx.quadraticCurveTo(cx + nx * (baseW * 0.45), cy + ny * (baseW * 0.45), tx, ty);
      ctx.quadraticCurveTo(cx - nx * (baseW * 0.45), cy - ny * (baseW * 0.45), ax - nx * baseW, ay - ny * baseW);
      ctx.closePath();
      ctx.fillStyle = '#080908';
      ctx.fill();
    };

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const t = now * 0.0014;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const idx = activeIdxRef.current;

      ctx.clearRect(0, 0, w, h);

      // Framed cleanly top-right on Hero (away from left eyebrow/title) and subtle elsewhere
      const alpha = idx === 0 ? 0.98 : idx === 6 ? 0.65 : 0.1;
      ctx.save();
      ctx.globalAlpha = alpha;

      const cx = w * 0.83 + (mx / w - 0.5) * 8;
      const cy = Math.min(h * 0.165, 138) + Math.sin(t * 1.4) * 3.5 + (my / h - 0.5) * 5;
      const r = Math.min(w * 0.125, 48);

      // 5 Rooted Tapered Organic Tendrils radiating behind crown & shoulders (never across left text!)
      drawTaperedTendril(
        cx - r * 0.25,
        cy - r * 0.55,
        cx - r * 0.6,
        cy - r * 1.3,
        cx - r * 0.9 + Math.sin(t * 1.2) * 8,
        cy - r * 2.0,
        r * 0.14,
      );
      drawTaperedTendril(
        cx + r * 0.3,
        cy - r * 0.5,
        cx + r * 0.9,
        cy - r * 1.35,
        cx + r * 1.35 + Math.cos(t * 1.1) * 8,
        cy - r * 1.85,
        r * 0.14,
      );
      drawTaperedTendril(
        cx + r * 0.55,
        cy + r * 0.25,
        cx + r * 1.3,
        cy - r * 0.15,
        cx + r * 1.9,
        cy - r * 0.55 + Math.sin(t * 1.5) * 8,
        r * 0.16,
      );
      drawTaperedTendril(
        cx - r * 0.5,
        cy + r * 0.55,
        cx - r * 0.95,
        cy + r * 0.2,
        cx - r * 1.18,
        cy - r * 0.22 + Math.cos(t * 1.4) * 6,
        r * 0.13,
      );

      // Swept Predatory Symbiote Head + Curved Shoulder Bust (no blunt flat bottom!)
      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.4, r * 0.15, cx, cy + r * 0.2, r * 1.5);
      grad.addColorStop(0, '#22261e');
      grad.addColorStop(0.55, '#080908');
      grad.addColorStop(1, '#080908');

      ctx.beginPath();
      ctx.moveTo(cx - r * 1.05, cy + r * 1.45);
      ctx.quadraticCurveTo(cx - r * 0.68, cy + r * 0.72, cx - r * 0.78, cy - r * 0.08);
      ctx.bezierCurveTo(cx - r * 0.88, cy - r * 1.08, cx + r * 0.88, cy - r * 1.08, cx + r * 0.78, cy - r * 0.08);
      ctx.quadraticCurveTo(cx + r * 0.68, cy + r * 0.72, cx + r * 1.25, cy + r * 1.5);
      ctx.quadraticCurveTo(cx, cy + r * 0.95, cx - r * 1.05, cy + r * 1.45);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle orange subsurface glint along lower jaw edge
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.35, cy + r * 0.45);
      ctx.quadraticCurveTo(cx, cy + r * 0.62, cx + r * 0.35, cy + r * 0.45);
      ctx.strokeStyle = 'rgba(255, 90, 31, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing Expressive Acid Yellow Crescent Eyes
      ctx.fillStyle = '#DFFF00';
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.1, cy + r * 0.1);
      ctx.quadraticCurveTo(cx - r * 0.36, cy + r * 0.2, cx - r * 0.56, cy - r * 0.22);
      ctx.quadraticCurveTo(cx - r * 0.3, cy - r * 0.04, cx - r * 0.1, cy + r * 0.1);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx + r * 0.1, cy + r * 0.1);
      ctx.quadraticCurveTo(cx + r * 0.36, cy + r * 0.2, cx + r * 0.56, cy - r * 0.22);
      ctx.quadraticCurveTo(cx + r * 0.3, cy - r * 0.04, cx + r * 0.1, cy + r * 0.1);
      ctx.fill();

      ctx.restore();
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [reducedMotion, useFallback2D]);

  if (reducedMotion) return null;

  return (
    <>
      {!useFallback2D && (
        <div
          ref={glHostRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 hidden md:block transition-opacity duration-300"
        />
      )}
      {useFallback2D && (
        <canvas
          ref={fallbackCanvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 w-full h-full"
        />
      )}
    </>
  );
};
