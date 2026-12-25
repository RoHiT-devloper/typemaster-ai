import { describe, it, expect } from 'vitest'
import { initSession, reduce, summarize } from './session.js'

const type = (s, text, t = 0) => [...text].reduce((st, ch) => reduce(st, { type: 'char', key: ch, now: t }), s)

describe('session', () => {
  it('starts the clock on the first keystroke', () => {
    const s = reduce(initSession('abc', 60000), { type: 'char', key: 'a', now: 5 })
    expect(s.startedAt).toBe(5)
  })
  it('tracks wrong keystrokes and missed keys', () => {
    const s = type(initSession('abc', 60000), 'axc')
    expect(s.wrongKeystrokes).toBe(1)
    expect(s.missed).toEqual({ b: 1 })
  })
  it('counts a backspaced mistake as corrected, not as an error', () => {
    let s = type(initSession('abc', 60000), 'ax')
    s = reduce(s, { type: 'back' })
    s = type(s, 'bc')
    const r = summarize(reduce(s, { type: 'end', now: 60000 }), 60000)
    expect(r.corrected).toBe(1)
    expect(r.errors).toBe(0)
    expect(r.accuracy).toBeCloseTo(75)   // 3 right of 4 keystrokes
  })
  it('ignores input after the test ends', () => {
    let s = reduce(type(initSession('abc', 1000), 'a'), { type: 'end', now: 1000 })
    expect(type(s, 'b').typed).toBe('a')
  })
})
