import { motion } from 'framer-motion';

export function BrandLogo({ size = 34 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label="Anirudh Monogram"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#111111" />
      <path
        d="M12 45L21 19H26.5L35.5 45H30L28.2 39.2H19.3L17.5 45H12ZM20.7 34.4H26.8L23.75 24.4L20.7 34.4Z"
        fill="#F4F2ED"
      />
      <path d="M43 19V37.5C43 42 40.2 45 35.8 45H33.5" stroke="#FF3B00" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="43" cy="17" r="3.5" fill="#FF3B00" />
    </motion.svg>
  );
}
