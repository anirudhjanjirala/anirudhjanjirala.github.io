import { useEffect, useRef } from "react";
import * as T from "three";

export default function Sculpture({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null),
    stop = useRef(paused);
  stop.current = paused;
  useEffect(() => {
    const canvas = ref.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      canvas.hidden = true;
      return;
    }
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 30);
    camera.position.z = 10;
    const material = new T.ShaderMaterial({
      vertexShader: `varying vec3 n,p;
 void main(){n=normalMatrix*mat3(instanceMatrix)*normal;
 vec4 v=modelViewMatrix*instanceMatrix*vec4(position,1.);
 p=v.xyz;gl_Position=projectionMatrix*v;}`,
      fragmentShader: `varying vec3 n,p;
 void main(){
 vec3 N=normalize(n), r=reflect(vec3(0.,0.,-1.),N);
 float a=r.y+.26*sin(4.*r.x+1.7*r.z)+.11*p.x;
 vec3 ink=vec3(.135,.028,.14), fire=vec3(1.,.29,.045), gold=vec3(1.,.67,.32);
 vec3 c=mix(ink,fire,smoothstep(-.76,.2,a));
 c=mix(c,gold,smoothstep(.18,.95,a));
 c=mix(c,vec3(.39,.13,.46),smoothstep(.35,.95,-r.x)*.78);
 c=mix(c,ink,.85*smoothstep(.52,.6,a)*(1.-smoothstep(.62,.91,a)));
 c+=vec3(.98,.88,.73)*(exp(-42.*abs(a-.45))+.82*exp(-19.*abs(a+.64))+.8*pow(max(0.,dot(r,normalize(vec3(-.6,.42,.7)))),19.));
 c+=vec3(.75,.28,.12)*pow(1.-abs(N.z),3.);
 gl_FragColor=vec4(c*(.68+.32*smoothstep(-11.4,-8.4,p.z)),1.);}`,
    });
    const path = new T.CatmullRomCurve3(
      Array.from({ length: 180 }, (_, i) => {
        const t = (i * Math.PI) / 90;
        return new T.Vector3(
          0.83 * (Math.sin(t) + 2 * Math.sin(2 * t)),
          0.83 * (Math.cos(t) - 2 * Math.cos(2 * t)),
          -0.98 * Math.sin(3 * t),
        );
      }),
      true,
    );
    const count = 164;
    const profile = [new T.Vector2(0, -0.069), new T.Vector2(0.68, -0.069)];
    for (let i = 0; i <= 14; i++) {
      const t = (i / 14 - 0.5) * Math.PI;
      profile.push(
        new T.Vector2(0.68 + 0.088 * Math.cos(t), 0.069 * Math.sin(t)),
      );
    }
    profile.push(new T.Vector2(0, 0.069));
    const geo = new T.LatheGeometry(profile, 64);
    const mesh = new T.InstancedMesh(geo, material, count),
      obj = new T.Object3D();
    for (let i = 0; i < count; i++) {
      obj.position.copy(path.getPointAt(i / count));
      obj.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        path.getTangentAt(i / count),
      );
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    }
    mesh.scale.setScalar(0.835);
    scene.add(mesh);
    const resize = new ResizeObserver(() => {
      const w = canvas.clientWidth;
      if (w) renderer.setSize(w, w, false);
      dirty = true;
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
    resize.observe(canvas);
    let x = 0,
      y = 0,
      t = 0,
      drag = false,
      last = 0,
      dirty = true,
      visible = true;
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      dirty = true;
    });
    observe.observe(canvas);
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = true;
    };
    canvas.onlostpointercapture = () => (drag = false);
    canvas.onpointermove = (e) => {
      if (drag) {
        x += e.movementX * 0.009;
        y += e.movementY * 0.009;
        dirty = true;
      }
    };
    canvas.onkeydown = (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        x += e.key === "ArrowLeft" ? -0.3 : 0.3;
        dirty = true;
      }
    };
    const redraw = () => {
      dirty = true;
    };
    window.addEventListener("resize", redraw);
    renderer.setAnimationLoop((now) => {
      if (!visible || (!dirty && (stop.current || now - last < 30))) return;
      if (!stop.current && !drag) t += Math.min(50, now - last) * 0.001;
      last = now;
      dirty = false;
      mesh.rotation.set(
        0.24 + y + 0.21 * Math.sin(t * 0.62),
        x + 0.36 * Math.sin(t * 0.48),
        -0.45 + t * 0.16,
      );
      renderer.render(scene, camera);
    });
    return () => {
      renderer.dispose();
      geo.dispose();
      material.dispose();
      mesh.dispose();
      observe.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", redraw);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      tabIndex={0}
      aria-label="Metal sculpture. Drag or use left and right arrows to rotate."
    />
  );
}
