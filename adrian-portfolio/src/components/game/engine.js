// Bug Hunt rules. Pure functions over a plain state object, driven by the
// component with a clock (`now` in ms). Keep MAX_HITS / points in sync with
// api/leaderboard.js.

export const ROUND_MS = 30_000
export const CELLS = 12
export const BUG_POINTS = 10
export const FEATURE_PENALTY = 25
export const MAX_MULTIPLIER = 5
const SPLAT_MS = 320

// Snippets printed on each line of the "file". Purely decorative.
export const lines = [
  'if (user) {',
  'return null',
  'await fetch(url)',
  'const items = []',
  'items.map(render)',
  'useEffect(load, [])',
  'SELECT * FROM users',
  'console.log("here")',
  'git push --force',
  'let i = 0;',
  'catch (err) {}',
  'export default App',
]

const lerp = (a, b, t) => a + (b - a) * t

export const multiplierFor = (combo) => Math.min(MAX_MULTIPLIER, 1 + Math.floor(combo / 5))

export function createGame() {
  return {
    phase: 'idle',
    start: 0,
    now: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    hits: 0,
    escaped: 0,
    wrong: 0,
    cells: Array(CELLS).fill(null),
    nextSpawn: 0,
    seq: 0,
    pops: [], // floating "+20" / "-25" labels
  }
}

export function startGame(now) {
  return { ...createGame(), phase: 'playing', start: now, now, nextSpawn: now + 450 }
}

/** Advance the clock: expire bugs, spawn new ones, end the round. */
export function tick(game, now) {
  if (game.phase !== 'playing') return game
  const elapsed = now - game.start
  if (elapsed >= ROUND_MS) {
    return { ...game, now, phase: 'over', cells: Array(CELLS).fill(null), pops: [] }
  }

  const t = elapsed / ROUND_MS // difficulty 0 -> 1
  let { combo, escaped, nextSpawn, seq } = game

  const cells = game.cells.map((cell) => {
    if (!cell || now < cell.expires) return cell
    if (cell.kind === 'bug') {
      escaped += 1
      combo = 0
    }
    return null
  })

  const active = cells.filter((c) => c && c.kind !== 'splat').length
  const maxActive = Math.round(lerp(2, 4, t))

  if (now >= nextSpawn && active < maxActive) {
    const free = cells.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0)
    if (free.length) {
      const index = free[Math.floor(Math.random() * free.length)]
      const isFeature = Math.random() < lerp(0.16, 0.28, t)
      const life = isFeature ? 1500 : lerp(1450, 760, t)
      seq += 1
      cells[index] = { kind: isFeature ? 'feature' : 'bug', id: seq, expires: now + life, life }
    }
    nextSpawn = now + lerp(720, 360, t) * (0.75 + Math.random() * 0.5)
  }

  const pops = game.pops.filter((p) => now - p.at < 700)
  return { ...game, now, cells, combo, escaped, nextSpawn, seq, pops }
}

/** Player tapped cell `index`. */
export function hit(game, index, now) {
  if (game.phase !== 'playing') return game
  const cell = game.cells[index]
  const cells = [...game.cells]
  const seq = game.seq + 1

  if (cell?.kind === 'bug') {
    const combo = game.combo + 1
    const points = BUG_POINTS * multiplierFor(game.combo)
    cells[index] = { kind: 'splat', id: seq, expires: now + SPLAT_MS }
    return {
      ...game,
      cells,
      seq,
      combo,
      bestCombo: Math.max(game.bestCombo, combo),
      hits: game.hits + 1,
      score: game.score + points,
      pops: [...game.pops, { id: seq, index, text: `+${points}`, good: true, at: now }],
    }
  }

  if (cell?.kind === 'feature') {
    cells[index] = null
    return {
      ...game,
      cells,
      seq,
      combo: 0,
      wrong: game.wrong + 1,
      score: Math.max(0, game.score - FEATURE_PENALTY),
      pops: [...game.pops, { id: seq, index, text: `-${FEATURE_PENALTY}`, good: false, at: now }],
    }
  }

  // Tapping an empty line breaks the streak, so mashing doesn't pay.
  return game.combo ? { ...game, combo: 0 } : game
}
