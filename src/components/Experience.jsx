import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 px-6 md:px-10 border-t border-[var(--hairline)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="EXPERIENCE" title="Where I've worked" />

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-[7px] top-2 bottom-2 w-px md:left-[7px]"
          >
            <div className="w-full h-full" style={{ background: 'linear-gradient(180deg, #7C5CFC, #39E6E0, transparent)' }} />
          </motion.div>

          <div className="flex flex-col gap-14">
            {experience.map((job, i) => (
              <motion.div
                key={job.role + job.org}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-10 md:pl-12 group"
              >
                <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--bg)] border-2 border-[var(--accent)] z-10" />
                <motion.span
                  className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full"
                  style={{ background: 'var(--accent)' }}
                  animate={{ opacity: [0.5, 0, 0.5], scale: [1, 2.2, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                />
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                  <h3 className="text-xl md:text-2xl font-semibold text-[var(--text)] flex items-center gap-2">
                    <Briefcase size={16} className="text-[var(--accent-2)] opacity-0 group-hover:opacity-100 transition-opacity -ml-6 md:-ml-7" />
                    {job.role} <span className="text-[var(--text-dimmer)]">— {job.org}</span>
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-dimmer)] whitespace-nowrap">
                    {job.period}
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {job.points.map((p) => (
                    <li key={p} className="text-[var(--text-dim)] leading-relaxed text-[15px]">
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
