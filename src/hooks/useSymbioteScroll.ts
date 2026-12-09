import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const symbioteScrollTelemetry = {
  scrollY: 0,
  progress: 0,
  velocity: 0,
};

declare global {
  interface Window {
    __symbioteLenis?: Lenis;
  }
}

export function useSymbioteScroll(reducedMotion: boolean) {
  useEffect(() => {
    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    window.__symbioteLenis = lenis;

    const onLenisScroll = ({
      scroll,
      progress,
      velocity,
    }: {
      scroll: number;
      progress: number;
      velocity: number;
    }) => {
      symbioteScrollTelemetry.scrollY = scroll;
      symbioteScrollTelemetry.progress = progress || 0;
      symbioteScrollTelemetry.velocity = velocity || 0;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      if (window.__symbioteLenis === lenis) {
        delete window.__symbioteLenis;
      }
    };
  }, [reducedMotion]);
}
