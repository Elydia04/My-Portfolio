import { useEffect, useState } from 'react'
import { List, Moon, Sun, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { ScrollProgress } from './motion'
import { ease } from './ease'

const links = [
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#play', label: 'Play' },
  { href: '#contact', label: 'Contact' },
]

// Marks the nav link for whichever section sits under the top third of the screen.
function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}

const iconButton =
  'grid size-11 place-items-center rounded-full text-ink-soft transition hover:bg-ink/5 hover:text-ink'

export default function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only rounded-full bg-accent px-4 py-2 text-sm text-accent-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="display text-xl text-ink">
          Adrian Ortega
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const current = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={current ? 'true' : undefined}
                className={`link-draw py-1 text-sm transition-colors ${
                  current ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={iconButton}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${iconButton} md:hidden`}
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
          >
            <div className="wrap py-3">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease }}
                  className="display flex min-h-14 items-center border-b border-line text-2xl text-ink last:border-b-0"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
    </header>
  )
}
