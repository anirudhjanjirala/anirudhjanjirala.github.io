export function waveHeight(i: number) {
  return 10 + Math.sin(i * Math.PI / 38) ** 2 * (40 + 88 * Math.cos(i * .54) ** 2);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// Keep the portrait intact. Only the crop moves between the two layouts.
export function createPortraitTransition(scene: HTMLElement) {
  const photo = scene.querySelector<HTMLImageElement>(".journal img")!;
  const layer = scene.querySelector<HTMLImageElement>(".portrait-transition")!;

  function reset() {
    if (layer.hidden) return;
    layer.hidden = true;
    scene.classList.remove("sharing-portrait");
  }

  function render(source: Element | null, t: number, services: boolean) {
    if (!source || !layer.naturalWidth || t <= 0 || t >= 1) {
      reset();
      return;
    }
    const bounds = scene.getBoundingClientRect();
    const target = photo.getBoundingClientRect();
    const start = source.getBoundingClientRect();
    const p = services ? 1 - t : t;
    const move = ease((p - .18) / .64);
    const reveal = services ? ease((p - .275) / .23) : ease((p - .07) / .22);
    const width = services ? target.width : mix(start.width, target.width, move);
    const height = services ? target.height : mix(start.height, target.height, move);
    const x = (services ? target.left : mix(start.left, target.left, move)) - bounds.left;
    const y = (services ? target.top + (1 - move) * 18 : mix(start.top, target.top, move)) - bounds.top;

    layer.hidden = false;
    scene.classList.add("sharing-portrait");
    layer.style.objectPosition = getComputedStyle(photo).objectPosition;
    layer.style.width = width + "px";
    layer.style.height = height + "px";
    layer.style.transform = `translate3d(${x}px,${y}px,0)`;
    layer.style.opacity = services ? String(reveal) : "1";
    layer.style.clipPath = services
      ? "none"
      : `inset(0 ${(1 - reveal) * 100}% 0 0)`;
  }
  return { render, reset };
}
