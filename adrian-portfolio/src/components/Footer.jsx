import { ArrowUp, EnvelopeSimple, FacebookLogo, GithubLogo } from '@phosphor-icons/react'
import { profile } from '../data/content'

const socials = [
  { icon: GithubLogo, label: 'GitHub', href: profile.github },
  { icon: FacebookLogo, label: 'Facebook', href: profile.facebook },
  { icon: EnvelopeSimple, label: 'Email', href: `mailto:${profile.email}` },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Adrian Ortega · Tanza, Cavite
        </p>
        <div className="flex items-center gap-1">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={label}
              className="grid size-11 place-items-center rounded-full text-ink-soft transition hover:bg-ink/5 hover:text-ink"
            >
              <Icon size={18} />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid size-11 place-items-center rounded-full border border-line text-ink-soft transition hover:border-ink hover:text-ink"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
