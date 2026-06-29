import { motion } from 'framer-motion'
import { Code2, BrainCircuit, MessageSquareText, Bot, Layers } from 'lucide-react'
import { skillGroups } from '../data/content'
import SectionHeading from './SectionHeading'
import TechIcon from './icons/TechIcon'

const ICONS = [Code2, BrainCircuit, MessageSquareText, Bot, Layers]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
}
const pop = {
  hidden: { opacity: 0, scale: 0.85, y: 6 },
  show: { opacity: 1, scale: 1, y: 0 },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 px-6 md:px-10 border-t border-[var(--hairline)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="SKILLS"
          title="Toolkit"
          subtitle="Across the full AI build — from backend infrastructure to model behavior to the data pipelines that feed it."
        />

        <div className="grid md:grid-cols-2 gap-10 md:gap-x-16">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="py-6 border-b border-[var(--hairline)]"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.18), rgba(57,230,224,0.12))' }}
                  >
                    <Icon size={14} className="text-[var(--accent-2)]" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--accent)]">
                    {group.label}
                  </h3>
                </div>
                <motion.div
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-40px' }}
                  className="flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={pop}
                      whileHover={{ y: -2, borderColor: 'var(--accent-dim)' }}
                      className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-[var(--bg-raised)] text-[var(--text-dim)] border border-[var(--hairline)] hover:text-[var(--accent-2)] transition-colors cursor-default"
                    >
                      <TechIcon name={skill} size={14} />
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
