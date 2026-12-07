import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const ITEMS = [
  'CUSTOM WEBSITES',
  'AI INTEGRATION',
  'FULL-STACK WEB APPS',
  'NEXT.JS & REACT',
  'PYTHON & FASTAPI',
  '48H LIVE PROTOTYPES',
];

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 55, stiffness: 300 });
  const velocityFactor = useTransform(smoothVelocity, [-1500, 0, 1500], [-1.8, 0, 1.8], { clamp: true });
  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const v = velocityFactor.get();
    if (v < -0.15) directionRef.current = -1;
    else if (v > 0.15) directionRef.current = 1;

    // Calm, readable studio pace (~3.2% per second) with subtle scroll-velocity boost
    const dt = Math.min(delta, 50) / 1000;
    let moveBy = directionRef.current * -3.2 * dt;
    moveBy += directionRef.current * Math.abs(v) * -2.2 * dt;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  return (
    <div className="border-y border-white/10 bg-[#12141E]/75 py-4 overflow-hidden select-none">
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap">
        {[0, 1, 2, 3].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.22em] text-[#9AA0B4]">
            {ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-8">
                <span className="text-white/90 font-semibold">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C1B]" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
