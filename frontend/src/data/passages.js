export const CATEGORIES = [
  ['general', 'General English'], ['programming', 'Programming'], ['technology', 'Technology'],
  ['business', 'Business'], ['science', 'Science'], ['literature', 'Literature'],
  ['news', 'News & articles'], ['random', 'Random words'], ['custom', 'Custom text'],
]
export const DIFFICULTIES = ['beginner', 'intermediate', 'advanced', 'expert']
export const DURATIONS = [[15, '15s'], [30, '30s'], [60, '1 min'], [180, '3 min'], [300, '5 min'], [600, '10 min']]

const S = {
  general: ['The quick brown fox jumps over the lazy dog.', 'Good habits are built one small step at a time.', 'A clear mind and steady hands make for better work.', 'We walked along the river as the evening light faded.'],
  programming: ['A function should do one thing and do it well.', 'Always validate input before it reaches the database.', 'Small commits make code review faster and safer.', 'Tests describe what the code is supposed to do.'],
  technology: ['Cloud platforms let teams scale services on demand.', 'Encryption keeps private data safe in transit.', 'Machine learning models improve as they see more examples.', 'Faster networks change how people work and play.'],
  business: ['A good plan turns strategy into daily action.', 'Customers remember how a company treats them.', 'Clear communication saves time and prevents mistakes.', 'Revenue grows when the product solves a real problem.'],
  science: ['Water boils at a lower temperature at high altitude.', 'Cells are the basic units of all living things.', 'Light travels faster than any other known thing.', 'Evidence matters more than opinion in a good experiment.'],
  literature: ['It was the best of times, and it was the worst of times.', 'The old house stood silent at the end of the lane.', 'She read the letter twice before she dared to answer it.', 'Stories connect us across distance and across years.'],
  news: ['Local officials announced new plans for the city park.', 'Researchers published results from a three year study.', 'The council will vote on the proposal next week.', 'Travel demand is rising as schedules return to normal.'],
}
const WORDS = 'time people way year work day thing world life hand part place case week point system number group problem fact keep write learn speed focus accuracy rhythm practice finger keyboard screen morning simple steady clear sharp light quiet river stone bridge garden window market ticket planet signal pattern anchor bright candle forest harbor island meadow'.split(' ')

const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }

function applyDifficulty(text, level) {
  if (level === 'beginner') return text.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim()
  if (level === 'intermediate') return text
  const sym = ['#', '@', '$', '%', '&', ';']
  return text.split(' ').map((w, i) => {
    if (level === 'advanced' && i % 7 === 6) return w + (10 + (i * 7) % 90)
    if (level === 'expert' && i % 5 === 4) return i % 2 ? `(${w})` : w + sym[i % sym.length]
    if (level === 'expert' && i % 7 === 6) return w + (100 + (i * 13) % 900)
    return w
  }).join(' ')
}

export function buildPassage({ category, difficulty, seconds, custom }) {
  if (category === 'custom') return custom.trim()
  const target = Math.max(200, seconds * 8)
  const pool = category === 'random' ? shuffle(WORDS) : shuffle(S[category])
  let out = '', i = 0
  while (out.length < target) { out += (out ? ' ' : '') + pool[i++ % pool.length] }
  return applyDifficulty(out, difficulty)
}
