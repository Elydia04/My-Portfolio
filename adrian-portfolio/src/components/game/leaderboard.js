import { useCallback, useEffect, useState } from 'react'

const ENDPOINT = '/api/leaderboard'

async function request(init) {
  const res = await fetch(ENDPOINT, init)
  const type = res.headers.get('content-type') || ''
  // `vite dev` has no /api, and answers with index.html instead.
  if (!type.includes('application/json')) throw new Error('offline')
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'offline')
  return data
}

/** status: 'loading' | 'ready' | 'offline' */
export function useLeaderboard() {
  const [status, setStatus] = useState('loading')
  const [top, setTop] = useState([])

  useEffect(() => {
    let alive = true
    request()
      .then((data) => {
        if (!alive) return
        setTop(data.top)
        setStatus('ready')
      })
      .catch(() => alive && setStatus('offline'))
    return () => {
      alive = false
    }
  }, [])

  /** Resolves to { rank, name }; rejects with a readable message. */
  const submit = useCallback(async ({ name, score, hits }) => {
    const data = await request({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, score, hits }),
    })
    setTop(data.top)
    return { rank: data.rank, name: data.name }
  }, [])

  return { status, top, submit }
}

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable */
  }
}

export const loadBest = () => Number(read('bughunt:best', 0)) || 0
export const saveBest = (score) => write('bughunt:best', String(score))
export const loadName = () => read('bughunt:name', '')
export const saveName = (name) => write('bughunt:name', name)
