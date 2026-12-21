import { describe, it, expect } from 'vitest'
import { netWpm, rawWpm, accuracy, countCorrect } from './typing.js'
describe('typing maths', () => {
  it('300 correct chars in 1 min = 60 net WPM', () => expect(netWpm(300, 60000)).toBe(60))
  it('raw counts mistakes too', () => expect(rawWpm(350, 60000)).toBe(70))
  it('accuracy is correct / total', () => expect(accuracy(90, 100)).toBe(90))
  it('accuracy defaults to 100 with no input', () => expect(accuracy(0, 0)).toBe(100))
  it('counts matching positions', () => expect(countCorrect('hello', 'hxllo')).toBe(4))
  it('zero elapsed time gives 0 WPM', () => expect(netWpm(10, 0)).toBe(0))
})
