import { useEffect, useState } from 'react'
import { ArrowClockwise, Bug, Crown, Play, Sparkle } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SplitReveal } from './motion'
import { ease } from './ease'
import {
  CELLS,
  FEATURE_PENALTY,
  ROUND_MS,
  createGame,
  hit,
  lines,
  multiplierFor,
  startGame,
  tick,
} from './game/engine'
import { loadBest, loadName, saveBest, saveName, useLeaderboard } from './game/leaderboard'

function Cell({ index, cell, pops, onHit, reduce }) {
  const kind = cell?.kind
  const label = `Line ${index + 1}${kind === 'bug' ? ', bug' : kind === 'feature' ? ', feature' : ''}`

  return (
    <button
      type="button"
      aria-label={label}
      // Pointer down instead of click: no tap delay on phones. Keyboard
      // activation still arrives as a click with detail 0.
      onPointerDown={(e) => {
        if (e.button === 0) onHit(index)
      }}
      onClick={(e) => {
        if (e.detail === 0) onHit(index)
      }}
      className={`relative flex h-16 touch-manipulation items-center gap-3 overflow-hidden rounded-lg border px-3 text-left font-mono text-[0.8rem] transition-colors sm:h-20 ${
        kind === 'bug'
          ? 'border-accent/60 bg-accent/8'
          : kind === 'feature'
            ? 'border-ink/30 bg-ink/4'
            : 'border-line bg-paper hover:border-ink/25'
      }`}
    >
      <span className="w-5 shrink-0 text-right text-muted tabular-nums">{index + 1}</span>
      <span
        className={`truncate transition-opacity ${kind && kind !== 'splat' ? 'opacity-25' : 'text-ink-soft'}`}
      >
        {lines[index]}
      </span>

      <AnimatePresence>
        {(kind === 'bug' || kind === 'feature') && (
          <motion.span
            key={cell.id}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            {/* Only the icon pops in, so the fuse below stays level */}
            <motion.span
              initial={reduce ? false : { scale: 0.3, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 22 }}
            >
              {kind === 'bug' ? (
                <Bug size={34} weight="fill" className="text-accent" />
              ) : (
                <span className="flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 font-sans text-xs font-medium text-paper">
                  <Sparkle size={14} weight="fill" />
                  feature
                </span>
              )}
            </motion.span>
            {/* Shrinking fuse: how long until it leaves */}
            <motion.span
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: cell.life / 1000, ease: 'linear' }}
              className={`absolute inset-x-0 bottom-0 h-0.5 origin-left ${kind === 'bug' ? 'bg-accent' : 'bg-ink/40'}`}
            />
          </motion.span>
        )}
        {kind === 'splat' && (
          <motion.span
            key={cell.id}
            initial={{ scale: 0.6, opacity: 1 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.32, ease }}
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            <Bug size={34} weight="duotone" className="text-accent" />
          </motion.span>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pops.map((pop) => (
          <motion.span
            key={pop.id}
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: reduce ? 0 : -26, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className={`pointer-events-none absolute top-1 right-3 font-sans text-sm font-semibold ${
              pop.good ? 'text-accent' : 'text-ink'
            }`}
          >
            {pop.text}
          </motion.span>
        ))}
      </AnimatePresence>
    </button>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div>
      <div className="text-xs text-muted">{label}</div>
      <div className={`display text-3xl tabular-nums leading-tight ${accent ? 'text-accent' : 'text-ink'}`}>
        {value}
      </div>
    </div>
  )
}

function SubmitScore({ game, board, onDone }) {
  const [name, setName] = useState(loadName)
  const [state, setState] = useState({ status: 'idle', message: '' })

  if (board.status === 'loading') return null
  if (board.status === 'offline') {
    return (
      <p className="text-sm text-muted">
        The leaderboard is offline right now. Your best score is saved on this device.
      </p>
    )
  }
  if (game.score === 0) {
    return <p className="text-sm text-muted">Squash at least one bug to get on the board.</p>
  }

  const send = async (event) => {
    event.preventDefault()
    setState({ status: 'sending', message: '' })
    try {
      const result = await board.submit({ name, score: game.score, hits: game.hits })
      saveName(name.trim())
      onDone(result)
    } catch (error) {
      setState({ status: 'error', message: error.message === 'offline' ? 'Could not reach the leaderboard.' : error.message })
    }
  }

  return (
    <form onSubmit={send} className="w-full max-w-sm">
      <label htmlFor="bughunt-name" className="block text-sm text-ink-soft">
        Put your name on the board
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="bughunt-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={14}
          autoComplete="nickname"
          placeholder="Your name"
          className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 text-base text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25"
        />
        <button type="submit" disabled={name.trim().length < 2 || state.status === 'sending'} className="btn-primary disabled:opacity-50">
          {state.status === 'sending' ? 'Saving…' : 'Submit'}
        </button>
      </div>
      {state.status === 'error' && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">
          {state.message}
        </p>
      )}
    </form>
  )
}

function Leaderboard({ board, highlight }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-sm text-muted">
        <Crown size={16} className="text-accent" />
        Leaderboard
      </h3>

      {board.status === 'loading' && <p className="mt-6 text-sm text-muted">Loading scores…</p>}
      {board.status === 'offline' && (
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Offline for now. Play anyway; your personal best is kept on this device.
        </p>
      )}
      {board.status === 'ready' && board.top.length === 0 && (
        <p className="mt-6 text-sm text-muted">No scores yet. The top spot is yours to take.</p>
      )}

      {board.status === 'ready' && board.top.length > 0 && (
        <ol className="mt-4 border-t border-line">
          {board.top.map((entry, i) => {
            const mine = highlight && entry.name === highlight
            return (
              <li
                key={entry.name}
                className={`flex min-h-12 items-center gap-4 border-b border-line px-2 ${mine ? 'bg-accent/8' : ''}`}
              >
                <span className={`w-6 font-mono text-sm tabular-nums ${i === 0 ? 'text-accent' : 'text-muted'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`truncate ${mine ? 'font-medium text-accent' : 'text-ink'}`}>{entry.name}</span>
                <span className="ml-auto font-mono text-sm tabular-nums text-ink-soft">{entry.score}</span>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export default function Game() {
  const reduce = useReducedMotion()
  const board = useLeaderboard()
  const [game, setGame] = useState(createGame)
  const [best, setBest] = useState(loadBest)
  const [submitted, setSubmitted] = useState(null)

  const playing = game.phase === 'playing'
  const shownBest = Math.max(best, game.phase === 'over' ? game.score : 0)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setGame((g) => tick(g, performance.now())), 40)
    return () => clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (game.phase === 'over' && game.score > best) saveBest(game.score)
  }, [game.phase, game.score, best])

  const begin = () => {
    setBest(shownBest)
    setSubmitted(null)
    setGame(startGame(performance.now()))
  }

  const onHit = (index) => setGame((g) => hit(g, index, performance.now()))

  const remaining = playing
    ? Math.max(0, ROUND_MS - (game.now - game.start))
    : game.phase === 'over' ? 0 : ROUND_MS
  const multiplier = multiplierFor(game.combo)
  const newBest = game.phase === 'over' && game.score > best && game.score > 0

  return (
    <section id="play" className="border-b border-line py-20 md:py-28 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr] md:items-end md:gap-16 xl:gap-24">
          <SplitReveal
            inView
            className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-none"
            parts={[{ text: 'Take a break.' }, { text: 'Squash some bugs.', className: 'italic text-accent' }]}
          />
          <p className="max-w-[48ch] leading-relaxed text-ink-soft">
            Thirty seconds, twelve lines of code. Tap bugs before they get away and leave the{' '}
            <span className="whitespace-nowrap">features</span> alone: hitting one costs {FEATURE_PENALTY} points. Keep a
            streak going to raise your multiplier.
          </p>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-16 xl:gap-24">
          <div className="rounded-2xl border border-line bg-paper-raised p-4 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div className="flex gap-8">
                <Stat label="Score" value={game.score} accent />
                <Stat label="Multiplier" value={`×${multiplier}`} />
              </div>
              <Stat label="Best" value={shownBest} />
            </div>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div
                className="h-full origin-left bg-accent"
                style={{ transform: `scaleX(${remaining / ROUND_MS})` }}
              />
            </div>
            <span className="sr-only" aria-live="polite">
              {game.phase === 'over' ? `Time is up. You scored ${game.score}.` : ''}
            </span>

            <div className="relative mt-5">
              <div
                className={`grid grid-cols-2 gap-2 sm:grid-cols-3 ${playing ? '' : 'pointer-events-none opacity-40'}`}
                inert={!playing}
              >
                {Array.from({ length: CELLS }, (_, i) => (
                  <Cell
                    key={i}
                    index={i}
                    cell={game.cells[i]}
                    pops={game.pops.filter((p) => p.index === i)}
                    onHit={onHit}
                    reduce={reduce}
                  />
                ))}
              </div>

              <AnimatePresence>
                {!playing && (
                  <motion.div
                    key={game.phase}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-xl bg-paper-raised/85 px-4 text-center backdrop-blur-[3px]"
                  >
                    {game.phase === 'over' && (
                      <div>
                        <p className="text-sm text-muted">{newBest ? 'New personal best' : 'Time is up'}</p>
                        <p className="display text-6xl text-accent tabular-nums">{game.score}</p>
                        <p className="mt-1 text-sm text-ink-soft">
                          {game.hits} squashed · {game.escaped} got away · best streak {game.bestCombo}
                        </p>
                      </div>
                    )}

                    {game.phase === 'over' &&
                      (submitted ? (
                        <p className="text-sm text-ink">
                          {submitted.rank && submitted.rank <= 10
                            ? `You're #${submitted.rank} on the board.`
                            : 'Saved. Not in the top ten yet; go again?'}
                        </p>
                      ) : (
                        <SubmitScore game={game} board={board} onDone={setSubmitted} />
                      ))}

                    <button type="button" onClick={begin} className={game.phase === 'over' ? 'btn-ghost bg-paper' : 'btn-primary'}>
                      {game.phase === 'over' ? <ArrowClockwise size={16} /> : <Play size={16} weight="fill" />}
                      {game.phase === 'over' ? 'Play again' : 'Start'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <Leaderboard board={board} highlight={submitted?.name} />
        </div>
      </div>
    </section>
  )
}
