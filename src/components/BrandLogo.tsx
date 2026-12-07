import { motion } from 'framer-motion';

export function BrandLogo({ size = 34 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Anirudh Logo"
    >
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#12141E" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
      <path
        d="M12.5 32.5L19.5 14.5H23L30 32.5H26.4L24.9 28.3H17.6L16.1 32.5H12.5ZM18.6 25.3H23.9L21.25 17.8L18.6 25.3Z"
        fill="#F5F5F7"
      />
      <path
        d="M33.5 14.5V27.8C33.5 30.8 31.6 32.8 28.5 32.8H27"
        stroke="#FF5C1B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="33.5" cy="14.5" r="2.2" fill="#14B8A6" />
    </motion.svg>
  );
}
