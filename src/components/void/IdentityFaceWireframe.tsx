import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface IdentityFaceWireframeProps {
  mode: 'natural' | 'blueprint';
}

export const IdentityFaceWireframe: React.FC<IdentityFaceWireframeProps> = ({ mode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 420;
    const h = container.clientHeight || 460;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.05, 30);
    camera.position.set(0, 0.08, 2.75);

    const group = new THREE.Group();
    scene.add(group);

    let solidMat: THREE.ShaderMaterial | null = null;
    let quadMat: THREE.ShaderMaterial | null = null;
    let featMat: THREE.ShaderMaterial | null = null;

    const abortCtrl = new AbortController();

    fetch('./face-wireframe.bin', { signal: abortCtrl.signal })
      .then((res) => res.arrayBuffer())
      .then((buf) => {
        if (abortCtrl.signal.aborted) return;
        const dv = new DataView(buf);
        const nSV = dv.getUint32(0, true);
        const nST = dv.getUint32(4, true);
        const nQV = dv.getUint32(8, true);
        const nFV = dv.getUint32(12, true);

        let off = 16;
        const sVerts = new Float32Array(buf, off, nSV * 3);
        off += nSV * 12;
        const sNorms = new Float32Array(buf, off, nSV * 3);
        off += nSV * 12;
        const sCols = new Float32Array(buf, off, nSV * 3);
        off += nSV * 12;
        const sTris = new Uint32Array(buf, off, nST * 3);
        off += nST * 12;

        const qVerts = new Float32Array(buf, off, nQV * 3);
        off += nQV * 12;
        const qCols = new Float32Array(buf, off, nQV * 3);
        off += nQV * 12;
        const qW = new Float32Array(buf, off, nQV);
        off += nQV * 4;

        const fVerts = new Float32Array(buf, off, nFV * 3);
        off += nFV * 12;
        const fCols = new Float32Array(buf, off, nFV * 3);
        off += nFV * 12;
        const fW = new Float32Array(buf, off, nFV);

        const solidGeo = new THREE.BufferGeometry();
        solidGeo.setAttribute('position', new THREE.BufferAttribute(sVerts, 3));
        solidGeo.setAttribute('normal', new THREE.BufferAttribute(sNorms, 3));
        solidGeo.setAttribute('aColor', new THREE.BufferAttribute(sCols, 3));
        solidGeo.setIndex(new THREE.BufferAttribute(sTris, 1));

        solidMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: true,
          polygonOffset: true,
          polygonOffsetFactor: 2.0,
          polygonOffsetUnits: 2.0,
          uniforms: {
            uPhotoMix: { value: 0.08 },
          },
          vertexShader: /* glsl */ `
            attribute vec3 aColor;
            varying vec3 vColor;
            varying vec3 vNorm;
            void main() {
              vColor = aColor;
              vNorm = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uPhotoMix;
            varying vec3 vColor;
            varying vec3 vNorm;
            void main() {
              float key = max(0.0, dot(vNorm, normalize(vec3(0.2, 0.35, 0.9))));
              vec3 core = vec3(0.025, 0.026, 0.036) + vec3(0.04, 0.025, 0.08) * key;
              gl_FragColor = vec4(mix(core, vColor, uPhotoMix), 1.0);
            }
          `,
        });
        group.add(new THREE.Mesh(solidGeo, solidMat));

        const makeWire = (isFeat: boolean) =>
          new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: {
              uBlueprint: { value: 0 },
              uAccent: { value: new THREE.Color(isFeat ? 0xeae6df : 0x8b5cf6) },
              uAlpha: { value: isFeat ? 0.95 : 0.68 },
            },
            vertexShader: /* glsl */ `
              attribute vec3 aColor;
              attribute float aWeight;
              varying vec3 vColor;
              varying float vWeight;
              void main() {
                vColor = aColor;
                vWeight = aWeight;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `,
            fragmentShader: /* glsl */ `
              uniform int uBlueprint;
              uniform vec3 uAccent;
              uniform float uAlpha;
              varying vec3 vColor;
              varying float vWeight;
              void main() {
                vec3 col = uBlueprint == 1 ? uAccent : vColor;
                gl_FragColor = vec4(col, clamp(vWeight * uAlpha, 0.14, 1.0));
              }
            `,
          });

        const quadGeo = new THREE.BufferGeometry();
        quadGeo.setAttribute('position', new THREE.BufferAttribute(qVerts, 3));
        quadGeo.setAttribute('aColor', new THREE.BufferAttribute(qCols, 3));
        quadGeo.setAttribute('aWeight', new THREE.BufferAttribute(qW, 1));
        quadMat = makeWire(false);
        group.add(new THREE.LineSegments(quadGeo, quadMat));

        const featGeo = new THREE.BufferGeometry();
        featGeo.setAttribute('position', new THREE.BufferAttribute(fVerts, 3));
        featGeo.setAttribute('aColor', new THREE.BufferAttribute(fCols, 3));
        featGeo.setAttribute('aWeight', new THREE.BufferAttribute(fW, 1));
        featMat = makeWire(true);
        group.add(new THREE.LineSegments(featGeo, featMat));
      })
      .catch(() => setFallback(true));

    let dragging = false;
    let lastX = 0;
    let manualYaw = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (dragging) {
        manualYaw = Math.max(-0.95, Math.min(0.95, manualYaw + (e.clientX - lastX) * 0.008));
        lastX = e.clientX;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 420;
      const ch = container.clientHeight || 460;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      if (quadMat && featMat) {
        const bp = modeRef.current === 'blueprint' ? 1 : 0;
        quadMat.uniforms.uBlueprint.value = bp;
        featMat.uniforms.uBlueprint.value = bp;
      }
      if (!dragging) {
        manualYaw += (Math.sin(t * 0.55) * 0.22 - manualYaw) * 0.025;
      }
      group.rotation.y = manualYaw + pointerX * 0.14;
      group.rotation.x = pointerY * 0.07;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      abortCtrl.abort();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <img
        src="./anirudh-portrait.jpg"
        alt="Anirudh Janjirala portrait"
        className="w-full h-full object-cover grayscale contrast-125"
      />
    );
  }

  return <div ref={containerRef} data-cursor="drag" className="w-full h-full select-none touch-none" />;
};
