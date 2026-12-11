import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'

import { ease } from './ease'

/**
 * Headline whose words rise out of a mask one after another.
 * `parts` is a list of { text, className } so one heading can mix styles
 * (e.g. an italic accent phrase). Plays on mount, or when scrolled into view
 * with `inView`. The full sentence stays readable to screen readers.
 */
export function SplitReveal({ as = 'h2', parts, className = '', delay = 0, inView = false }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const label = parts.map((p) => p.text).join(' ')

  let index = 0
  const words = parts.flatMap((part) =>
    part.text.split(' ').map((word) => ({ word, className: part.className ?? '', i: index++ })),
  )

  const trigger = inView
    ? { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: 'shown' }

  return (
    <Tag className={className} aria-label={label} {...(reduce ? {} : trigger)}>
      {words.map(({ word, className: wordClass, i }) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top"
        >
          <motion.span
            className={`inline-block ${wordClass}`}
            variants={{
              hidden: { y: '110%', rotate: 4 },
              shown: {
                y: '0%',
                rotate: 0,
                transition: { duration: 0.9, delay: delay + i * 0.06, ease },
              },
            }}
          >
            {word}
          </motion.span>
          {' '}
        </span>
      ))}
    </Tag>
  )
}

/** Pulls its child a few pixels toward the pointer; springs back on leave. */
export function Magnetic({ children, strength = 0.25 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 })

  if (reduce) return children

  const onMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

/** Thin accent bar along the bottom of the header that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
    />
  )
}
