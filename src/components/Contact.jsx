import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import LinkedInIcon from './icons/LinkedInIcon'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 px-6 md:px-10 border-t border-[var(--hairline)] overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,92,252,0.10), transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-6"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-semibold text-[var(--text)] max-w-3xl mx-auto leading-tight"
        >
          Have a project that needs structure?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-dim)] mt-6 max-w-xl mx-auto"
        >
          Open to freelance and full-time work in AI engineering, automation, and backend systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href={`mailto:${profile.email}`}
            className="px-7 py-3.5 text-[#06080F] font-medium rounded-full hover:brightness-110 transition flex items-center gap-2"
            style={{ background: 'linear-gradient(100deg, #7C5CFC, #39E6E0)' }}
          >
            <Mail size={16} />
            {profile.email}
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            className="px-7 py-3.5 border border-[var(--hairline)] text-[var(--text)] font-mono text-sm rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition flex items-center gap-2"
          >
            <Phone size={15} />
            {profile.phone}
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 border border-[var(--hairline)] text-[var(--text)] font-mono text-sm rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition flex items-center gap-2"
          >
            <LinkedInIcon size={15} />
            LinkedIn
          </motion.a>
        </motion.div>
      </div>

      <footer className="relative mt-28 pt-8 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-dimmer)]">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="font-mono text-xs">{profile.location}</span>
      </footer>
    </section>
  )
}
