// Bug Hunt leaderboard: a Vercel Function backed by Upstash Redis (REST API,
// so no extra packages). Connect a free Upstash Redis store to the project in
// Vercel (Storage tab); it sets the env vars read below automatically.
//
//   GET  /api/leaderboard          -> { top: [{ name, score }] }
//   POST /api/leaderboard {name, score, hits} -> { top, rank }

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

const KEY = 'bughunt:scores'
const TOP = 10
const KEEP = 100

// Must match the game's rules (src/components/game/engine.js): a hit is worth
// at most 10 x 5 (top multiplier), and a 30 s round can't spawn more bugs
// than this. Anything above is not a real round.
const MAX_HITS = 90
const MAX_POINTS_PER_HIT = 50

async function redis(commands) {
  const res = await fetch(`${URL_}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  })
  if (!res.ok) throw new Error(`Redis ${res.status}`)
  return (await res.json()).map((r) => r.result)
}

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

function toTop(flat) {
  const top = []
  for (let i = 0; i < flat.length; i += 2) top.push({ name: flat[i], score: Number(flat[i + 1]) })
  return top
}

const topCommand = ['ZRANGE', KEY, '0', String(TOP - 1), 'REV', 'WITHSCORES']

export async function GET() {
  if (!URL_ || !TOKEN) return json({ error: 'Leaderboard not configured' }, 503)
  try {
    const [flat] = await redis([topCommand])
    return json({ top: toTop(flat) })
  } catch {
    return json({ error: 'Leaderboard unavailable' }, 502)
  }
}

export async function POST(request) {
  if (!URL_ || !TOKEN) return json({ error: 'Leaderboard not configured' }, 503)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Bad request' }, 400)
  }

  const name = String(body?.name ?? '')
    .replace(/[^\p{L}\p{N} ._-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 14)
  const score = Number(body?.score)
  const hits = Number(body?.hits)

  if (name.length < 2) return json({ error: 'Name needs at least 2 letters' }, 400)
  if (
    !Number.isInteger(score) ||
    !Number.isInteger(hits) ||
    score < 1 ||
    hits < 1 ||
    hits > MAX_HITS ||
    score > hits * MAX_POINTS_PER_HIT
  ) {
    return json({ error: 'That score does not look right' }, 400)
  }

  // One submission per visitor every 10 seconds.
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()

  try {
    const [allowed] = await redis([['SET', `bughunt:rl:${ip}`, '1', 'NX', 'EX', '10']])
    if (allowed !== 'OK') return json({ error: 'Slow down a little, then try again' }, 429)

    // GT keeps each name's best score instead of overwriting it with a lower one.
    const [, , rank, flat] = await redis([
      ['ZADD', KEY, 'GT', String(score), name],
      ['ZREMRANGEBYRANK', KEY, '0', String(-KEEP - 1)],
      ['ZREVRANK', KEY, name],
      topCommand,
    ])
    return json({ top: toTop(flat), rank: rank === null ? null : rank + 1, name })
  } catch {
    return json({ error: 'Leaderboard unavailable' }, 502)
  }
}
