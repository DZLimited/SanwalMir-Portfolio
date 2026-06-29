import { motion } from 'framer-motion'

// To use a real photo: drop the image in src/assets/, import it above,
// and pass it as the `src` prop to <ProfilePhoto src={photo} /> wherever it's used.
// `size` accepts a number (px, used as the desktop/max size) or a raw CSS size string.
// On mobile it fluidly scales down via clamp() so it never crowds the hero text.
export default function ProfilePhoto({ src, initials = 'SM', size = 280, minSize = 160 }) {
  const dimension = typeof size === 'number' ? `clamp(${minSize}px, 58vw, ${size}px)` : size

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative shrink-0"
      style={{ width: dimension, height: dimension }}
    >
      {/* outer glow ring */}
      <div
        className="absolute inset-0 rounded-full animate-pulse-glow"
        style={{
          background: 'conic-gradient(from 0deg, #7C5CFC, #39E6E0, #7C5CFC)',
          filter: 'blur(18px)',
          opacity: 0.5,
        }}
      />
      {/* rotating ring border */}
      <motion.div
        className="absolute -inset-2 rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, #7C5CFC, transparent 30%, #39E6E0, transparent 70%, #7C5CFC)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />
      {/* photo / placeholder */}
      <div
        className="absolute inset-1 rounded-full overflow-hidden bg-[var(--bg-raised)] border border-[var(--hairline-bright)] flex items-center justify-center"
      >
        {src ? (
          <img src={src} alt="Sanwal Mir" className="w-full h-full object-cover" style={{ objectPosition: 'center 15%' }} />
        ) : (
          <span className="font-mono text-5xl text-gradient font-semibold">{initials}</span>
        )}
      </div>

      {/* orbiting accent nodes */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 10 + i * 4, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
        >
          <span
            className="absolute w-2.5 h-2.5 rounded-full"
            style={{
              top: i === 0 ? '-4px' : i === 1 ? '50%' : 'auto',
              bottom: i === 2 ? '-4px' : 'auto',
              left: i === 1 ? '-4px' : '50%',
              background: i % 2 === 0 ? '#7C5CFC' : '#39E6E0',
              boxShadow: `0 0 12px ${i % 2 === 0 ? '#7C5CFC' : '#39E6E0'}`,
            }}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}
