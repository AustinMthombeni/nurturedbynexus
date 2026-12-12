import { motion, useReducedMotion } from 'framer-motion';

export function BotanicalSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 105C60 75 62 45 78 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M61 76C44 74 34 62 32 48C46 49 58 59 61 76Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M64 56C78 52 90 42 94 28C80 28 67 39 64 56Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="78" cy="18" r="5" fill="currentColor" fillOpacity="0.22" />
      <circle cx="78" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function FloatingPetals() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  const petals = [
    { left: '8%', delay: 0, duration: 14, size: 16 },
    { left: '26%', delay: 4, duration: 17, size: 12 },
    { left: '68%', delay: 2, duration: 15, size: 14 },
    { left: '88%', delay: 6, duration: 18, size: 18 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {petals.map((petal, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
          className="absolute -top-6 text-[#D99AA7]/45"
          animate={{
            y: ['0vh', '85vh'],
            x: [0, idx % 2 === 0 ? 24 : -24, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M12 2C16.5 6.5 18 12.5 12 21C6 12.5 7.5 6.5 12 2Z"
            fill="currentColor"
          />
        </motion.svg>
      ))}
    </div>
  );
}

export function DelicateRoseWatermark({ className = '' }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
      transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
    >
      <circle
        cx="100"
        cy="100"
        r="74"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 6"
      />
      <path
        d="M100 48C118 48 134 62 134 82C134 108 112 128 100 138C88 128 66 108 66 82C66 62 82 48 100 48Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M100 66C110 66 118 74 118 85C118 98 107 109 100 115C93 109 82 98 82 85C82 74 90 66 100 66Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M100 138V166M100 150C88 150 80 144 76 136M100 154C112 154 120 148 124 140"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}
