import { motion } from 'framer-motion'
import { GraduationCap, Languages as LanguagesIcon } from 'lucide-react'
import { education, languages } from '../data/content'
import SectionHeading from './SectionHeading'

const levelToPercent = { Native: 100, Fluent: 90, Conversational: 60, Basic: 35 }

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36 px-6 md:px-10 border-t border-[var(--hairline)]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.4fr_1fr] gap-16">
        <div>
          <SectionHeading index="EDUCATION" title="Education" />
          <div className="flex flex-col gap-8">
            {education.map((e, i) => (
              <motion.div
                key={e.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 pb-6 border-b border-[var(--hairline)] last:border-0"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.18), rgba(57,230,224,0.12))' }}
                >
                  <GraduationCap size={18} className="text-[var(--accent-2)]" strokeWidth={1.6} />
                </span>
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 flex-1">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text)]">{e.degree}</h3>
                    <p className="text-[var(--text-dim)] text-sm mt-1">{e.school}</p>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-dimmer)] whitespace-nowrap">
                    {e.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="md:pt-16">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--accent)] mb-5 flex items-center gap-2">
            <LanguagesIcon size={14} className="text-[var(--accent-2)]" />
            Languages
          </h3>
          <div className="flex flex-col gap-5">
            {languages.map((l, i) => (
              <div key={l.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[var(--text)] text-sm">{l.name}</span>
                  <span className="font-mono text-xs text-[var(--text-dimmer)]">{l.level}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--hairline)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${levelToPercent[l.level] ?? 70}%` }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.9, delay: i * 0.15, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #7C5CFC, #39E6E0)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
