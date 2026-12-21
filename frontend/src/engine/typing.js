// Pure typing maths. No React, no DOM, so it is easy to test.
// Standard convention: 1 word = 5 characters.
export const rawWpm = (totalTyped, ms) => (ms > 0 ? totalTyped / 5 / (ms / 60000) : 0)
export const netWpm = (correct, ms) => (ms > 0 ? correct / 5 / (ms / 60000) : 0)
export const accuracy = (correct, totalTyped) =>
  totalTyped > 0 ? (correct / totalTyped) * 100 : 100
export const countCorrect = (passage, typed) => {
  let n = 0
  for (let i = 0; i < typed.length; i++) if (typed[i] === passage[i]) n++
  return n
}
