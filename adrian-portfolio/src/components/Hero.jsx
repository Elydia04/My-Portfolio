import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, EnvelopeSimple } from '@phosphor-icons/react'
import { inWords, liveCount, profile, projects } from '../data/content'
import { Magnetic, SplitReveal } from './motion'
import { ease } from './ease'

const liveProjects = projects.filter((p) => p.site)
const countWord = inWords(liveCount).replace(/^\w/, (c) => c.toUpperCase())

// Adrian's local time in the Philippines, refreshed every 30 seconds.
function useManilaTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-PH', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'Asia/Manila',
    }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

function Ticker() {
  const time = useManilaTime()
  // The list is rendered twice so the track can loop seamlessly; the copy is
  // hidden from screen readers and the keyboard.
  const list = (copy) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy ? 'true' : undefined}>
      {liveProjects.map((project) => (
        <li key={project.id} className="flex items-center">
          <a
            href={project.site}
            target="_blank"
            rel="noreferrer"
            tabIndex={copy ? -1 : undefined}
            className="group display inline-flex items-center gap-2 px-6 py-2 text-xl text-ink transition-colors hover:text-accent md:text-2xl"
          >
            {project.title}
            <ArrowUpRight
              size={16}
              className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            />
          </a>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="border-y border-line">
      <div className="flex items-stretch">
        <div className="hidden shrink-0 flex-col justify-center gap-0.5 border-r border-line py-4 pr-6 pl-[max(clamp(1.25rem,4.5vw,5rem),calc((100vw-1680px)/2+5rem))] text-sm sm:flex">
          <span className="text-muted">Tanza, Cavite</span>
          <span className="font-mono text-xs text-ink tabular-nums">{time} PHT</span>
        </div>
        <div className="fade-x min-w-0 flex-1 overflow-hidden py-3" aria-label="Live projects">
          <div className="marquee-track" style={{ '--marquee-duration': '45s' }}>
            {list(false)}
            {list(true)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const photoRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start start', 'end start'] })
  // The photo drifts inside its frame as the hero scrolls away.
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])

  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  })

  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] flex-col">
      <div className="wrap grid flex-1 content-center items-center gap-10 py-12 md:gap-14 md:py-16 wide:grid-cols-[1.45fr_1fr] wide:gap-20">
        <div>
          <SplitReveal
            as="h1"
            className="display text-[clamp(2.6rem,9.5vw,7.5rem)] leading-[0.95] text-ink wide:text-[clamp(2.6rem,7.2vw,7.5rem)]"
            parts={[
              { text: 'I build for the web, and I ship' },
              { text: 'what I build.', className: 'italic text-accent' },
            ]}
          />

          <motion.p
            {...rise(0.55)}
            className="mt-8 max-w-[52ch] text-[clamp(1.05rem,1.3vw,1.3rem)] leading-relaxed text-ink-soft"
          >
            I&apos;m Adrian Ortega, a third-year IT student at Cavite State University, Tanza
            Campus, working toward full-stack development and data analysis. {countWord} of my
            projects are live on the web right now.
          </motion.p>

          <motion.div {...rise(0.7)} className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary">
                See my work
                <ArrowDown size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn-ghost">
                <EnvelopeSimple size={16} />
                Email me
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          ref={photoRef}
          initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0% round 1rem)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 1rem)' }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl md:aspect-[16/10] md:max-h-[40svh] md:max-w-none wide:aspect-[4/5] wide:max-h-[72svh]"
        >
          <motion.img
            src="/projects/myprofile.jpg"
            alt="Portrait of Adrian Ortega"
            width="720"
            height="720"
            fetchPriority="high"
            initial={reduce ? false : { scale: 1.25 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: 1.6, delay: 0.2, ease }}
            style={{ y: photoY }}
            className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
          />
        </motion.div>
      </div>

      <motion.div {...rise(0.9)}>
        <Ticker />
      </motion.div>
    </section>
  )
}
