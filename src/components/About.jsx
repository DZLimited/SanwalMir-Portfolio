import { motion } from 'framer-motion'
import { Calendar, Rocket, Languages as LanguagesIcon } from 'lucide-react'
import { profile } from '../data/content'
import SectionHeading from './SectionHeading'

const stats = [
  { value: '3+', label: 'Years building AI & automation systems', icon: Calendar },
  { value: '5', label: 'Production-grade projects shipped', icon: Rocket },
  { value: '2', label: 'Languages — English & Urdu, fluent', icon: LanguagesIcon },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 px-6 md:px-10 border-t border-[var(--hairline)]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-16">
        <div>
          <SectionHeading index="ABOUT" title="From raw data to working systems" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="text-lg text-[var(--text-dim)] leading-relaxed"
          >
            {profile.summary}
          </motion.p>
        </div>

        <div className="flex flex-col gap-7 md:pt-10">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-start gap-4 border-l-2 border-[var(--accent)] pl-5"
              >
                <Icon size={18} className="text-[var(--accent-2)] mt-1 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="font-mono text-3xl md:text-4xl text-[var(--text)]">{s.value}</p>
                  <p className="text-sm text-[var(--text-dimmer)] mt-1">{s.label}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
