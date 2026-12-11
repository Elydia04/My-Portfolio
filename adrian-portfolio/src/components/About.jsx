import { Code, GameController, Lightning } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { inWords, liveCount } from '../data/content'
import { SplitReveal } from './motion'
import { ease } from './ease'

const countWord = inWords(liveCount).replace(/^\w/, (c) => c.toUpperCase())

const interests = [
  { icon: Code, label: 'Coding' },
  { icon: Lightning, label: 'New technologies' },
  { icon: GameController, label: 'Games' },
]

export default function About() {
  const reduce = useReducedMotion()
  return (
    <section id="about" className="border-b border-line py-20 md:py-28 lg:py-32">
      <div className="wrap grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16 xl:gap-24">
        <SplitReveal inView className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-none" parts={[{ text: 'About me' }]} />

        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease }}
            className="display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-snug text-ink"
          >
            Most of what I know came from building rather than reading.
          </motion.p>

          <div className="mt-8 max-w-[64ch] space-y-5 text-base leading-relaxed text-ink-soft md:text-lg">
            <p>
              I&apos;m a third-year Information Technology student at Cavite State University, Tanza
              Campus, splitting my energy between two goals: becoming a full-stack developer and
              working with data as an analyst.
            </p>
            <p>
              Coursework gave me the fundamentals: programming logic, databases, and the languages
              behind them. Personal projects are where those lessons stick, because a project breaks
              in ways a classroom never does.
            </p>
            <p>
              {countWord} projects are live so far, from a clinic booking system on Supabase to a
              Three.js first-person shooter, each one deployed and reachable by anyone with the
              link. Every one of them
              taught me something new about React, TypeScript, or the work around the code, like
              setting up a build or fixing something after launch.
            </p>
          </div>

          <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">Right now</dt>
              <dd className="mt-3 leading-relaxed text-ink">
                Next.js and Tailwind on the front end, Python and MySQL for data work, Linux for
                everything around it. This site is part of that practice too.
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Outside coursework</dt>
              <dd className="mt-3">
                <ul className="space-y-2">
                  {interests.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5 text-ink">
                      <Icon size={18} className="text-accent" />
                      {label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
