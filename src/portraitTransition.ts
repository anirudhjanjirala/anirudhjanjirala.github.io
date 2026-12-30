export function waveHeight(i: number) {
  return 10 + Math.sin(i * Math.PI / 38) ** 2 * (40 + 88 * Math.cos(i * .54) ** 2);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function phase(t: number, start: number, end: number) {
  const x = Math.max(0, Math.min(1, (t-start)/(end-start)));
  return x*x*(3-2*x);
}

export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const layer = scene.querySelector<HTMLElement>(".portrait-transition")!;
  const face = layer.querySelector<HTMLImageElement>(".photo-face")!;
  const screen = layer.querySelector<HTMLImageElement>(".screen-face")!;

  function reset() {
    if (layer.hidden) return;
    layer.hidden = true;
    scene.classList.remove("sharing-portrait", "opening-service", "turning-screen");
    scene.style.removeProperty("--unfold");
  }

  function render(source: Element | null, t: number, services: boolean) {
    if (!source || !face.naturalWidth || t <= 0 || t >= 1) {
      reset();
      return;
    }
    const bounds = scene.getBoundingClientRect();
    const target = photo.getBoundingClientRect();
    const start = source.getBoundingClientRect();
    const setu = !services && !!source.closest(".item2");
    layer.hidden = false;
    scene.classList.add("sharing-portrait");
    scene.classList.toggle("opening-service",services);
    scene.classList.toggle("turning-screen",setu);
    face.style.objectPosition = getComputedStyle(photo).objectPosition;
    screen.hidden = !setu;
    const style = layer.style;

    face.style.transform = "none";
    if (services) {
      // Keep the image undistorted inside a shrinking, rounded aperture.
      const close = phase(t,.075,.385);
      const move = phase(t,.115,.55);
      const stretch = phase(t,.375,.565);
      const unfold = phase(t,.5,.83);
      const size = Math.min(66, target.width*.19);
      const width = mix(target.width,size,close) + (Math.min(start.width,target.width)-size)*stretch;
      const height = mix(target.height,size,close) + (3-size)*stretch;
      const x = mix(target.left+target.width/2,start.left+start.width/2,move);
      const y = mix(target.top+target.height/2,start.top+start.height/2,move);
      style.width = target.width+"px";
      style.height = target.height+"px";
      style.transform = `translate3d(${x-bounds.left-target.width/2}px,${y-bounds.top-target.height/2}px,0)`;
      const insetX = (target.width-width)/2;
      const insetY = (target.height-height)/2;
      style.clipPath = `inset(${insetY}px ${insetX}px round ${close*size/2}px)`;
      style.opacity = String(1-phase(t,.54,.69));
      face.style.transform = `scale(${1-.55*close})`;
      face.style.opacity = String(1-phase(t,.165,.35));
      scene.style.setProperty("--unfold",String(unfold));
      return;
    }

    const move = phase(t,.14,.855);
    const w = mix(start.width,target.width,move);
    const h = mix(start.height,target.height,move);
    const lift = setu ? Math.sin(move*Math.PI) : 0;
    const x = mix(start.left,target.left,move)-bounds.left;
    const y = mix(start.top,target.top,move)-bounds.top-lift*h*.09;
    style.width = w+"px";
    style.height = h+"px";
    style.opacity = "1";
    face.style.opacity = "1";
    if (setu) {
      const angle = 90*phase(t,.235,.705);
      // Hinge both surfaces on the same spine. One stays visible at all times.
      const spine = (1 + Math.sin(angle * Math.PI / 180) - Math.cos(angle * Math.PI / 180)) / 2;
      const offset = (spine - 1) * w;
      face.style.transform = `translateX(${offset}px) rotateY(${angle-90}deg)`;
      screen.style.transform = `translateX(${offset+w}px) rotateY(${angle}deg)`;
      screen.style.opacity = String(1-phase(t,.63,.705));
      face.style.opacity = String(phase(t,.235,.30));
      style.clipPath = "none";
      style.transform = `translate3d(${x}px,${y}px,0) perspective(1200px) rotateZ(${-5*lift}deg) scale(${1-.08*lift})`;
      style.setProperty("--lift",String(lift));
    } else {
      style.transform = `translate3d(${x}px,${y}px,0)`;
      style.clipPath = `inset(0 ${(1-phase(t,.07,.29))*100}% 0 0)`;
    }
  }
  return { render, reset };
}
