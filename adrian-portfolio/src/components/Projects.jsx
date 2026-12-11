import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import { filters, projects } from '../data/content'
import { SplitReveal } from './motion'
import { ease } from './ease'

const frame = 'aspect-[2/1] w-full overflow-hidden rounded-xl border border-line bg-paper-raised'

// A project with no live site to screenshot (a script) gets a typeset card:
// its real file list, as it sits in the repo.
function FileCard({ project }) {
  return (
    <div className={`${frame} relative flex flex-col justify-between p-[clamp(1rem,3%,2rem)]`}>
      <div className="flex items-center justify-between font-mono text-[clamp(0.6rem,1vw,0.75rem)] text-muted">
        <span>{project.repoName}</span>
        <span>{project.language}</span>
      </div>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[clamp(0.65rem,1.15vw,0.95rem)] text-ink-soft">
        {project.files.map((file, i) => (
          <li key={file} className="flex gap-3">
            <span className="text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <span className={i === project.files.length - 1 ? 'text-accent' : ''}>{file}</span>
          </li>
        ))}
      </ul>
      <p className="display text-[clamp(1.25rem,2.6vw,2.25rem)] leading-none text-ink">
        Gmail <span className="text-accent italic">to</span> Sheets
      </p>
    </div>
  )
}

function Visual({ project, eager = false, zoom = false }) {
  if (!project.image) return <FileCard project={project} />
  return (
    <div className={frame}>
      <img
        src={project.image}
        onError={(event) => {
          event.currentTarget.onerror = null
          event.currentTarget.src = project.fallback
        }}
        alt={`Screenshot of ${project.title}`}
        width="1200"
        height="600"
        loading={eager ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover object-top ${
          zoom ? 'transition-transform duration-700 ease-out-expo group-hover/visual:scale-[1.03]' : ''
        }`}
      />
    </div>
  )
}

function TechList({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium">
      {project.site && (
        <a
          href={project.site}
          target="_blank"
          rel="noreferrer"
          className="link-draw inline-flex min-h-11 items-center gap-1 text-accent"
        >
          Open live site <ArrowUpRight size={14} />
        </a>
      )}
      <a
        href={project.repo}
        target="_blank"
        rel="noreferrer"
        className="link-draw inline-flex min-h-11 items-center gap-1.5 text-ink-soft"
      >
        <GithubLogo size={15} /> Read the code
      </a>
    </div>
  )
}

export default function Projects() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('All')
  const [activeId, setActiveId] = useState(projects[0].id)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const active = visible.find((p) => p.id === activeId) ?? visible[0]
  const count = (item) =>
    item === 'All' ? projects.length : projects.filter((p) => p.category === item).length

  return (
    <section id="projects" className="border-b border-line py-20 md:py-28 lg:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitReveal
            inView
            className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-none"
            parts={[{ text: 'Selected work' }]}
          />

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
            {filters.map((item) => {
              const on = item === filter
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(item)}
                  className={`relative min-h-11 rounded-full px-4 text-sm transition-colors active:scale-[0.98] ${
                    on ? 'text-paper' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {/* The dark pill slides between filters. */}
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  {!on && <span className="absolute inset-0 rounded-full border border-line" />}
                  <span className="relative">
                    {item} <span className="tabular-nums opacity-60">{count(item)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16 xl:gap-24">
          {/* The index. On large screens each row drives the preview pane. */}
          <ol className="border-t border-line">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((project) => {
                const on = project.id === active.id
                return (
                  <motion.li
                    key={project.id}
                    layout={!reduce}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease }}
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    className="group relative border-b border-line py-7 lg:py-8"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-tight transition-[color,translate] duration-500 ease-out-expo lg:group-hover:translate-x-2 ${
                          on ? 'lg:text-accent' : 'text-ink'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-muted">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-ink-soft">
                      {project.summary}
                    </p>

                    {/* Phones and tablets: everything inline, no hover needed. */}
                    <div className="mt-5 space-y-4 lg:hidden">
                      <Visual project={project} />
                      <p className="text-sm leading-relaxed text-ink-soft md:text-base">
                        {project.details}
                      </p>
                      <TechList items={project.tech} />
                    </div>

                    <div className="mt-3">
                      <ProjectLinks project={project} />
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ol>

          {/* The preview pane: large screens only, stays in view while the list scrolls. */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', opacity: 1 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)', opacity: 1 }}
                  transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                >
                  <a
                    href={active.site ?? active.repo}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group/visual block"
                  >
                    <Visual project={active} eager zoom />
                  </a>
                  <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-soft xl:text-lg">
                    {active.details}
                  </p>
                  <div className="mt-5">
                    <TechList items={active.tech} />
                  </div>
                  <p className="mt-5 font-mono text-xs text-muted">
                    github.com/Elydia04/{active.repoName}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
