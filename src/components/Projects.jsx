import { motion } from 'framer-motion'
import { ArrowUpRight, Trophy, UtensilsCrossed, Newspaper, Share2, Globe2 } from 'lucide-react'
import { projects } from '../data/content'
import SectionHeading from './SectionHeading'
import TechIcon from './icons/TechIcon'

const ICONS = [Trophy, UtensilsCrossed, Newspaper, Share2, Globe2]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36 px-6 md:px-10 border-t border-[var(--hairline)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="PROJECTS"
          title="Selected work"
          subtitle="Systems built to run unattended — scraping, structuring, and serving data at scale."
        />

        <div className="flex flex-col">
          {projects.map((p, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group grid md:grid-cols-[auto_1fr_2fr] items-start gap-4 md:gap-8 py-9 border-b border-[var(--hairline)] hover:bg-[var(--bg-raised)] transition-colors px-2 md:px-4 -mx-2 md:-mx-4 rounded-lg"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.18), rgba(57,230,224,0.12))' }}
                >
                  <Icon size={18} className="text-[var(--accent-2)]" strokeWidth={1.6} />
                </span>

                <h3 className="text-xl md:text-2xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors flex items-start gap-1.5">
                  {p.title}
                  <ArrowUpRight
                    size={18}
                    className="text-[var(--accent-2)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mt-1"
                  />
                </h3>

                <div>
                  <p className="text-[var(--text-dim)] leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-raised)] text-[var(--text-dimmer)] border border-[var(--hairline)] group-hover:border-[var(--accent-dim)] transition-colors flex items-center gap-1.5"
                      >
                        <TechIcon name={t} size={12} />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
