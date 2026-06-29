import { motion } from 'framer-motion'
import { Brain, Bot, MessageSquareText, ServerCog } from 'lucide-react'
import { services } from '../data/content'
import SectionHeading from './SectionHeading'

const ICONS = [Brain, Bot, MessageSquareText, ServerCog]

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="SERVICES"
          title="What I build"
          subtitle="End-to-end AI systems — from raw, messy data to structured pipelines and production-ready applications."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative glass-panel rounded-2xl p-8 md:p-10 hover:border-[var(--accent-dim)] transition-colors overflow-hidden"
              >
                <div
                  className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(124,92,252,0.25), transparent 70%)' }}
                />
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.18), rgba(57,230,224,0.12))' }}
                  >
                    <Icon size={22} className="text-[var(--accent-2)]" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono text-xs text-[var(--text-dimmer)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-[var(--text)] mb-3 relative z-10">
                  {s.title}
                </h3>
                <p className="text-[var(--text-dim)] leading-relaxed mb-6 relative z-10">{s.desc}</p>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-[var(--hairline)] text-[var(--text-dimmer)] group-hover:border-[var(--accent-dim)] group-hover:text-[var(--accent-2)] transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
