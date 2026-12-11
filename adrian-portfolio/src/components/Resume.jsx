import { useEffect, useState } from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import { inWords, liveCount, profile, skillGroups } from '../data/content'
import { SplitReveal } from './motion'

const countWord = inWords(liveCount).replace(/^\w/, (c) => c.toUpperCase())

function Row({ label, children }) {
  return (
    <div className="grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_2.2fr] md:gap-16 xl:gap-24">
      <h3 className="text-sm text-muted">{label}</h3>
      <div>{children}</div>
    </div>
  )
}

export default function Resume() {
  // The finished CV is picked up automatically the moment the PDF lands in
  // /public under the name in content.js. Until then the button prints this
  // section to PDF, so Download CV is never a dead end while the CV is
  // still being written.
  const [pdfReady, setPdfReady] = useState(false)

  useEffect(() => {
    let alive = true
    fetch(profile.resumePath, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (alive && res.ok && !type.includes('text/html')) setPdfReady(true)
      })
      .catch(() => {
        // Not there yet: keep the print-to-PDF fallback.
      })
    return () => {
      alive = false
    }
  }, [])

  const buttonContent = (
    <>
      <DownloadSimple size={16} />
      Download CV
    </>
  )

  return (
    <section id="resume" className="border-b border-line py-20 md:py-28 lg:py-32">
      <div className="wrap">
        {/* Print-only letterhead: appears only when saving as PDF */}
        <div className="mb-8 hidden print:block">
          <h1 className="text-2xl font-medium tracking-tight">Adrian Ortega</h1>
          <p className="mt-1 text-sm">
            {profile.email}, {profile.github}
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 print:hidden">
          <SplitReveal inView className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-none" parts={[{ text: 'Resume' }]} />
          {pdfReady ? (
            <a href={profile.resumePath} download className="btn-primary">
              {buttonContent}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              title="Saves this resume section as a PDF"
              className="btn-primary"
            >
              {buttonContent}
            </button>
          )}
        </div>

        <div className="mt-12">
          <Row label="Education">
            <p className="display text-2xl text-ink">BS Information Technology</p>
            <p className="mt-2 text-ink-soft">Cavite State University, Tanza Campus</p>
            <p className="mt-1 text-sm text-muted">Currently in 3rd year</p>
          </Row>

          <Row label="Experience">
            <p className="display text-2xl text-ink">Self-directed project work</p>
            <p className="mt-2 max-w-[60ch] leading-relaxed text-ink-soft">
              No professional IT experience yet. {countWord} shipped personal projects are where I have
              applied what class teaches: version control, frameworks, deployment, and working from
              a brief.
            </p>
          </Row>

          <Row label="Skills">
            <dl className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <dt className="text-sm font-medium text-ink">{group.label}</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink-soft">
                    {group.items.join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </Row>
        </div>
      </div>
    </section>
  )
}
