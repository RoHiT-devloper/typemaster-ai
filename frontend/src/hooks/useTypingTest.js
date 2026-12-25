import { useReducer, useEffect, useState, useCallback } from 'react'
import { initSession, reduce, summarize } from '../engine/session.js'

export function useTypingTest(passage, durationMs) {
  const [s, dispatch] = useReducer(reduce, undefined, () => initSession(passage, durationMs))
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!s.startedAt || s.endedAt) return
    const t = setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n - s.startedAt >= durationMs) dispatch({ type: 'end', now: s.startedAt + durationMs })
    }, 100)
    return () => clearInterval(t)
  }, [s.startedAt, s.endedAt, durationMs])

  useEffect(() => {
    if (!s.endedAt && s.typed.length >= s.passage.length) dispatch({ type: 'end', now: Date.now() })
  }, [s.typed, s.passage, s.endedAt])

  const onKey = useCallback((e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Backspace') { e.preventDefault(); dispatch({ type: 'back' }); return }
    if (e.key.length !== 1) return
    e.preventDefault()
    dispatch({ type: 'char', key: e.key, now: Date.now() })
  }, [])

  const remainingMs = s.startedAt ? Math.max(0, durationMs - (now - s.startedAt)) : durationMs
  return { state: s, live: summarize(s, now), remainingMs, onKey }
}
