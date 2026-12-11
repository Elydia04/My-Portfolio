import { useState } from 'react'
import { ArrowUpRight, FacebookLogo, GithubLogo, Code } from '@phosphor-icons/react'
import { profile } from '../data/content'
import { SplitReveal } from './motion'

const links = [
  { icon: GithubLogo, label: 'GitHub', handle: 'Elydia04', href: profile.github },
  { icon: FacebookLogo, label: 'Facebook', handle: 'Adrian Ortega', href: profile.facebook },
  { icon: Code, label: 'LeetCode', handle: 'a bit quiet these days', href: profile.leetcode },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass = (hasError) =>
  `w-full rounded-xl border bg-paper-raised px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25 ${
    hasError ? 'border-red-600 dark:border-red-400' : 'border-line'
  }`

function Field({ id, label, error, children }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!emailPattern.test(form.email)) nextErrors.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10)
      nextErrors.message = 'Please write at least 10 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const fieldProps = (id) => ({
    id,
    value: form[id],
    onChange: update(id),
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    className: fieldClass(errors[id]),
  })

  return (
    <section id="contact" className="py-20 md:py-28 lg:py-32">
      <div className="wrap grid gap-16 md:grid-cols-[1.1fr_1fr] md:gap-16 xl:gap-28">
        <div>
          <SplitReveal
            inView
            className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-none"
            parts={[{ text: 'Have a question about a project?' }, { text: 'Write to me.', className: 'italic text-accent' }]}
          />

          <a
            href={`mailto:${profile.email}`}
            className="link-draw display selectable mt-10 inline-block text-[clamp(1.35rem,3vw,2.5rem)] break-all text-ink"
          >
            {profile.email}
          </a>

          <ul className="mt-10 border-t border-line">
            {links.map(({ icon: Icon, label, handle, href }) => (
              <li key={href} className="border-b border-line">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-14 items-center gap-4 py-3 text-ink"
                >
                  <Icon size={20} className="shrink-0 text-ink-soft" />
                  <span className="font-medium">{label}</span>
                  <span className="truncate text-sm text-muted">{handle}</span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 self-end">
          <Field id="name" label="Name" error={errors.name}>
            <input type="text" autoComplete="name" {...fieldProps('name')} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input type="email" autoComplete="email" {...fieldProps('email')} />
          </Field>
          <Field id="message" label="Message" error={errors.message}>
            <textarea rows={5} {...fieldProps('message')} />
          </Field>

          <button type="submit" className="btn-primary w-full sm:w-auto">
            Send message
          </button>

          {sent && (
            <p
              role="status"
              className="rounded-xl border border-line bg-paper-raised px-4 py-3 text-sm text-ink-soft"
            >
              Your email app should be opening with the message ready to send.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
