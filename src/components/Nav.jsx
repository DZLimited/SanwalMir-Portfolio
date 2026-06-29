import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Menu, X } from 'lucide-react'
import LinkedInIcon from './icons/LinkedInIcon'
import { profile } from '../data/content'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[rgba(10,12,20,0.45)] backdrop-blur-2xl backdrop-saturate-150 border-b border-[rgba(255,255,255,0.10)] shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)]">
      <nav className="relative max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="font-mono text-sm text-[var(--text)] tracking-wide flex items-center gap-2">
          <motion.span
            animate={{ rotate: [0, 15, 0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles size={15} className="text-[var(--accent-2)]" />
          </motion.span>
          S<span className="text-[var(--accent)]">.</span>MIR
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href} className="relative">
              <a
                href={l.href}
                className={`text-sm transition-colors ${
                  active === l.href ? 'text-[var(--text)]' : 'text-[var(--text-dim)] hover:text-[var(--text)]'
                }`}
              >
                {l.label}
              </a>
              {active === l.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-2 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, #7C5CFC, #39E6E0)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden w-10 h-10 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--text-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={15} />
            </a>
            <a
              href="#contact"
              className="text-sm px-4 py-2 rounded-full border border-[var(--hairline)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              Hire me
            </a>
          </div>

          <a
            href="#contact"
            className="md:hidden text-sm px-3 py-1.5 rounded-full border border-[var(--hairline)] text-[var(--text)]"
          >
            Contact
          </a>
        </div>

        {menuOpen && (
          <div className="absolute top-full right-4 left-4 mt-3 rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[rgba(10,12,20,0.65)] backdrop-blur-2xl backdrop-saturate-150 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] md:hidden">
            <ul className="flex flex-col gap-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm text-[var(--text)] transition hover:bg-[rgba(255,255,255,0.04)] hover:text-[var(--accent)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center rounded-full bg-gradient-to-r from-[#7C5CFC] to-[#39E6E0] px-4 py-3 text-sm font-medium text-[#06080F]"
              >
                Hire me
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center rounded-full border border-[var(--hairline)] px-4 py-3 text-sm text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        )}
      </nav>

      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%`, background: 'linear-gradient(90deg, #7C5CFC, #39E6E0)' }}
        />
      </div>
    </header>
  )
}
