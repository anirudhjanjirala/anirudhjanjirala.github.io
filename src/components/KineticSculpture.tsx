import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type ShapeMode = 'torus' | 'crystal' | 'vortex';

const MODES: Array<{ id: ShapeMode; label: string }> = [
  { id: 'torus', label: '01 Torus Knot' },
  { id: 'crystal', label: '02 Polyhedron' },
  { id: 'vortex', label: '03 Vortex Helix' },
];

export function KineticSculpture() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ShapeMode>('torus');
  const [wireOnly, setWireOnly] = useState(false);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sculpture-mode', { detail: { mode, wireOnly } }));
  }, [mode, wireOnly]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const lightA = new THREE.DirectionalLight(0xffffff, 2.3);
    lightA.position.set(4, 5, 6);
    scene.add(lightA);

    const lightB = new THREE.PointLight(0xff3b00, 3.8, 16);
    lightB.position.set(-4, -3, 4);
    scene.add(lightB);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.22,
      metalness: 0.88,
      flatShading: true,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff3b00,
      wireframe: true,
      transparent: true,
      opacity: 0.56,
    });

    const torusCore = new THREE.Mesh(new THREE.TorusKnotGeometry(1.32, 0.36, 128, 24), coreMat);
    const torusWire = new THREE.Mesh(new THREE.TorusKnotGeometry(1.36, 0.38, 72, 16), wireMat);
    const torusGroup = new THREE.Group();
    torusGroup.add(torusCore, torusWire);

    const crystalCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.72, 1), coreMat);
    const crystalWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.86, 1), wireMat);
    const crystalGroup = new THREE.Group();
    crystalGroup.add(crystalCore, crystalWire);
    crystalGroup.visible = false;

    const vortexGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(1.5, 0.045, 12, 48);
    for (let i = 0; i < 9; i += 1) {
      const m = new THREE.Mesh(ringGeo, i % 2 === 0 ? coreMat : wireMat);
      m.position.z = (i - 4) * 0.3;
      const sc = 1 - Math.abs(i - 4) * 0.12;
      m.scale.set(sc, sc, 1);
      m.rotation.z = i * 0.35;
      vortexGroup.add(m);
    }
    vortexGroup.visible = false;

    group.add(torusGroup, crystalGroup, vortexGroup);

    const starCount = 220;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const r = 2.3 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xf4f2ed, size: 0.045, transparent: true, opacity: 0.7 });
    const stars = new THREE.Points(starGeo, starMat);
    group.add(stars);

    const onModeEvent = (e: Event) => {
      const { mode: m, wireOnly: w } = (e as CustomEvent<{ mode: ShapeMode; wireOnly: boolean }>).detail;
      torusGroup.visible = m === 'torus';
      crystalGroup.visible = m === 'crystal';
      vortexGroup.visible = m === 'vortex';
      torusCore.visible = !w;
      crystalCore.visible = !w;
      wireMat.opacity = w ? 0.82 : 0.56;
    };
    window.addEventListener('sculpture-mode', onModeEvent);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.004;
    let velY = 0.008;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;

    const canvasEl = renderer.domElement;
    canvasEl.style.touchAction = 'none';

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        hoverOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.4;
        hoverOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
      }
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.012;
      velX = dy * 0.012;
      group.rotation.y += velY;
      group.rotation.x += velX;
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();

      if (!dragging) {
        velY += (0.0065 - velY) * 0.04;
        velX += (0.0025 - velX) * 0.04;
        group.rotation.y += velY;
        group.rotation.x += velX;
      }

      camera.position.x += (hoverOffsetX - camera.position.x) * 0.05;
      camera.position.y += (-hoverOffsetY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      if (vortexGroup.visible) {
        vortexGroup.children.forEach((child, idx) => {
          child.rotation.z = elapsed * 0.6 + idx * 0.35;
        });
      }

      stars.rotation.y = -elapsed * 0.1;
      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('sculpture-mode', onModeEvent);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      torusCore.geometry.dispose();
      torusWire.geometry.dispose();
      crystalCore.geometry.dispose();
      crystalWire.geometry.dispose();
      ringGeo.dispose();
      coreMat.dispose();
      wireMat.dispose();
      starGeo.dispose();
      starMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="relative rounded-3xl bg-[#111111] border border-black/15 overflow-hidden shadow-2xl">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3 border-b border-white/10">
        <button
          onClick={() => setWireOnly((w) => !w)}
          className="px-2.5 py-1 rounded-full bg-white/10 font-mono-label text-[10px] uppercase tracking-wider text-white/80 hover:text-white cursor-pointer"
        >
          {wireOnly ? 'MODE: WIREFRAME' : 'MODE: SOLID + WIRE'}
        </button>

        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className="px-2.5 py-1 rounded-full font-mono-label text-[10px] font-semibold cursor-pointer transition-colors"
              style={
                mode === m.id
                  ? { backgroundColor: '#FF3B00', color: '#FFFFFF' }
                  : { backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }
              }
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={hostRef} className="w-full h-[340px] sm:h-[420px] cursor-grab active:cursor-grabbing" />
    </div>
  );
}
