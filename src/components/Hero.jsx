import { motion } from 'framer-motion'
import NeuralField from './NeuralField'
import ProfilePhoto from './ProfilePhoto'
import { profile } from '../data/content'
import sanwalPhoto from '../assets/sanwal.jpeg'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <NeuralField />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/20 via-transparent to-[var(--bg)] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 40%, rgba(124,92,252,0.12), transparent 55%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full pt-28 pb-16 md:pt-24 md:pb-0">
        <div className="flex flex-col md:flex-row items-center md:items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--accent-2)] mb-6"
            >
              {profile.location} · Available for select work
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[11vw] md:text-[5.4rem] leading-[0.95] font-semibold text-[var(--text)]"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 max-w-xl mx-auto md:mx-0"
            >
              <p className="text-xl md:text-2xl font-medium text-gradient">
                {profile.role}
              </p>
              <p className="font-mono text-sm text-[var(--text-dimmer)] mt-3 leading-relaxed">
                {profile.tagline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#contact"
                className="px-6 py-3 rounded-full font-medium text-[#06080F] transition hover:brightness-110"
                style={{ background: 'linear-gradient(100deg, #7C5CFC, #39E6E0)' }}
              >
                Get in touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border border-[var(--hairline-bright)] text-[var(--text)] font-medium rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
              >
                View projects
              </a>
            </motion.div>
          </div>

          <ProfilePhoto src={sanwalPhoto} size={340} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--text-dimmer)]">
          scroll
        </span>
        <span className="w-px h-8 bg-gradient-to-b from-[var(--text-dimmer)] to-transparent" />
      </motion.div>
    </section>
  )
}
