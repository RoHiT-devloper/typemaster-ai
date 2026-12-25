import { countCorrect, netWpm, rawWpm, accuracy } from './typing.js'

export const initSession = (passage, durationMs) => ({
  passage, durationMs, typed: '', keystrokes: 0, wrongKeystrokes: 0,
  corrected: 0, missed: {}, startedAt: null, endedAt: null,
})

export function reduce(s, a) {
  switch (a.type) {
    case 'char': {
      if (s.endedAt || s.typed.length >= s.passage.length) return s
      const expected = s.passage[s.typed.length]
      const ok = a.key === expected
      return {
        ...s, typed: s.typed + a.key, startedAt: s.startedAt ?? a.now,
        keystrokes: s.keystrokes + 1, wrongKeystrokes: s.wrongKeystrokes + (ok ? 0 : 1),
        missed: ok ? s.missed : { ...s.missed, [expected]: (s.missed[expected] || 0) + 1 },
      }
    }
    case 'back': {
      if (s.endedAt || !s.typed.length) return s
      const i = s.typed.length - 1
      const wasWrong = s.typed[i] !== s.passage[i]
      return { ...s, typed: s.typed.slice(0, -1), corrected: s.corrected + (wasWrong ? 1 : 0) }
    }
    case 'end': return s.endedAt ? s : { ...s, endedAt: a.now }
    default: return s
  }
}

// Elapsed time is floored at 1s so the first keystrokes don't show absurd WPM.
export function summarize(s, now) {
  const elapsed = s.startedAt ? Math.min((s.endedAt ?? now) - s.startedAt, s.durationMs) : 0
  const ms = elapsed > 0 ? Math.max(elapsed, 1000) : 0
  const correct = countCorrect(s.passage, s.typed)
  return {
    elapsedMs: elapsed,
    netWpm: netWpm(correct, ms),
    rawWpm: rawWpm(s.keystrokes, ms),
    accuracy: accuracy(s.keystrokes - s.wrongKeystrokes, s.keystrokes),
    correctChars: correct,
    keystrokes: s.keystrokes,
    errors: s.typed.length - correct,   // wrong characters still on screen
    corrected: s.corrected,             // mistakes fixed with backspace
    wrongKeystrokes: s.wrongKeystrokes,
    missed: s.missed,
  }
}
